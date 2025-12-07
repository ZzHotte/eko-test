import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { loadStripe } from '@stripe/stripe-js';
import {
  PaymentElement,
  Elements,
  useStripe,
  useElements
} from '@stripe/react-stripe-js';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

// Initialize Stripe
if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function CheckoutForm({ amount }: { amount: number }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const { error: submitError, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
        redirect: 'if_required',
      });

      if (submitError) {
        console.error('Payment error:', submitError);
        setError(submitError.message || 'An error occurred while processing your payment.');
        toast({
          title: "Payment Failed",
          description: submitError.message || 'An error occurred while processing your payment.',
          variant: "destructive",
        });
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        toast({
          title: "Payment Successful",
          description: "Thank you for your purchase!",
        });
        // Redirect to success page or dashboard
        setLocation('/dashboard');
      }
    } catch (err) {
      console.error('Unexpected payment error:', err);
      setError('An unexpected error occurred. Please try again.');
      toast({
        title: "Payment Error",
        description: err instanceof Error ? err.message : "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-2">Order Summary</h2>
        <div className="bg-primary/5 p-4 rounded-lg">
          <div className="flex justify-between mb-2">
            <span>Amount:</span>
            <span className="font-medium">${amount}</span>
          </div>
        </div>
      </div>

      <PaymentElement />

      {error && (
        <div className="p-4 text-sm text-red-600 bg-red-50 rounded-lg">
          {error}
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={!stripe || processing}
      >
        {processing ? 'Processing...' : `Pay $${amount}`}
      </Button>
    </form>
  );
}

export default function CheckoutPage() {
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Get the payment intent client secret and amount from the URL
    const searchParams = new URLSearchParams(window.location.search);
    const secret = searchParams.get('clientSecret');
    const amountParam = searchParams.get('amount');

    if (secret) {
      setClientSecret(secret);
    }
    if (amountParam) {
      setAmount(Number(amountParam));
    }
  }, []);

  if (!clientSecret) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto p-4">
      <Button
        variant="ghost"
        className="mb-6"
        onClick={() => setLocation('/marketplace')}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Marketplace
      </Button>

      <Card className="max-w-lg mx-auto">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Complete Your Purchase</h1>
          <Elements stripe={stripePromise} options={{ 
            clientSecret,
            appearance: {
              theme: 'stripe',
            },
          }}>
            <CheckoutForm amount={amount} />
          </Elements>
        </div>
      </Card>
    </div>
  );
}