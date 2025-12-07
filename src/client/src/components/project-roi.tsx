import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Building2, DollarSign, TrendingUp, Leaf } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Bar, ScatterChart, Scatter, ZAxis, Cell, ReferenceLine } from 'recharts';

// Sample data for ROI Performance chart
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

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: any) => {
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

// Sample data for Carbon Reduction & ROI by Initiative chart
const initiativeData = [
  { name: 'Solar A', carbonReduction: 1150, roi: 85 },
  { name: 'Solar B', carbonReduction: 1800, roi: 75 },
  { name: 'EV Fleet', carbonReduction: 600, roi: 120 },
  { name: 'Building Retrofit', carbonReduction: 850, roi: 65 },
  { name: 'LED Upgrade', carbonReduction: 350, roi: 150 },
  { name: 'Wind Power', carbonReduction: 2500, roi: 70 },
  { name: 'Heat Pump', carbonReduction: 450, roi: 90 },
];

// Custom tooltip component for the initiative chart
const InitiativeTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={`item-${index}`} style={{ color: entry.color }}>
            {entry.name}: {entry.dataKey === 'roi' ? `${entry.value}%` : `${entry.value} tCO₂e`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Sample data for ROI vs Annual Savings scatter chart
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
        <p className="text-sm text-green-600 font-medium">
          Annual Savings: ${(data.savings / 1000).toFixed(0)}k
        </p>
      </div>
    );
  }
  return null;
};

// Sample data for Quarterly Cost vs. Returns Analysis chart
// ROI percentages correspond to ROI Performance chart quarterly averages
const quarterlyData = [
  { 
    quarter: 'Q1 2024', 
    investmentCosts: 280, 
    energySavings: 100, 
    carbonCreditValue: 85, 
    netROI: -95,
    roiPercentage: 28.7  // Q1 average: (20 + 28 + 38) / 3
  },
  { 
    quarter: 'Q2 2024', 
    investmentCosts: 150, 
    energySavings: 250, 
    carbonCreditValue: 150, 
    netROI: -50,
    roiPercentage: 69.3  // Q2 average: (55 + 68 + 85) / 3
  },
  { 
    quarter: 'Q3 2024', 
    investmentCosts: 700, 
    energySavings: 500, 
    carbonCreditValue: 250, 
    netROI: 100,
    roiPercentage: 102.7  // Q3 average: (97 + 103 + 108) / 3
  },
  { 
    quarter: 'Q4 2024', 
    investmentCosts: 1100, 
    energySavings: 950, 
    carbonCreditValue: 450, 
    netROI: 400,
    roiPercentage: 122.7  // Q4 average: (115 + 123 + 130) / 3
  }
];

// Custom tooltip component for quarterly chart
const QuarterlyTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const totalReturns = data.energySavings + data.carbonCreditValue;
    const netROI = data.netROI;
    const roiPercentage = data.roiPercentage;
    
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900 mb-2">{label}</p>
        <p className="text-red-600 text-sm">
          <span className="font-medium">Investment:</span> ${data.investmentCosts}K
        </p>
        <p className="text-blue-600 text-sm">
          <span className="font-medium">Energy Savings:</span> ${data.energySavings}K
        </p>
        <p className="text-green-600 text-sm">
          <span className="font-medium">Carbon Credits:</span> ${data.carbonCreditValue}K
        </p>
        <p className="text-purple-600 text-sm">
          <span className="font-medium">Total Returns:</span> ${totalReturns}K
        </p>
        <p className={`text-sm font-medium ${netROI >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
          <span className="font-medium">Net ROI:</span> ${netROI >= 0 ? '+' : ''}${netROI}K
        </p>
        <p className={`text-sm font-medium ${parseFloat(roiPercentage) >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
          <span className="font-medium">Net ROI (%):</span> {roiPercentage >= 0 ? '+' : ''}{roiPercentage}%
        </p>
      </div>
    );
  }
  return null;
};

