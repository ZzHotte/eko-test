import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  TrendingUp,
  DollarSign,
  Leaf,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, Legend, LineChart, Line, ScatterChart, Scatter, ZAxis } from 'recharts';
import { useState } from 'react';

// Mock data for ROI analysis
const roiMetrics = [
  {
    label: "Total Environmental ROI",
    value: "324%",
    trend: "up",
    trendValue: "+18%",
    icon: <TrendingUp className="h-4 w-4" />,
    color: "bg-green-500",
    description: "Return on sustainability investments",
  },
  {
    label: "Cost Savings",
    value: "$1.2M",
    trend: "up",
    trendValue: "+24%",
    icon: <DollarSign className="h-4 w-4" />,
    color: "bg-blue-500",
    description: "Annual operational savings",
  },
  {
    label: "Carbon Credits Value",
    value: "$340K",
    trend: "up",
    trendValue: "+12%",
    icon: <Leaf className="h-4 w-4" />,
    color: "bg-emerald-500",
    description: "Market value of carbon offsets",
  },
  {
    label: "Employee Productivity",
    value: "+15%",
    trend: "up",
    trendValue: "+3%",
    icon: <Users className="h-4 w-4" />,
    color: "bg-purple-500",
    description: "Engagement-driven productivity gains",
  },
];

// Chart 1: Eco-coin Incentive Value Trend (Waterfall Chart)
const baseline = 0.32;
const deltas = [0.05, 0.07, 0.02, -0.03, -0.05, 0.10, 0.03, -0.02, 0.04, 0.01, 0.03, 0.01];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Calculate cumulative values for waterfall chart
let cumulative = baseline;
const waterfallData = [
  { 
    name: 'Start', 
    value: baseline, 
    base: 0,
    cumulative: baseline,
    delta: baseline,
    isStart: true 
  }
];

deltas.forEach((change, i) => {
  const base = change >= 0 ? cumulative : cumulative + change;
  cumulative += change;
  waterfallData.push({
    name: months[i],
    value: Math.abs(change),
    base: base,
    cumulative: cumulative,
    delta: change,
    isPositive: change >= 0,
    isStart: false,
    isEnd: false
  } as any);
});

waterfallData.push({
  name: 'End',
  value: cumulative,
  base: 0,
  cumulative: cumulative,
  delta: cumulative,
  isStart: false,
  isEnd: true
} as any);

// Custom tooltip component for waterfall chart
const WaterfallTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        {item.isStart ? (
          <p className="font-medium text-gray-900">Baseline: {item.value.toFixed(2)} tCO₂e</p>
        ) : item.isEnd ? (
          <p className="font-medium text-gray-900">Final: {item.value.toFixed(2)} tCO₂e</p>
        ) : (
          <p className="font-medium text-gray-900">{label}: {item.delta > 0 ? '+' : ''}{item.delta.toFixed(2)} tCO₂e</p>
        )}
      </div>
    );
  }
  return null;
};

// Color function for waterfall chart
const getColor = (index: number) => {
  const item = waterfallData[index] as any;

  if (item.isStart || item.isEnd || item.delta > 0) {
    return '#14b8a6'; 
  } else {
    return '#f97316';
  }
};

// Chart 2: ROI Performance data
const roiPerformanceData = [
  { month: 'Jan', actual: 20, projected: 23 },
  { month: 'Feb', actual: 28, projected: 35 },
  { month: 'Mar', actual: 38, projected: 50 },
  { month: 'Apr', actual: 55, projected: 65 },
  { month: 'May', actual: 68, projected: 80 },
  { month: 'Jun', actual: 85, projected: 92 },
  { month: 'Jul', actual: 97, projected: 98 },
  { month: 'Aug', actual: 103, projected: 100 },
  { month: 'Sep', actual: 108, projected: 100 },
  { month: 'Oct', actual: 115, projected: 100 },
  { month: 'Nov', actual: 123, projected: 100 },
  { month: 'Dec', actual: 130, projected: 100 }
];

// Custom tooltip component for ROI Performance
const ROITooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900">{`Month: ${label}`}</p>
        <p className="text-green-600">
          <span className="font-medium">Actual ROI:</span> {payload[0].value}%
        </p>
        <p className="text-blue-600">
          <span className="font-medium">Projected ROI:</span> {payload[1].value}%
        </p>
      </div>
    );
  }
  return null;
};

