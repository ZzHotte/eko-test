import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Landmark,
  Users,
  TreePine,
  Bus,
  Building2,
  Lightbulb,
  Droplets,
  Wind,
  Zap,
  MapPin,
  Target,
  CheckCircle,
  AlertTriangle,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

// Mock data for urban policy metrics
const policyMetrics = [
  {
    label: "Policy Effectiveness",
    value: "87%",
    trend: "up",
    trendValue: "+5%",
    icon: <Landmark className="h-4 w-4" />,
    color: "bg-blue-600",
    description: "Overall policy implementation success",
  },
  {
    label: "Citizen Engagement",
    value: "12.5K",
    trend: "up",
    trendValue: "+23%",
    icon: <Users className="h-4 w-4" />,
    color: "bg-green-600",
    description: "Active participants in city programs",
  },
  {
    label: "Urban Green Coverage",
    value: "34%",
    trend: "up",
    trendValue: "+2.1%",
    icon: <TreePine className="h-4 w-4" />,
    color: "bg-emerald-600",
    description: "Percentage of city area with green spaces",
  },
  {
    label: "Public Transit Usage",
    value: "68%",
    trend: "up",
    trendValue: "+8%",
    icon: <Bus className="h-4 w-4" />,
    color: "bg-indigo-600",
    description: "Citizens using public transportation",
  },
];

// District comparison data
const districtData = [
  { district: "Central", compliance: 92, engagement: 88, greenSpace: 45 },
  { district: "North", compliance: 85, engagement: 76, greenSpace: 38 },
  { district: "South", compliance: 78, engagement: 82, greenSpace: 52 },
  { district: "East", compliance: 88, engagement: 79, greenSpace: 41 },
  { district: "West", compliance: 81, engagement: 85, greenSpace: 36 },
];

// Policy implementation timeline
const policyTimeline = [
  { month: "Jan", greenEnergy: 45, transport: 52, waste: 38, water: 48 },
  { month: "Feb", greenEnergy: 52, transport: 58, waste: 42, water: 51 },
  { month: "Mar", greenEnergy: 58, transport: 62, waste: 48, water: 55 },
  { month: "Apr", greenEnergy: 65, transport: 68, waste: 55, water: 62 },
  { month: "May", greenEnergy: 72, transport: 74, waste: 62, water: 68 },
  { month: "Jun", greenEnergy: 78, transport: 80, waste: 68, water: 75 },
];

// Infrastructure investment breakdown
const infrastructureInvestment = [
  { name: "Renewable Energy", value: 28, amount: "$4.2M" },
  { name: "Public Transport", value: 25, amount: "$3.8M" },
  { name: "Green Spaces", value: 18, amount: "$2.7M" },
  { name: "Water Management", value: 15, amount: "$2.3M" },
  { name: "Waste Systems", value: 14, amount: "$2.1M" },
];

// Policy initiatives
const policyInitiatives = [
  {
    name: "Zero Emission Zone",
    status: "active",
    progress: 72,
    impact: "High",
    budget: "$5.2M",
    deadline: "Dec 2025",
    districts: 3,
    description: "Creating zero-emission zones in city center",
  },
  {
    name: "Green Public Transport",
    status: "active",
    progress: 85,
    impact: "High",
    budget: "$8.5M",
    deadline: "Jun 2025",
    districts: 5,
    description: "Transitioning bus fleet to electric vehicles",
  },
  {
    name: "Urban Forest Program",
    status: "active",
    progress: 58,
    impact: "Medium",
    budget: "$3.1M",
    deadline: "Dec 2026",
    districts: 5,
    description: "Planting 50,000 trees across urban areas",
  },
  {
    name: "Smart Water Grid",
    status: "planning",
    progress: 25,
    impact: "High",
    budget: "$12M",
    deadline: "Mar 2027",
    districts: 5,
    description: "IoT-enabled water distribution system",
  },
];

// Environmental impact indicators
const environmentalImpact = [
  { indicator: "Air Quality", current: 78, target: 85, unit: "AQI" },
  { indicator: "Water Quality", current: 82, target: 90, unit: "WQI" },
  { indicator: "Noise Reduction", current: 68, target: 75, unit: "%" },
  { indicator: "Waste Recycling", current: 72, target: 80, unit: "%" },
  { indicator: "Energy Efficiency", current: 75, target: 85, unit: "%" },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8", "#82ca9d"];

export function UrbanPolicyImpact() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold">Urban Policy Impact Dashboard</h2>
        <p className="text-muted-foreground mt-1">
          Monitor and analyze the effectiveness of urban sustainability policies
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {policyMetrics.map((metric) => (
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
                  <TrendingDown className="h-4 w-4 text-red-600" />
                )}
                <span
                  className={`text-sm font-medium ml-1 ${
                    metric.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {metric.trendValue}
                </span>
                <span className="text-xs text-muted-foreground ml-2">
                  vs last quarter
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* District Comparison & Investment Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* District Performance Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>District Performance Comparison</CardTitle>
            <CardDescription>
              Policy compliance and engagement by district
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={districtData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="district" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Compliance"
                  dataKey="compliance"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Radar
                  name="Engagement"
                  dataKey="engagement"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.6}
                />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Infrastructure Investment */}
        <Card>
          <CardHeader>
            <CardTitle>Infrastructure Investment</CardTitle>
            <CardDescription>
              Total Budget: $15.1M allocated for sustainability
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RePieChart>
                <Pie
                  data={infrastructureInvestment}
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
                  {infrastructureInvestment.map((entry, index) => (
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
              {infrastructureInvestment.map((item, index) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.amount}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid - Left and Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Policy Implementation Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Policy Implementation Progress</CardTitle>
            <CardDescription>
              Track progress of key sustainability policies over time (%)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={policyTimeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="greenEnergy" name="Green Energy" fill="#10b981" />
                <Bar dataKey="transport" name="Public Transport" fill="#3b82f6" />
                <Bar dataKey="waste" name="Waste Management" fill="#f59e0b" />
                <Bar dataKey="water" name="Water Conservation" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* District Performance Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>District Performance Comparison</CardTitle>
            <CardDescription>
              Policy compliance and engagement by district
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="district" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="compliance" name="Compliance %" fill="#8884d8" />
                <Bar dataKey="engagement" name="Engagement %" fill="#82ca9d" />
                <Bar dataKey="greenSpace" name="Green Space %" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

