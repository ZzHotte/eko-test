import { Router } from 'express';
import { storage } from '../storage';
import { ECO_COIN_RATES, TRANSACTION_TYPES } from '@shared/schema';
import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16'
});

const router = Router();

// Get user's eco-coin balance
router.get('/balance/:userId', async (req, res) => {
  try {
    const balance = await storage.getUserEcoCoins(Number(req.params.userId));
    res.json({ balance });
  } catch (error) {
    console.error('Error fetching balance:', error);
    res.status(500).json({ error: 'Failed to fetch balance' });
  }
});

// Get user's transaction history
router.get('/transactions/:userId', async (req, res) => {
  try {
    const transactions = await storage.getUserTransactions(Number(req.params.userId));
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Award eco-coins for CO2 savings
router.post('/award', async (req, res) => {
  try {
    const { userId, co2Saved, description } = req.body;

    // Calculate eco-coins based on CO2 savings (1:1 ratio)
    const coinsEarned = co2Saved * ECO_COIN_RATES.CO2_TO_COIN_RATE;

    // Create transaction record
    const transaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.EARNING,
      amount: coinsEarned,
      co2Saved,
      description
    });

    // Update user's balance
    await storage.updateUserEcoCoins(userId, coinsEarned);

    res.json({ transaction, coinsEarned });
  } catch (error) {
    console.error('Error awarding eco-coins:', error);
    res.status(500).json({ error: 'Failed to award eco-coins' });
  }
});

// Update the redeem/partner endpoint
router.post('/redeem/partner', async (req, res) => {
  try {
    const { userId, partnerCode, amount, title, description, impact } = req.body;

    // Get user's current balance
    const userBalance = await storage.getUserEcoCoins(userId);
    if (userBalance < amount) {
      return res.status(400).json({
        error: 'Insufficient eco-coins balance',
        success: false
      });
    }

    // Create redemption transaction
    const transaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.PARTNER_REDEMPTION,
      amount: (-amount).toString(),
      partnerCode,
      description: `Redeemed "${title}" with ${partnerCode}`,
      metadata: {
        title,
        description,
        impact,
        partnerCode
      }
    });

    // Update user's balance
    await storage.updateUserEcoCoins(userId, -amount);

    // Update partner's redemption stats
    await storage.updatePartnerStats(partnerCode, {
      totalRedemptions: 1,
      coinsRedeemed: amount,
      environmentalImpact: {
        co2Reduced: impact?.includes('CO2') ? 10 : 0, // Example impact calculation
        wasteReduced: impact?.includes('waste') ? 5 : 0,
        energySaved: impact?.includes('energy') ? 15 : 0,
      }
    });

    res.json({
      success: true,
      transaction
    });
  } catch (error) {
    console.error('Error processing partner redemption:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to process redemption',
      success: false
    });
  }
});

// Handle marketplace purchases with Stripe or eco-coins
router.post('/marketplace/purchase', async (req, res) => {
  try {
    const { userId, itemId, paymentType, amount, title, seller, description } = req.body;
    console.log('Processing purchase:', { userId, itemId, paymentType, amount, title, seller });

    if (paymentType === 'usd') {
      // Stripe payment handling remains unchanged
      const amountInCents = Math.round(amount * 100);

      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: 'usd',
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          itemId: itemId.toString(),
          userId: userId.toString(),
        },
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        amount: amount,
      });
    } else {
      // Handle eco-coins payment with enhanced transaction details
      const buyerBalance = await storage.getUserEcoCoins(userId);
      console.log('Buyer balance:', buyerBalance, 'Required amount:', amount);

      if (buyerBalance < amount) {
        console.log('Insufficient balance error');
        return res.status(400).json({
          error: 'Insufficient eco-coins balance',
          success: false
        });
      }

      // Create purchase transaction for buyer (debit)
      const purchaseTransaction = await storage.createEcoCoinTransaction({
        userId,
        type: TRANSACTION_TYPES.MARKETPLACE_PURCHASE,
        amount: (-amount).toString(),
        marketplaceItemId: itemId,
        description: `Purchased "${title}" from ${seller}`,
        metadata: {
          title,
          seller,
          itemDescription: description
        }
      });

      // For now, we'll use a mock seller ID of 2
      const mockSellerId = 2;

      // Create sale transaction for seller (credit)
      const saleTransaction = await storage.createEcoCoinTransaction({
        userId: mockSellerId,
        type: TRANSACTION_TYPES.MARKETPLACE_SALE,
        amount: amount.toString(),
        marketplaceItemId: itemId,
        description: `Sold "${title}" to user #${userId}`,
        metadata: {
          title,
          buyer: userId,
          itemDescription: description
        }
      });

      // Update balances
      await storage.updateUserEcoCoins(userId, -amount);
      await storage.updateUserEcoCoins(mockSellerId, amount);

      console.log('Successfully processed eco-coins payment');
      res.json({
        success: true,
        purchaseTransaction,
        saleTransaction
      });
    }
  } catch (error) {
    console.error('Error processing payment:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to process payment',
      success: false
    });
  }
});

// Add this route to handle partner product payment intents
router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, partnerCode, productName, productDescription, impact, coinCost } = req.body;
    console.log('Creating payment intent:', { amount, partnerCode, productName, coinCost });

    if (!amount || amount <= 0) {
      throw new Error('Invalid amount specified');
    }

    // Create a payment intent with Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        partnerCode,
        productName,
        productDescription,
        impact,
        coinCost: coinCost.toString(),
        type: 'PARTNER_REDEMPTION'
      }
    });

    console.log('Payment intent created successfully:', paymentIntent.id);

    res.json({
      clientSecret: paymentIntent.client_secret,
      amount: amount
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to create payment intent',
      success: false
    });
  }
});


