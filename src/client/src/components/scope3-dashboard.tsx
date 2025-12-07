import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Activity, TreePine, Building2, TrendingUp, Plus, Filter } from "lucide-react";
import { Scope3EntryForm } from "./scope3-entry/scope3-entry-form";
import { Scope3EntriesTable } from "./scope3-entry/scope3-entries-table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Scope3DashboardProps {
  userId: number;
}

// Data type definitions
interface DashboardDataPoint {
  date: string;
  count: string;
  co2Saved: string;
}

interface ActionDistributionItem {
  category: string;
  count: string;
  co2Saved: string;
}

interface DepartmentEngagementItem {
  department: string;
  co2Saved: string;
}

const SDG_COLORS = {
  3: "#4C9F38",
  6: "#26BDE2", 
  7: "#FCC30B",
  8: "#A21942",
  9: "#FD6925",
  11: "#FD9D24",
  12: "#BF8B2E",
  13: "#3F7E44"
};

const CHART_COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#a480cf', '#3f8efc', '#82ca9d', '#ffc658'];

export function Scope3Dashboard({ userId }: Scope3DashboardProps) {
  const [entryFormOpen, setEntryFormOpen] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState("30");

  // Date utility functions
  const getDateRange = (days: number) => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - days);
    return { startDate, endDate };
  };

  // Data filtering function
  const filterDataByTimeRange = <T extends { date: string }>(
    data: T[] | undefined,
    days: number
  ): T[] => {
    if (!data) return [];
    
    const { startDate } = getDateRange(days);
    
    return data.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate;
    });
  };

  // Data transformation function
  const transformNumericData = <T extends Record<string, any>>(
    data: T[] | undefined,
    numericFields: (keyof T)[]
  ): T[] => {
    if (!data) return [];
    return data.map(item => {
      const transformed = { ...item };
      numericFields.forEach(field => {
        (transformed as any)[field] = Number(transformed[field]) || 0;
      });
      return transformed;
    });
  };

  // Fetch dashboard data (keeping original API calls)
  const { data: activeUsersData, isLoading: loadingUsers, error: usersError } = useQuery({
    queryKey: ['/api/scope3/dashboard/active-users'],
    queryFn: async () => {
      const response = await fetch('/api/scope3/dashboard/active-users');
      if (!response.ok) throw new Error('Failed to fetch active users data');
      return response.json();
    }
  });

  const { data: co2ReductionData, isLoading: loadingCO2, isFetching: fetchingCO2, error: co2Error } = useQuery({
    queryKey: ['/api/scope3/dashboard/co2-reduction'],
    queryFn: async () => {
      const response = await fetch('/api/scope3/dashboard/co2-reduction');
      if (!response.ok) throw new Error('Failed to fetch CO2 reduction data');
      return response.json();
    },
    refetchOnWindowFocus: false, // Prevent unnecessary refetches
  });

  const { data: actionDistributionData, isLoading: loadingActions, error: actionsError } = useQuery({
    queryKey: ['/api/scope3/dashboard/action-distribution'],
    queryFn: async () => {
      const response = await fetch('/api/scope3/dashboard/action-distribution');
      if (!response.ok) throw new Error('Failed to fetch action distribution data');
      return response.json();
    }
  });

  const { data: departmentEngagementData, isLoading: loadingDepartments, error: deptError } = useQuery({
    queryKey: ['/api/scope3/dashboard/department-engagement'],
    queryFn: async () => {
      const response = await fetch('/api/scope3/dashboard/department-engagement');
      if (!response.ok) throw new Error('Failed to fetch department engagement data');
      return response.json();
    }
  });

  // Fetch entries data for evidence metrics
  const { data: entriesData } = useQuery({
    queryKey: ['/api/scope3/entries', selectedTimeframe],
    queryFn: async () => {
      const params = new URLSearchParams({
        ...(selectedTimeframe && { 
          startDate: new Date(Date.now() - parseInt(selectedTimeframe) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        })
      });
      
      const response = await fetch(`/api/scope3/entries?${params}`);
      if (!response.ok) throw new Error('Failed to fetch entries');
      return response.json();
    }
  });

  // Filter data based on time range
  const filteredActiveUsersData = useMemo(() => {
    const days = parseInt(selectedTimeframe, 10);
    const filtered = filterDataByTimeRange(activeUsersData as DashboardDataPoint[], days);
    // Transform string values to numbers for proper chart display
    return transformNumericData(filtered, ['count'] as (keyof DashboardDataPoint)[]);
  }, [activeUsersData, selectedTimeframe]);

  const filteredCo2ReductionData = useMemo(() => {
    const days = parseInt(selectedTimeframe, 10);
    const filtered = filterDataByTimeRange(co2ReductionData as DashboardDataPoint[], days);
    // Transform string values to numbers for proper chart display
    return transformNumericData(filtered, ['co2Saved'] as (keyof DashboardDataPoint)[]);
  }, [co2ReductionData, selectedTimeframe]);

  // Transform data format
  const processedActionData = useMemo(() => 
    transformNumericData(actionDistributionData as ActionDistributionItem[], ['count', 'co2Saved'] as (keyof ActionDistributionItem)[]),
    [actionDistributionData]
  );

  const deptData = useMemo(() => 
    transformNumericData(departmentEngagementData as DepartmentEngagementItem[], ['co2Saved'] as (keyof DepartmentEngagementItem)[]),
    [departmentEngagementData]
  );

  // Calculate summary metrics (based on filtered data)
  const metrics = useMemo(() => {
    const totalActiveUsers = filteredActiveUsersData?.reduce((sum: number, item: DashboardDataPoint) => sum + (Number(item.count) || 0), 0) || 0;
    const totalCO2Saved = filteredCo2ReductionData?.reduce((sum: number, item: DashboardDataPoint) => sum + (Number(item.co2Saved) || 0), 0) || 0;
    const totalActions = actionDistributionData?.reduce((sum: number, item: ActionDistributionItem) => sum + (Number(item.count) || 0), 0) || 0;
    const totalDepartments = departmentEngagementData?.length || 0;
    
    // Calculate evidence metrics
    const totalEntries = entriesData?.length || 0;
    const entriesWithEvidence = entriesData?.filter((entry: any) => entry.evidenceId !== null).length || 0;
    const evidencePercentage = totalEntries > 0 ? Math.round((entriesWithEvidence / totalEntries) * 100) : 0;

    return [
      {
        title: "Active Users",
        value: totalActiveUsers,
        icon: Users,
        color: "bg-blue-500",
        description: `Users who submitted Scope 3 data (last ${selectedTimeframe} days)`
      },
      {
        title: "CO₂ Reduction",
        value: `${totalCO2Saved.toFixed(1)} kg`,
        icon: TreePine,
        color: "bg-green-500",
        description: `Total CO₂e reduced (last ${selectedTimeframe} days)`
      },
      {
        title: "Total Entries",
        value: totalActions,
        icon: Activity,
        color: "bg-orange-500", 
        description: "Total Scope 3 category entries"
      },
      {
        title: "Evidence Coverage",
        value: `${evidencePercentage}%`,
        icon: Building2,
        color: "bg-purple-500",
        description: `Entries with evidence (${entriesWithEvidence}/${totalEntries})`
      }
    ];
  }, [filteredActiveUsersData, filteredCo2ReductionData, actionDistributionData, departmentEngagementData, entriesData, selectedTimeframe]);

  // Error handling component
  const ErrorMessage = ({ error }: { error: Error }) => (
    <div className="h-64 flex items-center justify-center text-red-500">
      Error loading data: {error.message}
    </div>
  );

  // No data fallback component
  const NoDataMessage = ({ message }: { message: string }) => (
    <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
      <div className="text-4xl mb-2">📊</div>
      <div className="text-lg font-medium mb-1">No Data Available</div>
      <div className="text-sm text-center">{message}</div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Scope 3 Emissions Dashboard</h2>
          <p className="text-muted-foreground">
            Track and analyze Scope 3 emissions data aligned with UN SDGs
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 3 months</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setEntryFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Scope 3 Entry
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                <div className={`${metric.color} p-2 rounded-full text-white`}>
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active User Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Active User Trend</CardTitle>
            <CardDescription>Daily unique users submitting Scope 3 data</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingUsers ? (
              <div className="h-64 flex items-center justify-center">Loading...</div>
            ) : usersError ? (
              <ErrorMessage error={usersError} />
            ) : !filteredActiveUsersData || filteredActiveUsersData.length === 0 ? (
              <NoDataMessage message="No user activity data available for the selected time period. Try selecting a different time range or submit some Scope 3 entries." />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={filteredActiveUsersData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(label) => `Date: ${label}`}
                    formatter={(value) => [`${value} users`, 'Active Users']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#0088FE" 
                    strokeWidth={2}
                    name="Active Users"
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Carbon Reduction */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Daily CO₂ Reduction</CardTitle>
                <CardDescription>Total kg CO₂e reduced across all categories</CardDescription>
              </div>
              {fetchingCO2 && !loadingCO2 && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                  <span>Updating...</span>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {loadingCO2 ? (
              <div className="h-64 flex items-center justify-center">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                  <span className="text-sm text-muted-foreground">Loading chart data...</span>
                </div>
              </div>
            ) : co2Error ? (
              <ErrorMessage error={co2Error} />
            ) : !filteredCo2ReductionData || filteredCo2ReductionData.length === 0 ? (
              <NoDataMessage message="No CO₂ reduction data available for the selected time period. Try selecting a different time range or submit some Scope 3 entries." />
            ) : (
              <div className="relative">
                {fetchingCO2 && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-md">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                      <span>Refreshing data...</span>
                    </div>
                  </div>
                )}
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={filteredCo2ReductionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis 
                      domain={[0, 'dataMax']}
                      tickFormatter={(value) => `${Number(value).toFixed(1)} kg`}
                      allowDecimals={true}
                    />
                    <Tooltip 
                      labelFormatter={(label) => `Date: ${label}`}
                      formatter={(value) => [`${Number(value).toFixed(2)} kg`, 'CO₂ Saved']} 
                    />
                    <Bar dataKey="co2Saved" fill="#00C49F" name="CO₂ Saved (kg)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Action Distribution</CardTitle>
            <CardDescription>Distribution by Scope 3 category with SDG alignment</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingActions ? (
              <div className="h-64 flex items-center justify-center">Loading...</div>
            ) : actionsError ? (
              <ErrorMessage error={actionsError} />
            ) : !processedActionData || processedActionData.length === 0 ? (
              <NoDataMessage message="No action distribution data available. Submit some Scope 3 entries to see the distribution across categories." />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={processedActionData}
                    cx="38%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                    nameKey="category"
                  >
                    {processedActionData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [value, name]} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Department Engagement */}
        <Card>
          <CardHeader>
            <CardTitle>Department Engagement</CardTitle>
            <CardDescription>CO₂e reductions and participation by department</CardDescription>
          </CardHeader>
          <CardContent>
            {loadingDepartments ? (
              <div className="h-64 flex items-center justify-center">Loading...</div>
            ) : deptError ? (
              <ErrorMessage error={deptError} />
            ) : !deptData || deptData.length === 0 ? (
              <NoDataMessage message="No department engagement data available. Submit some Scope 3 entries to see department participation." />
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={deptData} layout="vertical" margin={{ left: 16, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="department" type="category" width={100} />
                  <Tooltip
                    formatter={(value, name) => {
                      if (name === 'CO₂ Saved (kg)') return [`${value} kg`, name];
                      return [value, name];
                    }}
                  />
                  <Bar dataKey="co2Saved" fill="#FFBB28" name="CO₂ Saved (kg)" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* SDG Alignment Summary */}
      <Card>
        <CardHeader>
          <CardTitle>SDG Alignment Summary</CardTitle>
          <CardDescription>
            Environmental actions mapped to UN Sustainable Development Goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {Object.entries(SDG_COLORS).map(([sdg, color]) => (
              <Badge 
                key={sdg}
                variant="secondary"
                style={{ 
                  backgroundColor: color + '20',
                  borderColor: color,
                  color: color
                }}
              >
                SDG {sdg}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            All Scope 3 emissions categories are aligned with relevant UN SDGs for comprehensive ESG reporting.
          </p>
        </CardContent>
      </Card>

      {/* Entries Table */}
      <Scope3EntriesTable userId={userId} timeframe={selectedTimeframe} />

      {/* Entry Form Dialog */}
      <Dialog open={entryFormOpen} onOpenChange={setEntryFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Submit Scope 3 Emissions Data</DialogTitle>
          </DialogHeader>
          <Scope3EntryForm 
            userId={userId} 
            onClose={() => setEntryFormOpen(false)} 
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}