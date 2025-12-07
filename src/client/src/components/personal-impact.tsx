import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Leaf,
  TrendingUp,
  Target,
  Award,
  Calendar,
  MapPin,
  Users,
  Zap,
  Recycle,
  Bike,
  Lightbulb,
  Droplets,
  TreePine,
  Heart,
  Star,
  CheckCircle,
  Clock,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
} from "recharts";

// Personal carbon footprint data
const carbonFootprintData = [
  { month: "Jan", transportation: 120, energy: 85, waste: 45, lifestyle: 65 },
  { month: "Feb", transportation: 110, energy: 78, waste: 42, lifestyle: 58 },
  { month: "Mar", transportation: 95, energy: 72, waste: 38, lifestyle: 52 },
  { month: "Apr", transportation: 88, energy: 68, waste: 35, lifestyle: 48 },
  { month: "May", transportation: 82, energy: 65, waste: 32, lifestyle: 45 },
  { month: "Jun", transportation: 75, energy: 62, waste: 28, lifestyle: 42 },
];

// Personal action categories
const actionCategories = [
  { name: "Transportation", value: 35, icon: <Bike className="h-4 w-4" />, color: "#3b82f6" },
  { name: "Energy Saving", value: 25, icon: <Lightbulb className="h-4 w-4" />, color: "#10b981" },
  { name: "Waste Reduction", value: 20, icon: <Recycle className="h-4 w-4" />, color: "#f59e0b" },
  { name: "Water Conservation", value: 12, icon: <Droplets className="h-4 w-4" />, color: "#06b6d4" },
  { name: "Green Lifestyle", value: 8, icon: <TreePine className="h-4 w-4" />, color: "#8b5cf6" },
];

// Personal achievements
const achievements = [
  {
    title: "Eco Warrior",
    description: "Completed 50 sustainable actions",
    icon: <Award className="h-5 w-5 text-yellow-500" />,
    progress: 50,
    target: 50,
    completed: true,
    date: "2024-06-15",
  },
  {
    title: "Carbon Saver",
    description: "Reduced carbon footprint by 25%",
    icon: <Leaf className="h-5 w-5 text-green-500" />,
    progress: 25,
    target: 30,
    completed: false,
    date: "2024-06-20",
  },
  {
    title: "Green Commuter",
    description: "Used eco-friendly transport 30 days",
    icon: <Bike className="h-5 w-5 text-blue-500" />,
    progress: 28,
    target: 30,
    completed: false,
    date: "2024-06-25",
  },
  {
    title: "Energy Efficient",
    description: "Saved 500 kWh of energy",
    icon: <Zap className="h-5 w-5 text-orange-500" />,
    progress: 450,
    target: 500,
    completed: false,
    date: "2024-07-01",
  },
];

// Personal metrics
const personalMetrics = [
  {
    label: "Total CO₂ Saved",
    value: "2.4",
    unit: "tons",
    trend: "up",
    trendValue: "-15%",
    icon: <Leaf className="h-4 w-4" />,
    color: "bg-green-600",
    description: "Carbon footprint reduction this year",
  },
  {
    label: "Actions Completed",
    value: "127",
    trend: "up",
    trendValue: "+23",
    icon: <CheckCircle className="h-4 w-4" />,
    color: "bg-blue-600",
    description: "Sustainable actions taken",
  },
  {
    label: "Energy Saved",
    value: "1,240",
    unit: "kWh",
    trend: "up",
    trendValue: "+180",
    icon: <Zap className="h-4 w-4" />,
    color: "bg-yellow-600",
    description: "Energy conservation efforts",
  },
  {
    label: "Streak Days",
    value: "23",
    trend: "up",
    trendValue: "+5",
    icon: <Heart className="h-4 w-4" />,
    color: "bg-red-600",
    description: "Consecutive eco-friendly days",
  },
];

// Weekly activity data
const weeklyActivity = [
  { day: "Mon", actions: 8, co2Saved: 12 },
  { day: "Tue", actions: 12, co2Saved: 18 },
  { day: "Wed", actions: 6, co2Saved: 9 },
  { day: "Thu", actions: 15, co2Saved: 22 },
  { day: "Fri", actions: 10, co2Saved: 15 },
  { day: "Sat", actions: 18, co2Saved: 28 },
  { day: "Sun", actions: 14, co2Saved: 21 },
];

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6"];

export function PersonalImpact() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Personal Impact Dashboard</h2>
        <p className="text-muted-foreground mt-1">
          Track your personal sustainability journey and environmental impact
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {personalMetrics.map((metric) => (
          <Card key={metric.label} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.label}
              </CardTitle>
              <div className={`${metric.color} p-2 rounded-full text-white`}>
                {metric.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {metric.description}
              </p>
              <div className="flex items-center mt-2">
                {metric.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-green-600" />
                ) : (
                  <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
                )}
                <span
                  className={`text-sm font-medium ml-1 ${
                    metric.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {metric.trendValue}
                </span>
                <span className="text-xs text-muted-foreground ml-2">
                  vs last month
                </span>
              </div>
              {metric.unit && (
                <div className="text-sm text-muted-foreground mt-1">
                  {metric.unit}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Carbon Footprint Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Carbon Footprint Reduction</CardTitle>
            <CardDescription>
              Your monthly carbon footprint by category (kg CO₂)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={carbonFootprintData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="transportation"
                  name="Transportation"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="energy"
                  name="Energy"
                  stroke="#10b981"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="waste"
                  name="Waste"
                  stroke="#f59e0b"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="lifestyle"
                  name="Lifestyle"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Action Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Action Categories</CardTitle>
            <CardDescription>
              Distribution of your sustainable actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RePieChart>
                <Pie
                  data={actionCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {actionCategories.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {actionCategories.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <div className="flex items-center gap-1">
                      {item.icon}
                      <span>{item.name}</span>
                    </div>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly Activity</CardTitle>
          <CardDescription>
            Your sustainable actions and CO₂ savings this week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="actions" name="Actions" fill="#3b82f6" />
              <Bar dataKey="co2Saved" name="CO₂ Saved (kg)" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Achievements</CardTitle>
          <CardDescription>
            Track your progress towards sustainability goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 border rounded-lg ${
                  achievement.completed
                    ? "bg-green-50 border-green-200"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {achievement.icon}
                    <div>
                      <h4 className="font-semibold">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                  {achievement.completed && (
                    <Badge variant="default" className="bg-green-600">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Completed
                    </Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span className="font-medium">
                      {achievement.progress} / {achievement.target}
                    </span>
                  </div>
                  <Progress
                    value={(achievement.progress / achievement.target) * 100}
                    className="h-2"
                  />
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    Target: {achievement.date}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