// Chart 3: Challenge Design Simulator Component
const ChallengeSimulator = () => {
  const [simulatedReward, setSimulatedReward] = useState(126);
  const [simulatedParticipants, setSimulatedParticipants] = useState(1000);

  // Calculate simulated ROI
  const calculateSimulatedROI = () => {
    const estimatedCO2 = simulatedParticipants * 1.3;
    const totalReward = simulatedParticipants * simulatedReward;
    return (totalReward / estimatedCO2).toFixed(1);
  };

  const getROIColor = (roi: number) => {
    if (roi < 60) return '#10b981';
    if (roi < 85) return '#3b82f6';
    if (roi < 110) return '#f59e0b';
    return '#ef4444';
  };

  const roi = Number(calculateSimulatedROI());

  return (
    <div className="w-full h-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
        {/* Parameter Controls */}
        <div className="flex flex-col h-full">
          <div className="space-y-6">
            {/* Reward Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">
                  Reward per Participant
                </label>
                <span className="text-2xl font-bold text-primary">{simulatedReward}</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="150" 
                value={simulatedReward}
                onChange={(e) => setSimulatedReward(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>20</span>
                <span>150</span>
              </div>
            </div>

            {/* Participants Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">
                  Expected Participants
                </label>
                <span className="text-2xl font-bold text-primary">{simulatedParticipants.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="5000" 
                step="100"
                value={simulatedParticipants}
                onChange={(e) => setSimulatedParticipants(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>100</span>
                <span>5,000</span>
              </div>
            </div>
          </div>

          {/* Smart Recommendations - Center aligned with ROI */}
          <div className="flex items-center justify-center h-full">
            {roi < 60 ? (
              <div className="flex items-center text-sm text-green-600 mt-5">
                <CheckCircle className="h-4 w-4 mr-2" />
                Excellent Configuration - ROI below 60 indicates high efficiency
              </div>
            ) : roi < 85 ? (
              <div className="flex items-center text-sm text-blue-600 mt-5">
                <TrendingUp className="h-4 w-4 mr-2" />
                Good Configuration - ROI in reasonable range
              </div>
            ) : roi < 110 ? (
              <div className="flex items-center text-sm text-orange-600 mt-5">
                <AlertCircle className="h-4 w-4 mr-2" />
                Needs Optimization - Suggest reducing rewards or increasing participation
              </div>
            ) : (
              <div className="flex items-center text-sm text-red-600 mt-5">
                <AlertCircle className="h-4 w-4 mr-2" />
                Cost Too High - Not recommended, please adjust parameters
              </div>
            )}
          </div>
        </div>

        {/* Prediction Results */}
        <div className="space-y-4">
          {/* Total Rewards Card */}
          <div className="flex flex-col items-center justify-center p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="text-2xl font-bold mb-1 text-primary">
              {(simulatedReward * simulatedParticipants / 1000).toFixed(1)}K
            </div>
            <div className="text-sm text-muted-foreground">
              Total Rewards
            </div>
          </div>
          
          {/* CO₂ Reduction Card */}
          <div className="flex flex-col items-center justify-center p-4 bg-green-500/5 rounded-lg border border-green-500/20">
            <div className="text-2xl font-bold mb-1 text-green-600">
              {(simulatedParticipants * 1.3).toFixed(1)}
            </div>
            <div className="text-sm text-muted-foreground">
              Estimated CO₂ Reduction (tCO₂e)
            </div>
          </div>
          
          {/* ROI Card */}
          <div className="flex flex-col items-center justify-center p-4 bg-muted/50 rounded-lg border border-border">
            <div 
              className="text-3xl font-bold mb-1"
              style={{ color: getROIColor(roi) }}
            >
              {calculateSimulatedROI()}
            </div>
            <div className="text-sm text-muted-foreground">
              Predicted ROI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Chart 4: ROI vs Carbon Reduction Analysis data (copied exactly from project-roi.tsx)
const scatterData = [
  { name: 'LED Upgrade', savings: 45000, roi: 150, carbon: 400, zone: 'top-left' },
  { name: 'EV Fleet', savings: 85000, roi: 120, carbon: 600, zone: 'top-right' },
  { name: 'Smart Grid', savings: 95000, roi: 90, carbon: 550, zone: 'top-right' },
  { name: 'Heat Pump', savings: 160000, roi: 85, carbon: 1200, zone: 'top-right' },
  { name: 'Solar B', savings: 210000, roi: 75, carbon: 1800, zone: 'top-right' },
  { name: 'Wind Power', savings: 280000, roi: 70, carbon: 2500, zone: 'top-right' },
  { name: 'Building Retrofit', savings: 120000, roi: 65, carbon: 900, zone: 'bottom-right' },
  { name: 'Solar A', savings: 230000, roi: 135, carbon: 2300, zone: 'top-right' },
];

// Calculate quadrant boundaries
const avgCarbon = scatterData.reduce((sum, d) => sum + d.carbon, 0) / scatterData.length;
const avgROI = scatterData.reduce((sum, d) => sum + d.roi, 0) / scatterData.length;

const getZoneColor = (carbon: number, roi: number) => {
  if (roi >= avgROI && carbon >= avgCarbon) return '#10b981'; // Top-right: High carbon + High ROI
  if (roi >= avgROI && carbon < avgCarbon) return '#3b82f6';  // Top-left: Low carbon + High ROI
  if (roi < avgROI && carbon >= avgCarbon) return '#f59e0b';  // Bottom-right: High carbon + Low ROI
  return '#ef4444'; // Bottom-left: Low carbon + Low ROI
};

// Custom tooltip component for scatter chart
const ScatterTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900 mb-2">{data.name}</p>
        <p className="text-sm text-gray-600 mb-1">
          Carbon Reduction: {data.carbon} tCO₂e
        </p>
        <p className="text-sm text-gray-600 mb-1">
          ROI: {data.roi}%
        </p>
        <p className="text-sm text-gray-600">
          Annual Savings: ${data.savings.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export function BusDashboardOverview() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {roiMetrics.map((metric) => (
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
                  <ArrowUpRight className="h-4 w-4 text-green-600" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 text-red-600" />
                )}
                <span
                  className={`text-sm font-medium ${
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

      {/* Chart 1: Eco-coin Incentive Value Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Eco-coin Incentive Value Trend</CardTitle>
            <CardDescription>Monthly changes in Eco-coin value per tonne of CO₂ equivalent</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={waterfallData} 
                margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
                stackOffset="sign"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12, fill: '#555' }}
                  axisLine={{ stroke: '#999' }}
                />
                <YAxis 
                  domain={[0, 0.65]}
                  tick={{ fontSize: 12, fill: '#555' }}
                  axisLine={{ stroke: '#999' }}
                />
                <Tooltip content={<WaterfallTooltip />} />
                
                <ReferenceLine 
                  y={baseline} 
                  stroke="#F39C12" 
                  strokeDasharray="5 5" 
                  strokeWidth={2}
                />
                <ReferenceLine 
                  y={cumulative} 
                  stroke="#3498DB" 
                  strokeDasharray="5 5" 
                  strokeWidth={2}
                />
                
                <Bar dataKey="base" stackId="stack" fill="transparent" />
                <Bar dataKey="value" stackId="stack">
                  {waterfallData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getColor(index)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: ROI Performance */}
        <Card>
          <CardHeader>
            <CardTitle>ROI Performance</CardTitle>
            <CardDescription>Comparison of actual returns against initial projections</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={roiPerformanceData} margin={{ top: 5, right: 20, left: -15, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="month" 
                  stroke="#666"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#666"
                  fontSize={12}
                />
                <Tooltip content={<ROITooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#22c55e" 
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  name="Actual ROI"
                  connectNulls={false}
                  activeDot={{ r: 6, stroke: '#22c55e', strokeWidth: 2 }}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  isAnimationActive={true}
                />
                <Line 
                  type="monotone" 
                  dataKey="projected" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  name="Projected ROI"
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Chart 3 & 4 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 3: Challenge Design Prediction Simulator */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Challenge Design Prediction Simulator</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Adjust parameters to predict ROI and carbon reduction for new challenges
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 h-[280px]">
            <ChallengeSimulator />
          </CardContent>
        </Card>

        {/* Chart 4: ROI vs Carbon Reduction Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>ROI vs Carbon Reduction Analysis</CardTitle>
            <CardDescription>Bubble size represents carbon reduction, colors indicate investment value zones</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart
                data={scatterData}
                margin={{
                  top: 5, right: 20, bottom: -5, left: -20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                
                {/* Quadrant reference lines */}
                <ReferenceLine 
                  x={avgCarbon} 
                  stroke="#9ca3af" 
                  strokeDasharray="5 5"
                  strokeWidth={1.5}
                />
                <ReferenceLine 
                  y={avgROI} 
                  stroke="#9ca3af" 
                  strokeDasharray="5 5"
                  strokeWidth={1.5}
                />
                
                <XAxis 
                  type="number" 
                  dataKey="carbon" 
                  name="Carbon Reduction"
                  tickFormatter={(value) => `${value}t`}
                  stroke="#666"
                  fontSize={12}
                  domain={[0, 'dataMax + 100']}
                />
                <YAxis 
                  type="number" 
                  dataKey="roi" 
                  name="ROI"
                  stroke="#666"
                  fontSize={12}
                  domain={[50, 'dataMax + 10']}
                  tickFormatter={(value) => `${value}%`}
                />
                <ZAxis type="number" dataKey="carbon" range={[200, 2500]} name="Carbon Reduction" />
                <Tooltip content={<ScatterTooltip />} cursor={{ strokeDasharray: '3 3' }} />
                
                <Scatter name="Projects" data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={getZoneColor(entry.carbon, entry.roi)}
                      fillOpacity={0.7}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
          {/* Investment Value Zones Legend - moved outside CardContent */}
          <div className="px-6 pb-4">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                <span className="text-gray-600">
                  <strong>Optimal</strong> - High Reduction, High ROI
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
                <span className="text-gray-600">
                  <strong>Efficient</strong> - Low Reduction, High ROI
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-1"></div>
                <span className="text-gray-600">
                  <strong>Scale</strong> - High Reduction, Low ROI
                </span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
                <span className="text-gray-600">
                  <strong>Watch</strong> - Low Reduction, Low ROI
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
