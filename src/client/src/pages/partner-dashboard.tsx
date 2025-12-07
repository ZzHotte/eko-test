import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Leaf, CreditCard, TrendingUp, Users } from "lucide-react";
import { SDGIcon } from "@/components/sdg-icon";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Mock partner data - would come from API in production
const MOCK_PARTNER_DATA = {
  id: 1,
  name: "EcoTech Solutions",
  totalRedemptions: 1250,
  coinsRedeemed: 25000,
  environmentalImpact: {
    co2Reduced: 2500, // kg
    wasteReduced: 500, // kg
    energySaved: 1000, // kWh
  },
  monthlyRedemptions: [
    { month: "Jan", redemptions: 150, impact: 300 },
    { month: "Feb", redemptions: 200, impact: 400 },
    { month: "Mar", redemptions: 300, impact: 600 },
  ],
  sdgContributions: [
    { goal: 11, impact: 35 },
    { goal: 12, impact: 45 },
    { goal: 13, impact: 20 },
  ],
};

export default function PartnerDashboard() {
  const { data: partner = MOCK_PARTNER_DATA } = useQuery({
    queryKey: ["/api/partner/1"],
  });

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">{partner.name}</h1>
          <p className="text-muted-foreground">Partner ESG Dashboard</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export ESG Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Redemptions</CardTitle>
            <CreditCard className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{partner.totalRedemptions}</div>
            <p className="text-xs text-muted-foreground">Eco-coin transactions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Reduced</CardTitle>
            <Leaf className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{partner.environmentalImpact.co2Reduced}kg</div>
            <p className="text-xs text-muted-foreground">Through eco-coin redemptions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Saved</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{partner.environmentalImpact.energySaved}kWh</div>
            <p className="text-xs text-muted-foreground">Total energy conservation</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Coins Redeemed</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{partner.coinsRedeemed}</div>
            <p className="text-xs text-muted-foreground">Total eco-coins</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Redemption Impact</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={partner.monthlyRedemptions}>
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

        <Card>
          <CardHeader>
            <CardTitle>SDG Contributions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {partner.sdgContributions.map((contribution) => (
                <div key={contribution.goal} className="flex items-center gap-4">
                  <SDGIcon goal={contribution.goal} className="h-10 w-10" clickable={false} />
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-primary/10">
                      <div 
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${contribution.impact}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium">{contribution.impact}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
