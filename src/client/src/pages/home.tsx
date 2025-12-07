import React from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { EcoActionForm } from "@/components/eco-action-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Leaf, LineChart, Users, Trophy, Award, Building, Tag, Recycle, Plus, ArrowRight, Calculator, LogOut, User as UserIcon, ChevronDown, Settings, Shield } from "lucide-react";
import { SiApple, SiUber, SiWalmart, SiAmazon } from "react-icons/si";
import { SDGIcon } from "@/components/sdg-icon";
import { CreateChallengeForm } from "@/components/create-challenge-form";
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import type { User } from "@shared/schema";
import { ACHIEVEMENT_TYPES } from "@shared/schema";
import { motion } from "framer-motion";
import { OnboardingModal } from "@/components/onboarding-modal";
import { EcoPreferences } from "@/components/eco-preferences";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ListItemForm } from "@/components/list-item-form";
import { AchievementIcon } from "@/components/achievement-icon";
import { EcoWalletInfo } from "@/components/eco-wallet-info";
import { AuthContext } from "@/context/AuthContext";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { TopNav } from "@/components/top-nav";

// Mock user ID for demo
const MOCK_USER_ID = 1;


const FeatureCard = ({ icon: Icon, title, description, onClick }: {
  icon: typeof Leaf,
  title: string,
  description: string,
  onClick?: () => void
}) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="w-full"
    onClick={onClick}
  >
    <Card className={`relative bg-white/50 backdrop-blur border-primary/10 h-[250px] flex flex-col group ${onClick ? 'cursor-pointer' : ''} overflow-hidden`}>
      <div className="absolute inset-0 bg-blue-500/0 transition-colors group-hover:bg-blue-500/10 pointer-events-none" />
      <CardContent className="pt-6 flex flex-col h-full relative z-10">
        <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground flex-grow">{description}</p>
      </CardContent>
    </Card>
  </motion.div>
);

