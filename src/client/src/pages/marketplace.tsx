import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf, Search, Tag, ArrowLeft, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { ListItemForm } from "@/components/list-item-form";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { PaymentTypeModal } from '@/components/payment-type-modal';
import { SharePurchaseModal } from '@/components/share-purchase-modal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";


// Update mock data to include image URLs and seller status
const SAMPLE_LISTINGS = [
  {
    id: 1,
    title: "Vintage Denim Jacket",
    description: "Lightly worn denim jacket, perfect condition",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=500&q=60",
    category: "Clothing",
    condition: "Excellent",
    priceUSD: 45.00,
    priceCoins: 900,
    impact: "Saves 13kg CO2 vs. new production",
    seller: "EcoFashion",
    isUserSeller: true, // Flag to indicate if the current user is the seller
  },
  {
    id: 2,
    title: "Upcycled Tote Bag",
    description: "Handmade from recycled materials",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=60",
    category: "Accessories",
    condition: "New",
    priceUSD: 25.00,
    priceCoins: 500,
    impact: "Made from recycled plastics",
    seller: "GreenCrafter",
  },
  {
    id: 3,
    title: "Sustainable Sneakers",
    description: "Made from recycled ocean plastic",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=60",
    category: "Footwear",
    condition: "New",
    priceUSD: 89.99,
    priceCoins: 1800,
    impact: "Removes 1kg ocean plastic",
    seller: "EcoSteps",
  },
  // Add more listings with varying prices and categories
  {
    id: 4,
    title: "Solar Power Bank",
    description: "10000mAh portable solar charger",
    image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=500&q=60",
    category: "Electronics",
    condition: "New",
    priceUSD: 59.99,
    priceCoins: 1200,
    impact: "Promotes renewable energy use",
    seller: "EcoTech",
  },
  {
    id: 5,
    title: "Bamboo Yoga Mat",
    description: "Eco-friendly exercise mat",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=500&q=60",
    category: "Sports Equipment",
    condition: "New",
    priceUSD: 35.00,
    priceCoins: 700,
    impact: "Sustainable alternative to PVC",
    seller: "GreenSports",
    isUserSeller: true, // Flag to indicate if the current user is the seller
  }
];

