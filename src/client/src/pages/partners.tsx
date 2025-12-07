import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building, Leaf, Tag, ArrowLeft } from "lucide-react";
import { SiApple, SiUber, SiWalmart, SiAmazon } from "react-icons/si";
import { SDGIcon } from "@/components/sdg-icon";
import { motion } from "framer-motion";

// Comprehensive partner data
const PARTNERS = [
  {
    icon: SiApple,
    name: "Apple",
    description: "Global technology leader committed to environmental innovation.",
    initiative: "Committed to carbon neutrality by 2030 across entire business, including manufacturing supply chain and product lifecycle.",
    sdgGoal: 12, // Responsible Consumption & Production
    impact: {
      co2Reduced: 2500,
      wasteReduced: 500,
      energySaved: 1000,
    },
    products: [
      {
        name: "Certified Refurbished Products",
        description: "High-quality refurbished Apple devices with full warranty",
        coinValue: 5000
      },
      {
        name: "Trade-in Program",
        description: "Earn eco-coins for recycling your old devices",
        coinValue: 3000
      }
    ]
  },
  {
    icon: SiUber,
    name: "Uber",
    description: "Revolutionizing transportation with sustainable solutions.",
    initiative: "Pledged to become a zero-emission platform by 2040, with 100% of rides taking place in zero-emission vehicles.",
    sdgGoal: 11, // Sustainable Cities & Communities
    impact: {
      co2Reduced: 1800,
      wasteReduced: 300,
      energySaved: 800,
    },
    products: [
      {
        name: "Green Ride Credits",
        description: "Extra rewards for choosing electric vehicle rides",
        coinValue: 2000
      },
      {
        name: "Eco-Route Selection",
        description: "Earn coins for choosing eco-friendly routes",
        coinValue: 1000
      }
    ]
  },
  {
    icon: SiWalmart,
    name: "Walmart",
    description: "Leading retail transformation towards sustainability.",
    initiative: "Targeting zero emissions by 2040 and aims to protect, manage, or restore at least 50 million acres of land.",
    sdgGoal: 12, // Responsible Consumption & Production
    impact: {
      co2Reduced: 3000,
      wasteReduced: 800,
      energySaved: 1500,
    },
    products: [
      {
        name: "Eco-Friendly Product Line",
        description: "Special rewards on sustainable products",
        coinValue: 1500
      },
      {
        name: "Packaging Reduction Program",
        description: "Earn coins for using reusable bags",
        coinValue: 500
      }
    ]
  },
  {
    icon: SiAmazon,
    name: "Amazon",
    description: "E-commerce giant pioneering sustainable practices.",
    initiative: "Committed to The Climate Pledge to be net-zero carbon by 2040 and run on 100% renewable energy by 2025.",
    sdgGoal: 13, // Climate Action
    impact: {
      co2Reduced: 3500,
      wasteReduced: 1000,
      energySaved: 2000,
    },
    products: [
      {
        name: "Climate Pledge Friendly",
        description: "Earn rewards on certified sustainable products",
        coinValue: 2500
      },
      {
        name: "Amazon Second Chance",
        description: "Rewards for recycling Amazon packaging",
        coinValue: 1000
      }
    ]
  }
];

export default function PartnersPage() {
  const [, navigate] = useLocation();
  const [selectedPartner, setSelectedPartner] = useState<typeof PARTNERS[0] | null>(null);

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/")}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2">
          <Building className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">Our Partner Companies</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PARTNERS.map((partner) => (
          <motion.div
            key={partner.name}
            whileHover={{ scale: 1.02, zIndex: 20 }}
            className="cursor-pointer relative"
            onClick={() => setSelectedPartner(partner)}
          >
            <Card className="h-full bg-white/50 backdrop-blur border-primary/10 flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="rounded-full bg-primary/5 w-12 h-12 flex items-center justify-center">
                    <partner.icon className="h-6 w-6 text-primary" />
                  </div>
                  <SDGIcon goal={partner.sdgGoal} className="h-8 w-8" clickable={false} />
                </div>
                <CardTitle className="mt-4">{partner.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-foreground mb-4">{partner.description}</p>
                <div className="space-y-4 flex-1">
                  <div className="bg-primary/5 p-3 rounded-lg">
                    <p className="text-sm text-primary flex items-center gap-2">
                      <Leaf className="h-4 w-4" />
                      {partner.initiative}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>CO₂ Reduced:</span>
                      <span className="font-medium">{partner.impact.co2Reduced}kg</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Waste Reduced:</span>
                      <span className="font-medium">{partner.impact.wasteReduced}kg</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Energy Saved:</span>
                      <span className="font-medium">{partner.impact.energySaved}kWh</span>
                    </div>
                  </div>
                </div>
                <Button
                  className="w-full mt-4"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/partners/${partner.name.toLowerCase()}`);
                  }}
                >
                  View Rewards
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}