import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Leaf, CreditCard, TrendingUp, Users, ArrowLeft } from "lucide-react";
import { SiUber } from "react-icons/si";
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

// Mock data for Uber's sustainability metrics
const UBER_ESG_DATA = {
  name: "Uber",
  totalRedemptions: 3200,
  coinsRedeemed: 64000,
  environmentalImpact: {
    co2Reduced: 7500,
    wasteReduced: 0,
    energySaved: 1500,
  },
  monthlyRedemptions: [
    { month: "Jan", redemptions: 400, impact: 800 },
    { month: "Feb", redemptions: 500, impact: 1000 },
    { month: "Mar", redemptions: 800, impact: 1600 },
  ],
  products: [
    {
      id: 1,
      name: "Green Ride Pass",
      description: "10 rides in electric vehicles with eco-friendly drivers",
      regularPrice: 149.99,
      discountedPrice: 129.99,
      coinCost: 2000,
      impact: "Reduces carbon emissions by choosing electric vehicles",
      inStock: true
    },
    {
      id: 2,
      name: "Sustainable Transit Bundle",
      description: "Combined package of bike, scooter, and EV rides",
      regularPrice: 99.99,
      discountedPrice: 79.99,
      coinCost: 1500,
      impact: "Promotes multi-modal sustainable transportation",
      inStock: true
    },
    {
      id: 3,
      name: "Carbon Offset Contribution",
      description: "Offset your ride's carbon footprint",
      regularPrice: 25.00,
      coinCost: 300,
      impact: "Direct contribution to carbon offset projects",
      inStock: true
    }
  ]
};

export default function UberPage() {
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
          partnerCode: 'UBER',
          productName: selectedProduct.name,
          productDescription: selectedProduct.description,
          impact: selectedProduct.impact,
          coinCost: selectedProduct.coinCost
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create payment');
      }

      const data = await response.json();
      console.log('Payment intent created:', data);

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
            <SiUber className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Uber</h1>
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
            {UBER_ESG_DATA.products.map((product) => (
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
                <div className="text-2xl font-bold">{UBER_ESG_DATA.totalRedemptions}</div>
                <p className="text-xs text-muted-foreground">Eco-coin transactions</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">CO₂ Reduced</CardTitle>
                <Leaf className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{UBER_ESG_DATA.environmentalImpact.co2Reduced}kg</div>
                <p className="text-xs text-muted-foreground">Through eco-coin redemptions</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Energy Saved</CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{UBER_ESG_DATA.environmentalImpact.energySaved}kWh</div>
                <p className="text-xs text-muted-foreground">Total energy conservation</p>
              </CardContent>
            </Card>
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Coins Redeemed</CardTitle>
                <Users className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{UBER_ESG_DATA.coinsRedeemed}</div>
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
                <LineChart data={UBER_ESG_DATA.monthlyRedemptions}>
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
              Would you like to purchase this reward from Uber?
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