export default function ProjectROI() {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-medium">Project ROI Analysis</h2>
          <p className="text-sm text-muted-foreground">
            Track financial returns from institutional sustainability projects
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
            <div className="bg-blue-500 p-2 rounded-full text-white">
              <DollarSign className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1.075M</div>
            <p className="text-xs text-muted-foreground mt-1">
              +$280K this quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Project ROI</CardTitle>
            <div className="bg-green-500 p-2 rounded-full text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+59.3%</div>
            <p className="text-xs text-muted-foreground mt-1">
              +12.5% vs last quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Reduced</CardTitle>
            <div className="bg-emerald-500 p-2 rounded-full text-white">
              <Leaf className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,040t</div>
            <p className="text-xs text-muted-foreground mt-1">
              +180t this quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <div className="bg-purple-500 p-2 rounded-full text-white">
              <Building2 className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground mt-1">
              2 completed this quarter
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Row 2: Left & Right Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <Tooltip content={<CustomTooltip />} />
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
                  strokeDasharray="5 5"
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  name="Projected ROI"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Carbon Reduction & ROI by Initiative</CardTitle>
            <CardDescription>Overview of carbon emission reduction and return on investment for various projects</CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={initiativeData}
                margin={{
                  top: 20, right: 0, left: 0, bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} stroke="#666" fontSize={12} />
                <YAxis yAxisId="left" orientation="left" stroke="#666" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#666" fontSize={12} />
                <Tooltip content={<InitiativeTooltip />} />
                <Bar yAxisId="left" dataKey="carbonReduction" fill="#14b8a6" name="Carbon Reduction (tCO₂e)" />
                <Line yAxisId="right" type="monotone" dataKey="roi" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }} name="ROI (%)" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Left & Right Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  top: -5, right: 20, bottom: 10, left: -20,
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
            
            {/* Investment Value Zones Legend */}
            <div className="mt-1 p-2">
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
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quarterly Cost vs. Returns Analysis</CardTitle>
            <CardDescription>Investment costs compared to energy savings and carbon credit value</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={quarterlyData}
                margin={{
                  top: 20, right: -10, left: -10, bottom: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="quarter" 
                  stroke="#666"
                  fontSize={12}
                />
                <YAxis 
                  yAxisId="left"
                  orientation="left"
                  stroke="#666"
                  fontSize={12}
                  domain={[0, 1200]}
                  tickFormatter={(value) => `${value}`}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="#666"
                  fontSize={12}
                  domain={[0, 140]}
                />
                <Tooltip content={<QuarterlyTooltip />} />
                <Legend />
                <Bar yAxisId="left" dataKey="investmentCosts" fill="#ef4444" name="Investment Costs" />
                <Bar yAxisId="left" dataKey="energySavings" fill="#3b82f6" name="Energy Savings" />
                <Bar yAxisId="left" dataKey="carbonCreditValue" fill="#10b981" name="Carbon Credit Value" />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="roiPercentage" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                  name="Net ROI (%)"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Row 4: Full Width Table */}
      <Card>
        <CardHeader>
          <CardTitle>ESG Initiative Performance Details</CardTitle>
          <CardDescription>Comprehensive breakdown of all sustainability initiatives</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Initiative</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Investment</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Annual Savings</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">CO₂e Reduction</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">ROI</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Payback</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {/* Waste Reduction Program */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">Waste Reduction Program</div>
                      <div className="text-sm text-gray-500">Waste Management</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$45K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$28K</td>
                  <td className="py-4 px-4 text-gray-700">65t</td>
                  <td className="py-4 px-4 font-medium text-green-600">+62.2%</td>
                  <td className="py-4 px-4 text-gray-700">1.6 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                      completed
                    </Badge>
                  </td>
                </tr>

                {/* LED Lighting Upgrade */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">LED Lighting Upgrade</div>
                      <div className="text-sm text-gray-500">Energy Efficiency</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$85K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$45K</td>
                  <td className="py-4 px-4 text-gray-700">120t</td>
                  <td className="py-4 px-4 font-medium text-green-600">+52.9%</td>
                  <td className="py-4 px-4 text-gray-700">1.9 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                      completed
                    </Badge>
                  </td>
                </tr>

                {/* Smart HVAC System */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">Smart HVAC System</div>
                      <div className="text-sm text-gray-500">Energy Efficiency</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$150K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$68K</td>
                  <td className="py-4 px-4 text-gray-700">180t</td>
                  <td className="py-4 px-4 font-medium text-blue-600">+45.3%</td>
                  <td className="py-4 px-4 text-gray-700">2.2 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800 border-gray-200">
                      active
                    </Badge>
                  </td>
                </tr>

                {/* Water Conservation System */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">Water Conservation System</div>
                      <div className="text-sm text-gray-500">Resource Efficiency</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$95K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$38K</td>
                  <td className="py-4 px-4 text-gray-700">45t</td>
                  <td className="py-4 px-4 font-medium text-blue-600">+40%</td>
                  <td className="py-4 px-4 text-gray-700">2.5 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800 border-gray-200">
                      active
                    </Badge>
                  </td>
                </tr>

                {/* Electric Vehicle Fleet */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">Electric Vehicle Fleet</div>
                      <div className="text-sm text-gray-500">Transportation</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$420K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$125K</td>
                  <td className="py-4 px-4 text-gray-700">280t</td>
                  <td className="py-4 px-4 font-medium text-orange-600">+29.8%</td>
                  <td className="py-4 px-4 text-gray-700">3.4 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800 border-gray-200">
                      active
                    </Badge>
                  </td>
                </tr>

                {/* Solar Panel Installation */}
                <tr className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-gray-900">Solar Panel Installation</div>
                      <div className="text-sm text-gray-500">Renewable Energy</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-gray-900">$280K</td>
                  <td className="py-4 px-4 font-medium text-green-600">+$92K</td>
                  <td className="py-4 px-4 text-gray-700">350t</td>
                  <td className="py-4 px-4 font-medium text-blue-600">+32.9%</td>
                  <td className="py-4 px-4 text-gray-700">3 yrs</td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="bg-gray-100 text-gray-800 border-gray-200">
                      active
                    </Badge>
                  </td>
                </tr>

                {/* Total Row */}
                <tr className="bg-gray-50 font-semibold">
                  <td className="py-4 px-4 font-bold text-gray-900">Total</td>
                  <td className="py-4 px-4 font-bold text-gray-900">$1075K</td>
                  <td className="py-4 px-4 font-bold text-green-600">+$396K</td>
                  <td className="py-4 px-4 font-bold text-gray-900">1040t</td>
                  <td className="py-4 px-4 font-bold text-green-600">+59.3%</td>
                  <td className="py-4 px-4 font-bold text-gray-700">2.4 yrs avg</td>
                  <td className="py-4 px-4"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