// Handle successful payments and update eco-coin balances
router.post('/marketplace/payment-success', async (req, res) => {
  try {
    const { paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      throw new Error('Payment not successful');
    }

    const itemId = Number(paymentIntent.metadata.itemId);
    const userId = Number(paymentIntent.metadata.userId);
    const item = await storage.getMarketplaceItem(itemId);
    if (!item) {
      throw new Error('Item not found');
    }

    // Create marketplace purchase transaction
    const purchaseTransaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.MARKETPLACE_PURCHASE,
      amount: -item.priceInCoins,
      marketplaceItemId: itemId,
      description: `Purchased "${item.title}" for ${item.priceInCoins} eco-coins`
    });

    // Create sale transaction for seller
    const saleTransaction = await storage.createEcoCoinTransaction({
      userId: item.sellerId,
      type: TRANSACTION_TYPES.MARKETPLACE_SALE,
      amount: item.priceInCoins,
      marketplaceItemId: itemId,
      description: `Sold "${item.title}" for ${item.priceInCoins} eco-coins`
    });


    // Update balances
    await storage.updateUserEcoCoins(userId, -item.priceInCoins);
    await storage.updateUserEcoCoins(item.sellerId, item.priceInCoins);

    res.json({ purchaseTransaction, saleTransaction });
  } catch (error) {
    console.error('Error processing successful payment:', error);
    res.status(500).json({ error: 'Failed to process payment' });
  }
});

// Update payment success handler to handle partner redemptions
router.post('/payment-success', async (req, res) => {
  try {
    const { paymentIntentId } = req.body;

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      throw new Error('Payment not successful');
    }

    const metadata = paymentIntent.metadata;
    if (metadata.type === 'PARTNER_REDEMPTION') {
      // Create redemption transaction
      const transaction = await storage.createEcoCoinTransaction({
        userId: 1, // TODO: Get from authenticated user
        type: TRANSACTION_TYPES.PARTNER_REDEMPTION,
        amount: (-metadata.amount).toString(),
        partnerCode: metadata.partnerCode,
        description: `Purchased "${metadata.productName}" from ${metadata.partnerCode}`,
        metadata: {
          productName: metadata.productName,
          description: metadata.productDescription,
          impact: metadata.impact
        }
      });

      // Update partner stats
      await storage.updatePartnerStats(metadata.partnerCode, {
        totalRedemptions: 1,
        coinsRedeemed: Math.abs(Number(metadata.amount)),
        environmentalImpact: {
          co2Reduced: metadata.impact?.includes('CO2') ? 10 : 0,
          wasteReduced: metadata.impact?.includes('waste') ? 5 : 0,
          energySaved: metadata.impact?.includes('energy') ? 15 : 0,
        }
      });

      res.json({ success: true, transaction });
    }
  } catch (error) {
    console.error('Error processing payment success:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to process payment success',
      success: false
    });
  }
});

// Gift eco-coins to another user
router.post('/gift', async (req, res) => {
  try {
    const { senderId, recipientId, amount, message } = req.body;

    // Check sender's balance
    const senderBalance = await storage.getUserEcoCoins(senderId);
    if (senderBalance < amount) {
      return res.status(400).json({
        error: 'Insufficient eco-coins balance',
        success: false
      });
    }

    // Create gift transaction for sender (debit)
    const senderTransaction = await storage.createEcoCoinTransaction({
      userId: senderId,
      type: TRANSACTION_TYPES.GIFT_SENT,
      amount: (-amount).toString(),
      description: `Gift sent to user #${recipientId}: ${message}`
    });

    // Create gift transaction for recipient (credit)
    const recipientTransaction = await storage.createEcoCoinTransaction({
      userId: recipientId,
      type: TRANSACTION_TYPES.GIFT_RECEIVED,
      amount: amount.toString(),
      description: `Gift received from user #${senderId}: ${message}`
    });

    // Update balances
    await storage.updateUserEcoCoins(senderId, -amount);
    await storage.updateUserEcoCoins(recipientId, amount);

    res.json({
      success: true,
      senderTransaction,
      recipientTransaction
    });
  } catch (error) {
    console.error('Error processing gift:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to process gift',
      success: false
    });
  }
});

// Get active partners and their conversion rates
router.get('/partners', async (req, res) => {
  try {
    const partners = await storage.getActivePartners();
    res.json(partners);
  } catch (error) {
    console.error('Error fetching partners:', error);
    res.status(500).json({ error: 'Failed to fetch partners' });
  }
});

// Get marketplace listings
router.get('/marketplace', async (req, res) => {
  try {
    const items = await storage.getMarketplaceItems();
    res.json(items);
  } catch (error) {
    console.error('Error fetching marketplace items:', error);
    res.status(500).json({ error: 'Failed to fetch marketplace items' });
  }
});

// Add new endpoint for deleting transactions
router.delete('/transactions/:transactionId', async (req, res) => {
  try {
    const transactionId = Number(req.params.transactionId);

    // Get the transaction first to verify it exists and belongs to the user
    const transaction = await storage.getTransaction(transactionId);

    if (!transaction) {
      return res.status(404).json({ 
        error: 'Transaction not found',
        success: false 
      });
    }

    // Verify the transaction belongs to the requesting user
    // TODO: Replace with actual authenticated user ID
    const userId = 1; // temporary, should come from authenticated session
    if (transaction.userId !== userId) {
      return res.status(403).json({ 
        error: 'Unauthorized to delete this transaction',
        success: false 
      });
    }

    // Delete the transaction
    await storage.deleteTransaction(transactionId);

    res.json({ 
      success: true,
      message: 'Transaction deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({
      error: error instanceof Error ? error.message : 'Failed to delete transaction',
      success: false
    });
  }
});

export default router;