const PartnerCard = ({ icon: Icon, name, initiative, sdgGoal }: {
  icon: typeof SiApple,
  name: string,
  initiative: string,
  sdgGoal: number
}) => {
  const [, navigate] = useLocation();

  const getPartnerPath = (name: string) => {
    return `/partners/${name.toLowerCase()}`;
  };

  const handleClick = () => {
    // Navigate to partner page
    navigate(getPartnerPath(name));
    // Ensure we're at the top of the page
    window.scrollTo(0, 0);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="w-full cursor-pointer hover:shadow-lg transition-all"
      onClick={handleClick}
    >
      <Card className="bg-white/50 backdrop-blur border-primary/10 h-[200px] flex flex-col">
        <CardContent className="pt-6 flex flex-col h-full">
          <div className="rounded-full bg-primary/5 w-12 h-12 flex items-center justify-center mb-4">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-2">{name}</h3>
          <p className="text-muted-foreground flex-grow text-sm">{initiative}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const PARTNERS = [
  {
    icon: SiApple,
    name: "Apple",
    initiative: "Committed to carbon neutrality by 2030 across entire business, including manufacturing supply chain and product lifecycle.",
    sdgGoal: 12 // Responsible Consumption & Production
  },
  {
    icon: SiUber,
    name: "Uber",
    initiative: "Pledged to become a zero-emission platform by 2040, with 100% of rides taking place in zero-emission vehicles.",
    sdgGoal: 11 // Sustainable Cities & Communities
  },
  {
    icon: SiWalmart,
    name: "Walmart",
    initiative: "Targeting zero emissions by 2040 and aims to protect, manage, or restore at least 50 million acres of land.",
    sdgGoal: 12 // Responsible Consumption & Production
  },
  {
    icon: SiAmazon,
    name: "Amazon",
    initiative: "Committed to The Climate Pledge to be net-zero carbon by 2040 and run on 100% renewable energy by 2025.",
    sdgGoal: 13 // Climate Action
  }
];

const FEATURED_LISTINGS = [
  {
    id: 1,
    title: "Vintage Denim Jacket",
    seller: "EcoFashion",
    price: 45.00,
    ecoCoins: 900,
    impact: "Saves 13kg CO2",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=500&q=60"
  },
  {
    id: 2,
    title: "Upcycled Tote Bag",
    seller: "GreenCrafter",
    price: 25.00,
    ecoCoins: 500,
    impact: "Recycled materials",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=500&q=60"
  },
  {
    id: 3,
    title: "Sustainable Sneakers",
    seller: "EcoSteps",
    price: 89.99,
    ecoCoins: 1800,
    impact: "Eco-friendly materials",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=500&q=60"
  }
];

const Home = () => {
  const [showPreferences, setShowPreferences] = useState(false);
  const [showListingForm, setShowListingForm] = useState(false);
  const [showWalletInfo, setShowWalletInfo] = useState(false);
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const { user: authUser } = React.useContext(AuthContext);

  const { data: user } = useQuery<User>({
    queryKey: [`/api/users/${MOCK_USER_ID}`],
    enabled: !!authUser,
  });

  // Find the next achievement requirement based on current points
  const nextAchievement = Object.values(ACHIEVEMENT_TYPES).find(
    achievement => (user?.points || 0) < achievement.requirement
  );

  const prevAchievement = Object.values(ACHIEVEMENT_TYPES)
    .filter(achievement => (user?.points || 0) >= achievement.requirement)
    .pop();

  const startPoints = prevAchievement ? prevAchievement.requirement : 0;
  const endPoints = nextAchievement ? nextAchievement.requirement : startPoints + 100;
  const currentProgress = Math.max(0, (user?.points || 0) - startPoints);
  const totalRequired = endPoints - startPoints;

  const progressPercentage = Math.min((currentProgress / totalRequired) * 100, 100);

  const handlePreferencesSave = (preferences: any) => {
    setShowPreferences(false);
    toast({
      title: "Preferences saved! 🌱",
      description: "Your eco-friendly goals have been updated.",
      className: "bg-green-50 border-green-200",
    });
  };

  const handleActionComplete = (points: number) => {
    // Update the query cache after a short delay to ensure smooth animation
    setTimeout(() => {
      queryClient.invalidateQueries({ queryKey: [`/api/users/${MOCK_USER_ID}`] });
    }, 1500);

    toast({
      title: "Action Complete! 🌟",
      description: `You've earned ${points.toFixed(2)} eco-coins for your contribution.`,
      className: "bg-green-50 border-green-200",
    });
  };

  const handleListItem = async (values: any) => {
    // In a real app, this would make an API call to create the listing
    console.log('New listing:', values);

    toast({
      title: "Item Listed Successfully! 🌱",
      description: "Your item has been added to the marketplace.",
      className: "bg-green-50 border-green-200",
    });

    setShowListingForm(false);
  };

  const handleMarketplaceClick = () => {
    // Navigate to marketplace and ensure we're at the top
    navigate('/marketplace');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      {/* Top Navigation */}
      <TopNav />

      {/* Eco Wallet Info Modal */}
      <EcoWalletInfo
        isOpen={showWalletInfo}
        onClose={() => setShowWalletInfo(false)}
      />
      
      {showPreferences && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl"
          >
            <EcoPreferences onSave={handlePreferencesSave} />
          </motion.div>
        </div>
      )}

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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16 mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <Leaf className="h-12 w-12 text-primary mr-4" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 text-transparent bg-clip-text">
              EkoEarn
            </h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Track your eco-friendly actions, earn eko-coins, and make a positive impact on our planet! Join or create planet saving communities & challenges. Buy, sell, and earn in the $100B carbon market - powered by the Greenhouse Gas Protocol & United Nations Sustainable Development Goals.
          </p>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {/* EkoMirror Feature Card */}
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg border border-primary/10 shadow-sm flex flex-col items-center"
              >
                <img 
                  src="./icons/eko-mirror.png" 
                  alt="EkoMirror" 
                  className="h-16 w-16 mb-3" 
                />
                <h3 className="font-semibold text-lg text-blue-600 mb-2">EkoMirror</h3>
                <p className="text-sm text-gray-700 text-center">
                  Visually analyze your environmental impact in real-time
                </p>
              </motion.div>
              
              {/* Carbon Calculator Feature Card */}
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg border border-primary/10 shadow-sm flex flex-col items-center cursor-pointer"
                onClick={() => {
                  // Access the global calculator toggle function from App.tsx through the Nav component
                  const event = new CustomEvent('openCalculator');
                  window.dispatchEvent(event);
                }}
              >
                <div className="h-16 w-16 mb-3 flex items-center justify-center">
                  <Calculator className="h-12 w-12 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg text-green-600 mb-2">Carbon Calculator</h3>
                <p className="text-sm text-gray-700 text-center">
                  Measure and track your carbon footprint reduction
                </p>
              </motion.div>
              
              {/* Eko-coins Wallet Feature Card */}
              <motion.div
                whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-6 rounded-lg border border-primary/10 shadow-sm flex flex-col items-center cursor-pointer"
                onClick={() => setShowWalletInfo(true)}
              >
                <img 
                  src="./icons/eko-coins-wallet.png" 
                  alt="Eko-coins Wallet" 
                  className="h-16 w-16 mb-3" 
                />
                <h3 className="font-semibold text-lg text-blue-600 mb-2">Eko-coins Wallet</h3>
                <p className="text-sm text-gray-700 text-center">
                  Earn and trade eko-coins for rewards and sustainable products
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <FeatureCard
            icon={LineChart}
            title="Track Progress"
            description="Monitor your environmental impact with detailed analytics and achievements."
            onClick={() => navigate('/progress')}
          />
          <FeatureCard
            icon={Trophy}
            title="Earn Rewards"
            description="Get eco-coins and unlock badges for your sustainable actions."
            onClick={() => navigate('/rewards')}
          />
          <FeatureCard
            icon={Users}
            title="Join Community"
            description="Connect with other eco-conscious individuals and compete on the leaderboard."
            onClick={() => navigate('/communities')}
          />
          <FeatureCard
            icon={Award}
            title="Challenges"
            description="Participate in weekly eco-challenges and earn special rewards."
            onClick={() => navigate('/challenges')}
          />
        </div>

        {authUser && user && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="mb-8 bg-white/50 backdrop-blur border-primary/10">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    Your Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Progress to Next Level</span>
                    <div className="flex items-center gap-2">
                      <div className="rounded-full p-2 bg-blue-50">
                        <AchievementIcon
                          level="ECO_WARRIOR"
                          className="h-5 w-5"
                          isUnlocked={true}
                        />
                      </div>
                      <span className="text-sm font-medium text-blue-500">Eco Warrior</span>
                    </div>
                  </div>
                  <Progress
                    value={50}
                    className="h-3 bg-blue-100/30 rounded-lg shadow-inner"
                    indicatorClassName="bg-blue-600/75 rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.1)]"
                  />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-16"
            >
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                <Leaf className="h-6 w-6 text-primary" />
                Track an Action
              </h2>
              <EcoActionForm
                userId={MOCK_USER_ID}
                onActionComplete={handleActionComplete}
              />
            </motion.div>
          </>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Recycle className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-semibold">Eko Marketplace</h2>
            </div>
            <div className="flex gap-2">
              <Button
                variant="default"
                onClick={() => setShowListingForm(true)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                List Item
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/marketplace')}
                className="group"
              >
                View All
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_LISTINGS.map(listing => (
              <motion.div
                key={listing.id}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
                onClick={handleMarketplaceClick}
              >
                <Card className="group relative overflow-hidden">
                  <CardContent className="pt-6">
                    <div className="mb-4 aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {listing.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      by {listing.seller}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">${listing.price}</span>
                      <span className="text-sm text-primary flex items-center gap-1">
                        <Tag className="h-3 w-3" />
                        {listing.ecoCoins} Eko-coins
                      </span>
                    </div>
                    <div className="mt-2 text-xs text-primary flex items-center gap-1">
                      <Leaf className="h-3 w-3" />
                      {listing.impact}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pt-8 border-t border-gray-200"
        >
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Building className="h-6 w-6 text-primary" />
            Our Partner Companies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PARTNERS.map((partner) => (
              <PartnerCard
                key={partner.name}
                icon={partner.icon}
                name={partner.name}
                initiative={partner.initiative}
                sdgGoal={partner.sdgGoal}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;