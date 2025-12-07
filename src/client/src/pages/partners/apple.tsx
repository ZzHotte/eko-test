import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Leaf, CreditCard, TrendingUp, Users, ArrowLeft } from "lucide-react";
import { SiApple } from "react-icons/si";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

// Mock data for Apple's sustainability metrics
const APPLE_ESG_DATA = {
  name: "Apple",
  totalRedemptions: 2500,
  coinsRedeemed: 50000,
  environmentalImpact: {
    co2Reduced: 5000,
    wasteReduced: 1000,
    energySaved: 2500,
  },
  monthlyRedemptions: [
    { month: "Jan", redemptions: 300, impact: 600 },
    { month: "Feb", redemptions: 400, impact: 800 },
    { month: "Mar", redemptions: 600, impact: 1200 },
  ],
  products: [
    {
      id: 1,
      name: "Refurbished iPhone 13",
      description: "Certified refurbished iPhone 13 with 1-year warranty",
      regularPrice: 699.99,
      discountedPrice: 599.99,
      coinCost: 5000,
      impact: "Reduces e-waste and promotes sustainable electronics consumption",
      inStock: true
    },
    {
      id: 2,
      name: "Apple Watch Band - Recycled Edition",
      description: "Watch band made from 100% recycled ocean plastics",
      regularPrice: 49.99,
      discountedPrice: 39.99,
      coinCost: 500,
      impact: "Helps reduce ocean plastic pollution",
      inStock: true
    },
    {
      id: 3,
      name: "Tree Planting Initiative",
      description: "Plant trees through Apple's environmental program",
      regularPrice: 20.00,
      coinCost: 200,
      impact: "Direct contribution to carbon offset and biodiversity",
      inStock: true
    }
  ]
};

export default function ApplePage() {
  const [activeTab, setActiveTab] = useState("products");
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();

  const handleRedeem = async (product: any) => {
    setSelectedProduct(product);
    setShowConfirmDialog(true);
  };

  const handleConfirmRedeem = async () => {
    if (!selectedProduct) return;

    try {
      // Create payment intent with Stripe
      const response = await fetch('/api/eco-coins/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: selectedProduct.discountedPrice || selectedProduct.regularPrice,
          partnerCode: 'APPLE',
          productName: selectedProduct.name,
          productDescription: selectedProduct.description,
          impact: selectedProduct.impact,
          coinCost: selectedProduct.coinCost
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment');
      }

      const data = await response.json();

      // Redirect to checkout
      navigate(`/checkout?clientSecret=${data.clientSecret}&amount=${selectedProduct.discountedPrice || selectedProduct.regularPrice}`);
    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Failed",
        description: error instanceof Error ? error.message : "Failed to process payment",
        variant: "destructive",
      });
    } finally {
      setShowConfirmDialog(false);
      setSelectedProduct(null);
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/partners')}
          className="h-10 w-10 shrink-0 hover:bg-accent"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <SiApple className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Apple</h1>
            <p className="text-muted-foreground">Sustainability Partner</p>
          </div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-8">
          <TabsTrigger value="products">Products & Rewards</TabsTrigger>
          <TabsTrigger value="dashboard">ESG Dashboard</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {APPLE_ESG_DATA.products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="h-[400px]"
              >
                <Card className="h-full flex flex-col">
                  <CardHeader className="flex-shrink-0">
                    <CardTitle>{product.name}</CardTitle>
                    {product.discountedPrice ? (
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">
                          ${product.discountedPrice}
                        </span>
                        <span className="text-sm line-through text-muted-foreground">
                          ${product.regularPrice}
                        </span>
                      </div>
                    ) : (
                      <span className="text-2xl font-bold text-primary">
                        ${product.regularPrice}
                      </span>
                    )}
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground mb-4">{product.description}</p>
                    <div className="bg-primary/5 p-3 rounded-lg mb-4">
                      <p className="text-sm text-primary flex items-center gap-2">
                        <Leaf className="h-4 w-4" />
                        {product.impact}
                      </p>
                    </div>
                    <div className="mt-auto pt-4 border-t flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {product.coinCost} eco-coins value
                      </span>
                      <Button
                        disabled={!product.inStock}
                        onClick={() => handleRedeem(product)}
                      >
                        {product.inStock ? "Redeem" : "Out of Stock"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="dashboard">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Redemptions</CardTitle>
                <CreditCard className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{APPLE_ESG_DATA.totalRedemptions}</div>
                <p className="text-xs text-muted-foreground">Eco-coin transactions</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">CO₂ Reduced</CardTitle>
                <Leaf className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{APPLE_ESG_DATA.environmentalImpact.co2Reduced}kg</div>
                <p className="text-xs text-muted-foreground">Through eco-coin redemptions</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Energy Saved</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{APPLE_ESG_DATA.environmentalImpact.energySaved}kWh</div>
                <p className="text-xs text-muted-foreground">Total energy conservation</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Coins Redeemed</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{APPLE_ESG_DATA.coinsRedeemed}</div>
                <p className="text-xs text-muted-foreground">Total eco-coins</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Monthly Redemption Impact</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={APPLE_ESG_DATA.monthlyRedemptions}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="redemptions"
                    name="Redemptions"
                    stroke="#10b981"
                  />
                  <Line
                    type="monotone"
                    dataKey="impact"
                    name="Environmental Impact (kg CO₂)"
                    stroke="#6366f1"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export ESG Report
            </Button>
          </div>
        </TabsContent>
      </Tabs>

      {/* Add confirmation dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Purchase</DialogTitle>
            <DialogDescription>
              Would you like to purchase this reward from Apple?
            </DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="py-4">
              <h4 className="font-medium">{selectedProduct.name}</h4>
              <p className="text-sm text-muted-foreground mt-1 mb-3">
                {selectedProduct.description}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span>Price:</span>
                <span className="font-medium">
                  ${selectedProduct.discountedPrice || selectedProduct.regularPrice}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Eco-coins Value:</span>
                <span className="font-medium">{selectedProduct.coinCost} coins</span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmRedeem}>
              Proceed to Payment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}