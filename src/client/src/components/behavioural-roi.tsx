import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Award, TrendingUp, Activity, CheckCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, Legend } from 'recharts';
import { useState } from 'react';

// Waterfall chart data calculation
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
          <p className="font-medium text-gray-900">{`${item.delta.toFixed(2)} - Starting Value`}</p>
        ) : item.isEnd ? (
          <p className="font-medium text-gray-900">{`${item.delta.toFixed(2)} - Final Value`}</p>
        ) : (
          <p className="font-medium text-gray-900">{`${item.delta >= 0 ? '+' : ''}${item.delta.toFixed(2)} - Change`}</p>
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

// Timeline Chart Component
const TimelineChart = () => {
  const [hoveredActivity, setHoveredActivity] = useState<number | null>(null);
  
  const activities = [
    { name: "Cycling Challenge", start: "2025-01-01", end: "2025-04-10", color: "#0088FE" },
    { name: "Energy Saving Campaign", start: "2025-01-15", end: "2025-10-30", color: "#00C49F" },
    { name: "Waste Reduction Drive", start: "2025-05-15", end: "2025-07-15", color: "#FFBB28" },
    { name: "Reusable Cup Challenge", start: "2025-06-01", end: "2025-10-01", color: "#FF8042" },
    { name: "Composting Program", start: "2025-08-01", end: "2025-12-31", color: "#a480cf" },
  ];

  const yearStart = new Date("2025-01-01");
  const yearEnd = new Date("2025-12-31");
  const totalDays = (yearEnd.getTime() - yearStart.getTime()) / (1000 * 60 * 60 * 24);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthPositions = months.map((_, i) => (i / 12) * 100);

  const calculatePosition = (date: string) => {
    const d = new Date(date);
    const days = (d.getTime() - yearStart.getTime()) / (1000 * 60 * 60 * 24);
    return (days / totalDays) * 100;
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '100%',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ position: 'relative', paddingTop: '2px', paddingLeft: '0px' }}>
        {/* Activity bars */}
        <div style={{ marginBottom: '8px' }}>
          {activities.map((activity, index) => {
            const startPos = calculatePosition(activity.start);
            const endPos = calculatePosition(activity.end);
            const width = endPos - startPos;
            
            return (
              <div 
                key={index} 
                style={{ 
                  marginBottom: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative'
                }}
              >
                <div style={{ 
                  width: '110px', 
                  textAlign: 'right',
                  paddingRight: '6px',
                  fontSize: '10px',
                  fontWeight: '500',
                  color: '#34495e',
                  flexShrink: 0,
                  lineHeight: '1.2',
                  wordWrap: 'break-word',
                  overflowWrap: 'break-word'
                }}>
                  {activity.name.split(' ').map((word, wordIndex, array) => (
                    <span key={wordIndex}>
                      {word}
                      {wordIndex < array.length - 1 && wordIndex % 2 === 1 && <br />}
                    </span>
                  ))}
                </div>
                
                <div style={{ 
                  flex: 1,
                  position: 'relative',
                  height: '20px',
                  backgroundColor: '#f0f0f0',
                  borderRadius: '2px'
                }}>
                  {/* Grid lines */}
                  {monthPositions.map((pos, i) => (
                    <div 
                      key={i}
                      style={{
                        position: 'absolute',
                        left: `${pos}%`,
                        top: 0,
                        bottom: 0,
                        width: '1px',
                        backgroundColor: '#e0e0e0'
                      }}
                    />
                  ))}
                  
                  {/* Activity bar */}
                  <div
                    style={{
                      position: 'absolute',
                      left: `${startPos}%`,
                      width: `${width}%`,
                      height: '100%',
                      backgroundColor: activity.color,
                      borderRadius: '2px',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                      transition: 'all 0.1s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={() => setHoveredActivity(index)}
                    onMouseLeave={() => setHoveredActivity(null)}
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        {/* X-axis with month labels */}
        <div style={{ 
          display: 'flex',
          position: 'relative',
          marginLeft: '116px',
          borderTop: '2px solid #666',
          paddingTop: '4px',
          marginTop: '2px'
        }}>
          {months.map((month, index) => (
            <div 
              key={index}
              style={{
                position: 'absolute',
                left: `${monthPositions[index]}%`,
                transform: 'translateX(-50%)',
                fontSize: '10px',
                fontWeight: '500',
                color: '#666',
                whiteSpace: 'nowrap'
              }}
            >
              {month}
              <div style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '1px',
                height: '4px',
                backgroundColor: '#666'
              }} />
            </div>
          ))}
        </div>
        
        {/* Quick Tooltip */}
        {hoveredActivity !== null && (
          <div style={{
            position: 'absolute',
            bottom: '-40px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'white',
            color: '#333',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: '12px',
            whiteSpace: 'nowrap',
            zIndex: 1000,
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
          }}>
            <div style={{ 
              fontWeight: '500', 
              color: '#374151',
              marginBottom: '2px'
            }}>
              {activities[hoveredActivity].name}
            </div>
            <div style={{ 
              color: activities[hoveredActivity].color,
              fontSize: '11px',
              fontWeight: '500'
            }}>
              Duration: {activities[hoveredActivity].start} to {activities[hoveredActivity].end}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Challenge Design Simulator Component for Chart 4
const ChallengeSimulator = () => {
  const [simulatedReward, setSimulatedReward] = useState(50);
  const [simulatedParticipants, setSimulatedParticipants] = useState(1000);

  // Calculate simulated ROI
  const calculateSimulatedROI = () => {
    const estimatedCO2 = simulatedParticipants * 1.3; // Increased from 0.025 to 0.15 tCO2e per participant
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

// Stacked Bar Chart Component for Chart 3
const StackedBarChart = () => {
  // 根据活动时间生成数据
  // Cycling Challenge: Jan-Apr (前4个月)
  // Energy Saving: Jan-Oct (1-10月)
  // Waste Reduction: May-Jul (5-7月)
  // Reusable Cup: Jun-Oct (6-10月)
  // Composting: Aug-Dec (8-12月)
  
  const monthlyData = [
    { month: 'Jan', 'Cycling Challenge': 20, 'Energy Saving Campaign': 15, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 0 },
    { month: 'Feb', 'Cycling Challenge': 42, 'Energy Saving Campaign': 24, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 0 },
    { month: 'Mar', 'Cycling Challenge': 38, 'Energy Saving Campaign': 20, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 0 },
    { month: 'Apr', 'Cycling Challenge': 6, 'Energy Saving Campaign': 17, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 0 },
    { month: 'May', 'Cycling Challenge': 0, 'Energy Saving Campaign': 22, 'Waste Reduction Drive': 16, 'Reusable Cup Challenge': 0, 'Composting Program': 0 },
    { month: 'Jun', 'Cycling Challenge': 0, 'Energy Saving Campaign': 35, 'Waste Reduction Drive': 14, 'Reusable Cup Challenge': 28, 'Composting Program': 0 },
    { month: 'Jul', 'Cycling Challenge': 0, 'Energy Saving Campaign': 32, 'Waste Reduction Drive': 20, 'Reusable Cup Challenge': 15, 'Composting Program': 0 },
    { month: 'Aug', 'Cycling Challenge': 0, 'Energy Saving Campaign': 8, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 18, 'Composting Program': 8 },
    { month: 'Sep', 'Cycling Challenge': 0, 'Energy Saving Campaign': 24, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 22, 'Composting Program': 12 },
    { month: 'Oct', 'Cycling Challenge': 0, 'Energy Saving Campaign': 22, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 20, 'Composting Program': 15 },
    { month: 'Nov', 'Cycling Challenge': 0, 'Energy Saving Campaign': 20, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 18 },
    { month: 'Dec', 'Cycling Challenge': 0, 'Energy Saving Campaign': 25, 'Waste Reduction Drive': 0, 'Reusable Cup Challenge': 0, 'Composting Program': 22 }
  ];

  const behaviors = [
    { key: 'Cycling Challenge', color: '#0088FE', name: 'Cycling Challenge' },
    { key: 'Energy Saving Campaign', color: '#00C49F', name: 'Energy Saving Campaign' },
    { key: 'Waste Reduction Drive', color: '#FFBB28', name: 'Waste Reduction Drive' },
    { key: 'Reusable Cup Challenge', color: '#FF8042', name: 'Reusable Cup Challenge' },
    { key: 'Composting Program', color: '#a480cf', name: 'Composting Program' }
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, item: any) => sum + item.value, 0);
      return (
        <div style={{
          backgroundColor: 'white',
          border: '1px solid #e5e7eb',
          borderRadius: '6px',
          padding: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontWeight: '600', marginBottom: '8px', color: '#374151' }}>{label}</p>
          {payload.map((entry: any, index: number) => (
            entry.value > 0 && (
              <p key={index} style={{ margin: '4px 0', fontSize: '13px', color: entry.color }}>
                <span style={{ fontWeight: '500' }}>{entry.name}:</span> {entry.value} tCO₂e
              </p>
            )
          ))}
          <p style={{ 
            marginTop: '8px', 
            paddingTop: '8px', 
            borderTop: '1px solid #e5e7eb',
            fontWeight: '600',
            color: '#374151'
          }}>
            Total: {total} tCO₂e
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ 
      width: '100%', 
      height: '100%',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={monthlyData}
          margin={{ top: -10, right: 30, left: -10, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#666' }}
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#666' }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.05)' }} />
          <Legend />
          
          {behaviors.map((behavior) => (
            <Bar 
              key={behavior.key}
              dataKey={behavior.key} 
              stackId="a" 
              fill={behavior.color}
              name={behavior.name}
              radius={[0, 0, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function BehaviouralROI() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Behavioural ROI Analysis</h2>
          <p className="text-muted-foreground">
            Track returns from user-driven sustainable actions and challenges
          </p>
        </div>
      </div>

      {/* KPI Cards Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Participants</CardTitle>
            <div className="bg-blue-500 p-2 rounded-full text-white">
              <Users className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,247</div>
            <p className="text-xs text-muted-foreground mt-1">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Behavioural ROI</CardTitle>
            <div className="bg-green-500 p-2 rounded-full text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78.5%</div>
            <p className="text-xs text-muted-foreground mt-1">
              +8% from last quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Eco-Coins Earned</CardTitle>
            <div className="bg-yellow-500 p-2 rounded-full text-white">
              <Award className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156.8K</div>
            <p className="text-xs text-muted-foreground mt-1">
              +23% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Actions</CardTitle>
            <div className="bg-purple-500 p-2 rounded-full text-white">
              <Activity className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42,891</div>
            <p className="text-xs text-muted-foreground mt-1">
              +15% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Left & Right Charts */}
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

        <Card>
          <CardHeader>
            <CardTitle>Eko Challenge Timeline</CardTitle>
            <CardDescription>Track the duration and overlap of different sustainability challenges</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px] p-2">
            <TimelineChart />
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Left & Right Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly CO₂ Reduction by Behaviour Type</CardTitle>
            <CardDescription>Stacked view of monthly CO₂ reduction across different behavioral activities</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-4">
            <StackedBarChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Challenge Design Prediction Simulator</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Adjust parameters to predict ROI and carbon reduction for new challenges
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4 h-[350px]">
            <ChallengeSimulator />
          </CardContent>
        </Card>
      </div>

    </div>
  );
}