const CATEGORIES = [
  "All Categories",
  "Clothing",
  "Accessories",
  "Home Goods",
  "Electronics",
  "Sports Equipment",
  "Footwear"
];

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showListingForm, setShowListingForm] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [purchaseDetails, setPurchaseDetails] = useState<any>(null);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
  const [listingToDelete, setListingToDelete] = useState<any>(null);
  // Initialize listings array with sample data and any saved listings
  const [listings, setListings] = useState(() => {
    try {
      // Try to load listings from localStorage
      const savedListings = localStorage.getItem('ekoMarketListings');
      // If we have saved listings, use those, otherwise use sample listings
      if (savedListings) {
        console.log('Found saved listings in localStorage');
        return JSON.parse(savedListings);
      } else {
        console.log('No saved listings found, using sample data');
        // Save sample listings to localStorage for future use
        localStorage.setItem('ekoMarketListings', JSON.stringify(SAMPLE_LISTINGS));
        return SAMPLE_LISTINGS;
      }
    } catch (error) {
      console.error('Error loading listings:', error);
      return SAMPLE_LISTINGS;
    }
  });
  const { toast } = useToast();
  const [, navigate] = useLocation();

  // Debug output to check listings array
  console.log('Current listings in state:', listings);
  
  // Filter listings based on all criteria
  const filteredListings = listings.filter(listing => {
    const matchesCategory = selectedCategory === "All Categories" || listing.category === selectedCategory;
    const matchesPrice = (minPrice === "" || listing.priceUSD >= Number(minPrice)) &&
                        (maxPrice === "" || listing.priceUSD <= Number(maxPrice));
    const matchesSearch = searchQuery === "" ||
      listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesPrice && matchesSearch;
  });
  
  // Debug output to check filtered results
  console.log('Filtered listings:', filteredListings.length);

  const handlePriceChange = (value: string, type: 'min' | 'max') => {
    // Remove non-numeric characters except decimal point
    const numericValue = value.replace(/[^\d.]/g, '');

    // Ensure only valid numbers are entered
    if (numericValue === '' || !isNaN(Number(numericValue))) {
      if (type === 'min') {
        setMinPrice(numericValue);
      } else {
        setMaxPrice(numericValue);
      }
    }
  };

  const handleListItem = async (values: any) => {
    console.log('New listing values:', values);
    
    // Create a new listing with all required fields
    const newListing = {
      id: Date.now(), // Generate a unique ID
      title: values.title || "New Product",
      description: values.description || "No description provided",
      image: values.imageUrl || "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?auto=format&fit=crop&w=500&q=60", // Use base64 image data from the form
      category: values.category || "Clothing",
      condition: values.condition || "New",
      priceUSD: Number(values.priceUSD) || 10.00,
      priceCoins: Number(values.priceCoins) || 200,
      impact: values.impact || "Eco-friendly product",
      seller: "You", // This would be the current user's username in a real app
      isUserSeller: true, // Mark as user's own listing
    };
    
    console.log('Created new listing object:', newListing);
    
    // Add the new listing to the state and persist to localStorage
    setListings(prevListings => {
      console.log('Previous listings count:', prevListings.length);
      const updated = [newListing, ...prevListings];
      console.log('Updated listings count:', updated.length);
      
      // Save to localStorage
      localStorage.setItem('ekoMarketListings', JSON.stringify(updated));
      
      return updated;
    });
    
    // Force a re-render by setting some state
    setSearchQuery('');
    
    toast({
      title: "Item Listed Successfully! 🌱",
      description: "Your item has been added to the marketplace.",
      className: "bg-green-50 border-green-200",
    });
    setShowListingForm(false);
  };

  const handleAddToCart = (listing: any) => {
    setSelectedListing(listing);
    setIsPaymentModalOpen(true);
  };

  // Update the handlePaymentTypeSelect function
  const handlePaymentTypeSelect = async (paymentType: 'usd' | 'eco-coins') => {
    if (!selectedListing) return;

    setIsPaymentModalOpen(false);
    setProcessingPayment(true);

    try {
      if (paymentType === 'usd') {
        // Create payment intent for Stripe checkout
        const response = await fetch('/api/eco-coins/marketplace/purchase', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: 1, // TODO: Replace with actual user ID
            itemId: selectedListing.id,
            paymentType: 'usd',
            amount: selectedListing.priceUSD
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to create payment intent');
        }

        const data = await response.json();
        // Redirect to checkout page with the client secret
        navigate(`/checkout?payment_intent_client_secret=${data.clientSecret}`);
      } else {
        // Handle eco-coins payment
        const response = await fetch('/api/eco-coins/marketplace/purchase', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: 1, // TODO: Replace with actual user ID
            itemId: selectedListing.id,
            paymentType: 'eco-coins',
            amount: selectedListing.priceCoins,
            title: selectedListing.title,
            seller: selectedListing.seller,
            description: selectedListing.description
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to process eco-coins payment');
        }

        const data = await response.json();

        if (data.success) {
          toast({
            title: "Purchase Successful",
            description: `You have purchased "${selectedListing.title}" from ${selectedListing.seller} for ${selectedListing.priceCoins} eco-coins`,
            className: "bg-green-50 border-green-200",
          });

          // Set purchase details and show share modal
          setPurchaseDetails({
            title: selectedListing.title,
            seller: selectedListing.seller,
            ecoCoins: selectedListing.priceCoins,
            impact: selectedListing.impact
          });
          setShowShareModal(true);
        } else {
          throw new Error(data.error || 'Payment failed');
        }
      }
    } catch (error) {
      console.error('Payment processing error:', error);
      toast({
        title: "Payment Processing Error",
        description: error instanceof Error ? error.message : "Failed to process your payment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setProcessingPayment(false);
      setSelectedListing(null);
    }
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    // Scroll to top when changing category
    window.scrollTo(0, 0);
  };
  
  // Handle delete confirmation dialog open
  const handleDeleteClick = (listing: any) => {
    setListingToDelete(listing);
    setIsDeleteAlertOpen(true);
  };

  // Handle actual deletion when confirmed
  const handleDeleteConfirm = async () => {
    if (!listingToDelete) return;
    
    try {
      // In a real app, this would call an API endpoint to delete the item
      // For now, we'll just update the state locally and persist to localStorage
      setListings(prevListings => {
        const updated = prevListings.filter(item => item.id !== listingToDelete.id);
        
        // Save to localStorage
        localStorage.setItem('ekoMarketListings', JSON.stringify(updated));
        
        return updated;
      });
      
      setIsDeleteAlertOpen(false);
      setListingToDelete(null);
      
      toast({
        title: "Item Deleted",
        description: `"${listingToDelete.title}" has been removed from the marketplace.`,
        className: "bg-green-50 border-green-200",
      });
    } catch (error) {
      console.error('Error deleting item:', error);
      toast({
        title: "Error",
        description: "Failed to delete the item. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      {showListingForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl bg-white rounded-lg overflow-auto max-h-[90vh]"
          >
            <ListItemForm
              onSubmit={handleListItem}
              onClose={() => setShowListingForm(false)}
            />
          </motion.div>
        </div>
      )}

      <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/')}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">Eko Marketplace</h1>
            <p className="text-muted-foreground">Buy and sell sustainable items</p>
          </div>
          <Button
            variant="default"
            onClick={() => setShowListingForm(true)}
            className="bg-primary hover:bg-primary/90"
          >
            <Plus className="h-4 w-4 mr-2" />
            List Item
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="md:col-span-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search for items..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Filters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Categories */}
              <div>
                <h3 className="font-medium mb-3">Categories</h3>
                <div className="space-y-2">
                  {CATEGORIES.map(category => (
                    <button
                      key={category}
                      onClick={() => handleCategoryClick(category)}
                      className={`w-full text-left px-2 py-1 rounded ${
                        selectedCategory === category
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-primary/5"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Input */}
              <div>
                <h3 className="font-medium mb-3">Price Range</h3>
                <div className="space-y-2">
                  <div>
                    <label className="text-sm text-muted-foreground">Min Price ($)</label>
                    <Input
                      type="text"
                      value={minPrice}
                      onChange={(e) => handlePriceChange(e.target.value, 'min')}
                      placeholder="0"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Max Price ($)</label>
                    <Input
                      type="text"
                      value={maxPrice}
                      onChange={(e) => handlePriceChange(e.target.value, 'max')}
                      placeholder="No limit"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Type */}
              <div>
                <h3 className="font-medium mb-3">Payment Type</h3>
                <div className="space-y-2">
                  <button className="w-full text-left px-2 py-1 rounded hover:bg-primary/5">
                    <Tag className="h-4 w-4 inline mr-2" />
                    USD
                  </button>
                  <button className="w-full text-left px-2 py-1 rounded hover:bg-primary/5">
                    <Leaf className="h-4 w-4 inline mr-2" />
                    Eco-coins
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Grid */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max">
            {filteredListings.map(listing => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group relative overflow-hidden">
                  <CardContent className="pt-6">
                    <div className="mb-4 aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold group-hover:text-primary transition-colors">
                        {listing.title}
                      </h3>
                      {listing.isUserSeller && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => {
                            e.stopPropagation();  // Prevent triggering other click events
                            handleDeleteClick(listing);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      by {listing.seller}
                    </p>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">${listing.priceUSD}</span>
                      <span className="text-sm text-primary flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        {listing.priceCoins} coins
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-primary flex items-center gap-1 mb-4">
                      <Leaf className="h-3 w-3" />
                      {listing.impact}
                    </div>
                    <Button 
                      className="w-full" 
                      variant="outline"
                      onClick={() => handleAddToCart(listing)}
                    >
                      <ShoppingBag className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Type Modal */}
      <PaymentTypeModal
        isOpen={isPaymentModalOpen}
        onClose={() => {
          setIsPaymentModalOpen(false);
          setSelectedListing(null);
        }}
        onSelectPaymentType={handlePaymentTypeSelect}
        listing={selectedListing}
      />

      {processingPayment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      )}

      {/* Add SharePurchaseModal */}
      {showShareModal && purchaseDetails && (
        <SharePurchaseModal
          isOpen={showShareModal}
          onClose={() => {
            setShowShareModal(false);
            setPurchaseDetails(null);
            navigate('/marketplace');
          }}
          purchase={purchaseDetails}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove your listing "{listingToDelete?.title}" from the Eko Marketplace.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setListingToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}