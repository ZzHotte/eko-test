import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { LineChart, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Leaf, Droplet, Trash2, Zap, Bike, Calendar, CheckCircle2, ArrowLeft, Heart, School, Building2, Factory, Sun, Waves, TreePine, HandshakeIcon, Scale, ShoppingBag, Recycle } from "lucide-react";
import { ACTION_TYPES, type User, type Action } from "@shared/schema";
import { GlobeProgress } from "@/components/globe-progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

// SDG Data
const SDG_GOALS = [
  {
    id: 1,
    icon: Heart,
    title: "No Poverty",
    description: "End poverty in all its forms everywhere"
  },
  {
    id: 2,
    icon: Leaf,
    title: "Zero Hunger",
    description: "End hunger, achieve food security and improved nutrition"
  },
  {
    id: 3,
    icon: Heart,
    title: "Good Health and Well-being",
    description: "Ensure healthy lives and promote well-being for all"
  },
  {
    id: 4,
    icon: School,
    title: "Quality Education",
    description: "Ensure inclusive and equitable quality education"
  },
  {
    id: 5,
    icon: "⚧", // Updated Gender Equality icon
    title: "Gender Equality",
    description: "Achieve gender equality and empower all women and girls"
  },
  {
    id: 6,
    icon: Droplet,
    title: "Clean Water and Sanitation",
    description: "Ensure availability and sustainable management of water"
  },
  {
    id: 7,
    icon: Sun,
    title: "Affordable and Clean Energy",
    description: "Ensure access to affordable, reliable, sustainable energy"
  },
  {
    id: 8,
    icon: Building2,
    title: "Decent Work and Economic Growth",
    description: "Promote sustained, inclusive economic growth"
  },
  {
    id: 9,
    icon: Factory,
    title: "Industry, Innovation and Infrastructure",
    description: "Build resilient infrastructure, promote inclusive industrialization"
  },
  {
    id: 10,
    icon: HandshakeIcon,
    title: "Reduced Inequalities",
    description: "Reduce inequality within and among countries"
  },
  {
    id: 11,
    icon: Building2,
    title: "Sustainable Cities and Communities",
    description: "Make cities inclusive, safe, resilient and sustainable"
  },
  {
    id: 12,
    icon: "♻️",
    title: "Responsible Consumption and Production",
    description: "Ensure sustainable consumption and production patterns"
  },
  {
    id: 13,
    icon: "🌡️",
    title: "Climate Action",
    description: "Take urgent action to combat climate change"
  },
  {
    id: 14,
    icon: Waves,
    title: "Life Below Water",
    description: "Conserve and sustainably use the oceans and marine resources"
  },
  {
    id: 15,
    icon: TreePine,
    title: "Life on Land",
    description: "Protect, restore and promote sustainable use of terrestrial ecosystems"
  },
  {
    id: 16,
    icon: Scale,
    title: "Peace, Justice and Strong Institutions",
    description: "Promote peaceful and inclusive societies for sustainable development"
  },
  {
    id: 17,
    icon: HandshakeIcon,
    title: "Partnerships for the Goals",
    description: "Strengthen the means of implementation and revitalize global partnership"
  }
];

// Mock user ID for demo
const MOCK_USER_ID = 1;

// Mock actions data for demo
const MOCK_ACTIONS: Action[] = [
  {
    id: 1,
    userId: MOCK_USER_ID,
    type: "CYCLING",
    points: 50,
    completed: true,
    completedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    co2Saved: 2.5,
    plasticReduced: 0,
    energySaved: 0,
    distance: 15
  },
  {
    id: 2,
    userId: MOCK_USER_ID,
    type: "RECYCLING",
    points: 30,
    completed: true,
    completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    co2Saved: 1.5,
    plasticReduced: 2.3,
    energySaved: 0,
    distance: 0
  },
  {
    id: 3,
    userId: MOCK_USER_ID,
    type: "ENERGY",
    points: 40,
    completed: true,
    completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    co2Saved: 3.2,
    plasticReduced: 0,
    energySaved: 5.5,
    distance: 0
  }
];

const CHART_COLORS = {
  co2: "#10b981",
  plastic: "#6366f1",
  energy: "#f59e0b",
  distance: "#3b82f6",
  water: "#0ea5e9"
};

export default function ProgressTracking() {
  const [, setLocation] = useLocation();

  const { data: user } = useQuery<User>({
    queryKey: ["/api/users", MOCK_USER_ID],
  });

  const { data: actions = MOCK_ACTIONS } = useQuery<Action[]>({
    queryKey: ["/api/actions", MOCK_USER_ID],
    initialData: MOCK_ACTIONS
  });

  // Process actions data for charts
  const impactData = actions.map(action => ({
    date: new Date(action.completedAt || '').toLocaleDateString(),
    co2: action.co2Saved,
    plastic: action.plasticReduced,
    energy: action.energySaved,
    distance: action.distance || 0,
  }));

  // Calculate total impact percentages for pie chart
  const totalImpact = user ? {
    co2: user.totalCo2Saved,
    plastic: user.totalPlasticReduced,
    energy: user.totalEnergySaved,
    distance: user.totalDistance
  } : null;

  const pieData = totalImpact ? Object.entries(totalImpact).map(([key, value]) => ({
    name: key,
    value: value,
  })) : [];

  const StatCard = ({ icon: Icon, title, value, unit, color, maxValue = 200 }: {
    icon: typeof Leaf;
    title: string;
    value: number;
    unit: string;
    color: string;
    maxValue?: number;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="bg-white/50 backdrop-blur border-primary/10 hover:shadow-lg transition-all">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className="rounded-full p-2" style={{ backgroundColor: `rgba(${color === 'green-600' ? '22, 163, 74' : color === 'blue-500' ? '59, 130, 246' : color === 'sky-500' ? '14, 165, 233' : color === 'amber-500' ? '245, 158, 11' : '99, 102, 241'}, 0.1)` }}>
            <Icon style={{ color: `${color === 'green-600' ? '#16a34a' : color === 'blue-500' ? '#3b82f6' : color === 'sky-500' ? '#0ea5e9' : color === 'amber-500' ? '#f59e0b' : '#6366f1'}` }} className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value.toFixed(1)}</div>
          <p className="text-xs text-muted-foreground">{unit}</p>
          <div className="h-2 mt-2 rounded-full bg-gray-100 overflow-hidden">
            <div 
              className="h-full rounded-full" 
              style={{ 
                width: `${Math.min((value / maxValue) * 100, 100)}%`,
                backgroundColor: `${color === 'green-600' ? '#16a34a' : color === 'blue-500' ? '#3b82f6' : color === 'sky-500' ? '#0ea5e9' : color === 'amber-500' ? '#f59e0b' : '#6366f1'}`
              }}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const RecentActivityCard = ({ actions }: { actions: Action[] }) => {
    if (!actions || actions.length === 0) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center text-muted-foreground py-8">
              No recent activities. Start tracking your eco-friendly actions!
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[300px] w-full pr-4">
            <div className="space-y-4">
              {actions.map((action) => (
                <div
                  key={action.id}
                  className="flex items-start gap-4 p-3 rounded-lg bg-muted/50"
                >
                  <div className="rounded-full p-2 bg-primary/10">
                    {action.type === 'CYCLING' && <Bike className="h-4 w-4 text-primary" />}
                    {action.type === 'RECYCLING' && <Trash2 className="h-4 w-4 text-green-500" />}
                    {action.type === 'ENERGY' && <Zap className="h-4 w-4 text-yellow-500" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">
                        {action.type.charAt(0) + action.type.slice(1).toLowerCase()} Activity
                      </h4>
                      <span className="text-sm text-muted-foreground">
                        {format(new Date(action.completedAt || ''), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <div className="mt-1 space-y-1">
                      {action.co2Saved > 0 && (
                        <p className="text-sm flex items-center gap-2">
                          <Leaf className="h-3 w-3 text-green-500" />
                          {action.co2Saved}kg CO₂ saved
                        </p>
                      )}
                      {action.plasticReduced > 0 && (
                        <p className="text-sm flex items-center gap-2">
                          <Trash2 className="h-3 w-3 text-green-500" />
                          {action.plasticReduced}kg plastic reduced
                        </p>
                      )}
                      {action.energySaved > 0 && (
                        <p className="text-sm flex items-center gap-2">
                          <Zap className="h-3 w-3 text-yellow-500" />
                          {action.energySaved}kWh energy saved
                        </p>
                      )}
                      {action.distance > 0 && (
                        <p className="text-sm flex items-center gap-2">
                          <Bike className="h-3 w-3 text-primary" />
                          {action.distance}km cycled
                        </p>
                      )}
                    </div>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation('/')}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-6 w-6" />
          <span className="sr-only">Back to Home</span>
        </Button>
        <h1 className="text-3xl font-bold">Track Progress</h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="py-16 text-center"
      >
        <GlobeProgress 
          co2Saved={150}
          maxCo2={1000} 
        />
      </motion.div>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Environmental Impact</h1>
          <p className="text-muted-foreground">Track your sustainability journey</p>
        </div>
        <Card className="p-2">
          <Calendar className="h-5 w-5 text-primary" />
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-5 mb-8">
        <StatCard
          icon={Leaf}
          title="CO₂ Reduction"
          value={150}
          unit="kg CO₂"
          color="green-600"
          maxValue={300}
        />
        <StatCard
          icon={Trash2}
          title="Plastic Saved"
          value={user?.totalPlasticReduced || 0}
          unit="kg plastic"
          color="indigo-500"
        />
        <StatCard
          icon={Zap}
          title="Energy Saved"
          value={user?.totalEnergySaved || 0}
          unit="kWh"
          color="amber-500"
        />
        <StatCard
          icon={Bike}
          title="Distance Cycled"
          value={123}
          unit="km"
          color="blue-500"
          maxValue={200}
        />
        <StatCard
          icon={Droplet}
          title="Water Saved"
          value={973}
          unit="liters"
          color="sky-500"
          maxValue={1500}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <RecentActivityCard actions={actions} />

        <Card>
          <CardHeader>
            <CardTitle>Impact Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={Object.values(CHART_COLORS)[index]} 
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Track Your Actions Section */}
      <div className="mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <CardTitle>Track Your Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {/* Direct inline implementation of action cards without complex page detection */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Object.entries(ACTION_TYPES).map(([key, action]) => {
                const IconComponent = (() => {
                  if (key === "RECYCLING") return Recycle;
                  if (key === "CYCLING") return Bike;
                  if (key === "ENERGY") return Zap;
                  if (key === "WATER") return Droplet;
                  if (key === "TRANSPORT") return ShoppingBag;
                  if (key === "VEGETARIAN") return Leaf;
                  return Leaf; // Default icon
                })();
                
                return (
                  <Card 
                    key={key}
                    className="relative overflow-hidden hover:scale-105 cursor-pointer transition-all duration-200 ease-in-out
                             bg-white hover:bg-primary/5 border-2 border-primary/20 hover:border-primary/30
                             rounded-xl shadow-lg hover:shadow-xl"
                    onClick={() => console.log(`Action clicked: ${key}`)}
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div className="rounded-full bg-primary/10 p-3 mb-4">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-medium mb-2">{action.label}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <IconComponent className="h-4 w-4" />
                        <span>{action.points > 0 ? `${action.points} eko-coins` : 'Variable rewards'}</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Marketplace Contributions Section */}
      <div className="mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-primary" />
              <CardTitle>Your Marketplace Listings</CardTitle>
            </div>
            <Button variant="outline" size="sm" onClick={() => setLocation('/marketplace')}>
              View Marketplace
            </Button>
          </CardHeader>
          <CardContent>
            {(() => {
              // Try to get marketplace listings from localStorage
              let userListings = [];
              try {
                const savedListings = localStorage.getItem('ekoMarketListings');
                if (savedListings) {
                  const allListings = JSON.parse(savedListings);
                  // Filter to just show the user's listings
                  userListings = allListings.filter(listing => listing.isUserSeller === true);
                }
              } catch (error) {
                console.error('Error loading listings:', error);
              }

              if (userListings.length === 0) {
                return (
                  <div className="text-center text-muted-foreground py-8">
                    You haven't listed any items in the marketplace yet.
                    <div className="mt-2">
                      <Button variant="link" onClick={() => setLocation('/marketplace')}>
                        List your first item
                      </Button>
                    </div>
                  </div>
                );
              }

              return (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userListings.map(listing => (
                    <div key={listing.id} className="border rounded-lg p-4 bg-white/90">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100">
                          <img 
                            src={listing.image} 
                            alt={listing.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <h4 className="font-medium text-sm truncate">{listing.title}</h4>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">${listing.priceUSD}</span>
                            <span className="text-xs text-primary">{listing.priceCoins} coins</span>
                          </div>
                          <p className="text-xs text-primary mt-1 truncate">
                            {listing.impact}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8">
          <CardHeader>
            <CardTitle>
              UN Sustainable Development Goals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-9 gap-4">
              {SDG_GOALS.map((goal) => (
                <HoverCard key={goal.id}>
                  <HoverCardTrigger asChild>
                    <div 
                      className="flex flex-col items-center justify-center p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors cursor-help"
                    >
                      {typeof goal.icon === 'string' ? (
                        <span className="text-2xl">{goal.icon}</span>
                      ) : (
                        <goal.icon className="w-6 h-6 text-primary" />
                      )}
                      <span className="text-xs font-medium mt-1">Goal {goal.id}</span>
                    </div>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-80">
                    <div className="flex justify-between space-x-4">
                      <div>
                        <h4 className="text-sm font-semibold">{goal.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {goal.description}
                        </p>
                      </div>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          </CardContent>
        </Card>

      <Card>
        <CardHeader>
          <CardTitle>Long-term Progress</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={impactData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="co2" name="CO₂ Saved (kg)" stroke={CHART_COLORS.co2} />
              <Line type="monotone" dataKey="plastic" name="Plastic Reduced (kg)" stroke={CHART_COLORS.plastic} />
              <Line type="monotone" dataKey="energy" name="Energy Saved (kWh)" stroke={CHART_COLORS.energy} />
              <Line type="monotone" dataKey="distance" name="Distance Cycled (km)" stroke={CHART_COLORS.distance} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}