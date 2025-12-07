import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  Users,
  Lightbulb,
  Trophy,
  CalendarIcon,
  Download,
  BarChart4,
  Activity,
  Backpack,
  School,
  PieChart,
  Building2,
  TrendingUp,
  Clock,
  CheckCircle,
  Filter,
  Bike,
  Recycle,
  Bus,
  Battery,
  TreePine,
  ListFilter,
  ChevronDown,
  BellRing,
  Download as DownloadIcon,
  FileSpreadsheet,
  Upload,
  Pencil,
  Trash,
  AlertCircle,
  X,
} from "lucide-react";
import {
  CHALLENGE_TYPES,
  type User,
  ACTION_TYPES,
  users,
} from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { ESGReportGenerator } from "@/components/esg-report-generator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { CreateChallengeForm } from "@/components/create-challenge-form";
import {
  EditChallengeForm,
  type EditChallengeValues,
} from "@/components/edit-challenge-form";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart as RechartsPlot,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { format, subDays, subWeeks, subMonths } from "date-fns";
import { downloadEsgCsv } from "@/utils/download-esg-csv";

// Import React types
import React from "react";

// Import XLSX for Excel file processing
import * as XLSX from "xlsx";

// Import the SDG icon component
import { SDGIcon } from "@/components/sdg-icon";

// Import the Scope 3 dashboard component
import { Scope3Dashboard } from "@/components/scope3-dashboard";

interface EducationMetric {
  label: string;
  value: number | string;
  unit?: string;
  icon: React.ReactNode;
  color: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
}

interface EducationDashboardProps {
  user: User;
}

interface UserEngagement {
  id: number;
  name: string;
  email: string;
  role: "student" | "staff";
  department: string;
  lastActive: string;
  actionsCount: number;
  points: number;
  isActive: boolean;
}

interface SustainableAction {
  id: number;
  userId: number;
  userName: string;
  type: string;
  date: string;
  co2Saved: number;
  points: number;
  department?: string;
  isVerified: boolean;
}

interface Challenge {
  id?: number;
  title: string;
  description: string;
  type: string;
  startDate: Date;
  endDate: Date;
  participants: number;
  // totalParticipants?: number;
  // individualParticipants?: number;
  // groupParticipants?: number;
  status: "active" | "completed" | "upcoming";
  progress: number;
  co2Saved: number;
  sdgGoals: readonly number[] | number[];
  // departmentEngagement?: Record<string, number>;
  targetValue: number;
  unit: string;
  points: number;
  // daysLeft: number;
  // studentEmails?: string[];
  createdBy?: number;
  validationType?:
    | "PHOTO"
    | "GPS"
    | "TICKET"
    | "METER"
    | "PHOTO_WITH_DESCRIPTION";
}

interface Department {
  id: number;
  name: string;
  usersCount: number;
  actionsCount: number;
  co2Saved: number;
  engagement: number;
}

interface SDGData {
  id: number;
  name: string;
  progress: number;
  actions: number;
  goal?: number;
}

interface DetailDialogContent {
  type: string;
  title: string;
  description: string;
  data: any;
}

// Store educational challenges separately from individual challenges
const getStoredEducationalChallenges = async (): Promise<any[]> => {
  try {
    const response = await fetch("/api/challenges");
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(
        errorData?.error || "Failed to fetch challenges from API"
      );
    }
    return await response.json();
  } catch (error) {
    console.error("Error loading educational challenges:", error);
    return [];
  }
};

const getStoredEducationalUsers = async (): Promise<UserEngagement[]> => {
  try {
    const response = await fetch("/api/users");
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || "Failed to fetch users from API");
    }
    return await response.json();
  } catch (error) {
    console.error("Error loading educational users:", error);
    return [];
  }
};

// Store departments
const getStoredDepartments = () => {
  try {
    const stored = localStorage.getItem("educational_departments");
    if (stored) {
      return JSON.parse(stored);
    }
    // Generate demo data if none exists
    const demoDepartments = generateDemoDepartments();
    localStorage.setItem(
      "educational_departments",
      JSON.stringify(demoDepartments)
    );
    return demoDepartments;
  } catch (error) {
    console.error("Error loading departments:", error);
    return [];
  }
};

// Store sustainable actions
const getStoredActions = () => {
  try {
    const stored = localStorage.getItem("educational_actions");
    if (stored) {
      return JSON.parse(stored);
    }
    // Generate demo data if none exists
    const demoActions = generateDemoActions();
    localStorage.setItem("educational_actions", JSON.stringify(demoActions));
    return demoActions;
  } catch (error) {
    console.error("Error loading actions:", error);
    return [];
  }
};

// // Generate demo users for initial loading
// const generateDemoUsers = (): UserEngagement[] => {
//   const departments = [
//     "Computer Science",
//     "Environmental Studies",
//     "Business",
//     "Engineering",
//     "Biology",
//     "Arts",
//   ];
//   const roles = ["student", "staff"] as const;

//   return Array.from({ length: 100 }, (_, i) => ({
//     id: i + 1,
//     name: `User ${i + 1}`,
//     email: `user${i + 1}@university.edu`,
//     role: roles[Math.floor(Math.random() * roles.length)],
//     department: departments[Math.floor(Math.random() * departments.length)],
//     lastActive: new Date(
//       Date.now() - Math.floor(Math.random() * 14) * 24 * 60 * 60 * 1000
//     ).toISOString(),
//     actionsCount: Math.floor(Math.random() * 30),
//     points: Math.floor(Math.random() * 500),
//     isActive: Math.random() > 0.3,
//   }));
// };

// Generate demo departments
const generateDemoDepartments = (): Department[] => {
  return [
    {
      id: 1,
      name: "Computer Science",
      usersCount: 250,
      actionsCount: 1240,
      co2Saved: 3250,
      engagement: 82,
    },
    {
      id: 2,
      name: "Environmental Studies",
      usersCount: 180,
      actionsCount: 2100,
      co2Saved: 4120,
      engagement: 95,
    },
    {
      id: 3,
      name: "Business",
      usersCount: 320,
      actionsCount: 980,
      co2Saved: 2340,
      engagement: 67,
    },
    {
      id: 4,
      name: "Engineering",
      usersCount: 290,
      actionsCount: 1780,
      co2Saved: 3890,
      engagement: 86,
    },
    {
      id: 5,
      name: "Biology",
      usersCount: 150,
      actionsCount: 1050,
      co2Saved: 2410,
      engagement: 78,
    },
    {
      id: 6,
      name: "Arts",
      usersCount: 210,
      actionsCount: 820,
      co2Saved: 1870,
      engagement: 61,
    },
  ];
};

// Generate demo actions
const generateDemoActions = (): SustainableAction[] => {
  const actionTypes = Object.keys(ACTION_TYPES);
  
  return Array.from({ length: 200 }, (_, i) => {
    const type = actionTypes[Math.floor(Math.random() * actionTypes.length)];
    const actionConfig = ACTION_TYPES[type as keyof typeof ACTION_TYPES];

    return {
      id: i + 1,
      userId: Math.floor(Math.random() * 1000) + 1,
      userName: `Demo User ${i + 1}`,
      type,
      date: new Date(
        Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000
      ).toISOString(),
      co2Saved: actionConfig.co2Saved * (Math.random() * 2 + 0.5),
      points: actionConfig.points,
      department: `Department ${Math.floor(Math.random() * 5) + 1}`,
      isVerified: Math.random() > 0.2,
    };
  });
};

// Generate demo SDG data
const generateSDGData = (): SDGData[] => {
  return [
    { id: 3, name: "Good Health and Well-being", progress: 78, actions: 420 },
    { id: 4, name: "Quality Education", progress: 83, actions: 380 },
    { id: 7, name: "Affordable and Clean Energy", progress: 65, actions: 290 },
    {
      id: 11,
      name: "Sustainable Cities and Communities",
      progress: 71,
      actions: 340,
    },
    {
      id: 12,
      name: "Responsible Consumption and Production",
      progress: 69,
      actions: 310,
    },
    { id: 13, name: "Climate Action", progress: 82, actions: 450 },
  ];
};

export function EducationDashboard({ user }: EducationDashboardProps) {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [errorDialogOpen, setErrorDialogOpen] = useState(false);
  const { toast } = useToast();

  // State for data
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [errorDialogMessage, setErrorDialogMessage] = useState("");
  const clearError = () => setErrorDialogMessage("");

  const [users, setUsers] = useState<UserEngagement[]>([]);

  const [departments, setDepartments] = useState<Department[]>(
    getStoredDepartments()
  );
  const [actions, setActions] = useState<SustainableAction[]>(
    getStoredActions()
  );
  const [sdgData, setSDGData] = useState<SDGData[]>(generateSDGData());

  // State for filters and tabs
  const [activeTab, setActiveTab] = useState("overview");
  const [userTimeframe, setUserTimeframe] = useState("daily");
  const [actionsFilter, setActionsFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationTitle, setNotificationTitle] = useState("");
  const [notificationTarget, setNotificationTarget] = useState("all");
  const [notificationUsePush, setNotificationUsePush] = useState(true);
  const [notificationUseEmail, setNotificationUseEmail] = useState(true);
  const [selectedChallengeId, setSelectedChallengeId] = useState<number | null>(
    null
  );

  // Edit challenge dialog state
  const [editChallengeDialogOpen, setEditChallengeDialogOpen] = useState(false);
  // Challenge detail dialog state
  const [challengeDetailDialogOpen, setChallengeDetailDialogOpen] =
    useState(false);
  // Delete challenge dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Detail dialog state
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [detailDialogContent, setDetailDialogContent] =
    useState<DetailDialogContent>({
      type: "",
      title: "",
      description: "",
      data: null,
    });

  // Data upload dialog state
  const [dataUploadDialogOpen, setDataUploadDialogOpen] = useState(false);
  const [dataUploadType, setDataUploadType] = useState("users");

  // Helper function to calculate active users based on timeframe
  const calculateActiveUsers = useCallback(
    (timeframe: string) => {
      const now = new Date();
      let cutoffDate;

      switch (timeframe) {
        case "daily":
          cutoffDate = subDays(now, 1);
          break;
        case "weekly":
          cutoffDate = subWeeks(now, 1);
          break;
        case "monthly":
          cutoffDate = subMonths(now, 1);
          break;
        default:
          cutoffDate = subDays(now, 1);
      }

      return users.filter(
        (user) => new Date(user.lastActive) >= cutoffDate && user.isActive
      ).length;
    },
    [users]
  );

  // Helper function to filter actions
  const filteredActions = useCallback(() => {
    let filtered = [...actions];

    if (actionsFilter !== "all") {
      filtered = filtered.filter((action) => action.type === actionsFilter);
    }

    if (departmentFilter !== "all") {
      filtered = filtered.filter(
        (action) => action.department === departmentFilter
      );
    }

    return filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [actions, actionsFilter, departmentFilter]);

  // Calculate statistics
  const totalUsers = users.length;
  const activeUsers = calculateActiveUsers(userTimeframe);
  const totalStudents = users.filter(
    (user) => (user.role || "").toString().toLowerCase() === "student"
  ).length;
  const totalStaff = users.filter(
    (user) => (user.role || "").toString().toLowerCase() === "staff"
  ).length;

  // Calculate department engagement
  const sortedDepartments = [...departments].sort(
    (a, b) => b.engagement - a.engagement
  );
  const mostEngagedDepartment = sortedDepartments[0];
  const leastEngagedDepartment =
    sortedDepartments[sortedDepartments.length - 1];

  // Calculate challenge participation
  const activeChallenges = challenges.filter(
    (challenge) => challenge.status === "active"
  );
  const totalChallengeParticipants = activeChallenges.reduce(
    (sum, challenge) => sum + challenge.participants,
    0
  );

  // Calculate carbon impact
  const totalCO2Saved = actions.reduce(
    (sum, action) => sum + action.co2Saved,
    0
  );
  const weeklyActionCounts = getActionCountsByType("weekly");
  const monthlyActionCounts = getActionCountsByType("monthly");

  // Calculate SDG alignment
  const sdgAlignment =
    sdgData.reduce((sum, sdg) => sum + sdg.progress, 0) / sdgData.length;

  // Calculate day-by-day active users for chart
  const activeUsersData = generateActiveUsersData();

  // Generate carbon reduction data for chart
  const carbonReductionData = generateCarbonReductionData();

  // Generate department engagement data for chart
  const departmentEngagementData = generateDepartmentEngagementData();

  // Generate challenge participation data for chart
  const challengeParticipationData = generateChallengeParticipationData();

  // Calculate performance metrics
  const performanceMetrics = {
    totalChallenges: challenges.length,
    totalParticipants: challenges.reduce((sum, challenge) => sum + challenge.participants, 0),
    totalCo2Saved: challenges.reduce((sum, challenge) => sum + challenge.co2Saved, 0),
  };

  // Generate action type distribution data for pie chart
  const actionTypeDistribution = generateActionTypeDistribution();

  // Color array for charts
  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#a480cf",
    "#3f8efc",
  ];

  // List of metrics for the dashboard
  const metrics: EducationMetric[] = [
    {
      label: "Registered Users",
      value: totalUsers,
      unit: "total",
      icon: <Users className="h-4 w-4" />,
      color: "bg-blue-500",
      trend: "up",
      trendValue: "+24%",
    },
    {
      label: `${
        userTimeframe.charAt(0).toUpperCase() + userTimeframe.slice(1)
      } Active Users`,
      value: activeUsers,
      unit: "users",
      icon: <Activity className="h-4 w-4" />,
      color: "bg-green-500",
      trend: "up",
      trendValue: "+12%",
    },
    {
      label: "Challenge Participants",
      value: totalChallengeParticipants,
      unit: "participants",
      icon: <Trophy className="h-4 w-4" />,
      color: "bg-yellow-500",
      trend: "up",
      trendValue: "+18%",
    },
    {
      label: "CO₂ Reduction",
      value: totalCO2Saved.toFixed(1),
      unit: "kg",
      icon: <TreePine className="h-4 w-4" />,
      color: "bg-emerald-500",
      trend: "up",
      trendValue: "+31%",
    },
  ];

  const userMetrics: EducationMetric[] = [
    {
      label: "Student Users",
      value: totalStudents,
      unit: "students",
      icon: <Backpack className="h-4 w-4" />,
      color: "bg-indigo-500",
    },
    {
      label: "Staff Users",
      value: totalStaff,
      unit: "staff",
      icon: <GraduationCap className="h-4 w-4" />,
      color: "bg-pink-500",
    },
    {
      label: "Most Engaged",
      value: mostEngagedDepartment.name,
      unit: "",
      icon: <TrendingUp className="h-4 w-4" />,
      color: "bg-emerald-500",
    },
    {
      label: "Least Engaged",
      value: leastEngagedDepartment.name,
      unit: "",
      icon: <Building2 className="h-4 w-4" />,
      color: "bg-amber-500",
    },
  ];

  const actionTypeIcons: Record<string, React.ReactNode> = {
    RECYCLE: <Recycle className="h-4 w-4" />,
    TRANSPORT: <Bus className="h-4 w-4" />,
    ENERGY: <Battery className="h-4 w-4" />,
    CYCLING: <Bike className="h-4 w-4" />,
    GARDENING: <TreePine className="h-4 w-4" />,
  };

  const actionTypeColors: Record<string, string> = {
    RECYCLE: "bg-green-500",
    TRANSPORT: "bg-blue-500",
    ENERGY: "bg-yellow-500",
    CYCLING: "bg-indigo-500",
    GARDENING: "bg-emerald-500",
  };

  useEffect(() => {
    // Keep data state in sync with localStorage

    const challengesPromise = getStoredEducationalChallenges();
    challengesPromise.then((data) => setChallenges(data));
    getStoredEducationalUsers().then((data) => setUsers(data));
    setDepartments(getStoredDepartments());
    setActions(getStoredActions());
  }, []);

  function getActionCountsByType(timeframe: string) {
    const now = new Date();
    let cutoffDate;

    switch (timeframe) {
      case "weekly":
        cutoffDate = subWeeks(now, 1);
        break;
      case "monthly":
        cutoffDate = subMonths(now, 1);
        break;
      default:
        cutoffDate = subWeeks(now, 1);
    }

    const recentActions = actions.filter(
      (action) => new Date(action.date) >= cutoffDate
    );

    const counts: Record<string, number> = {};
    Object.keys(ACTION_TYPES).forEach((type) => {
      counts[type] = recentActions.filter(
        (action) => action.type === type
      ).length;
    });

    return counts;
  }

  function generateActiveUsersData() {
    const data = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = subDays(now, i);
      const formattedDate = format(date, "MMM dd");

      // Count users active on this date
      const activeCount = users.filter((user) => {
        const userDate = new Date();
        return (
          format(userDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd") &&
          user.isActive
        );
      }).length;

      data.push({
        date: formattedDate,
        students: activeCount * 0.7, // Assume 70% are students
        staff: activeCount * 0.3, // Assume 30% are staff
      });
    }

    return data;
  }

  function generateCarbonReductionData() {
    const data = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const date = subDays(now, i);
      const formattedDate = format(date, "MMM dd");

      // Sum CO2 saved on this date
      const co2Sum = actions
        .filter(
          (action) =>
            format(new Date(action.date), "yyyy-MM-dd") ===
            format(date, "yyyy-MM-dd")
        )
        .reduce((sum, action) => sum + action.co2Saved, 0);

      data.push({
        date: formattedDate,
        co2: Math.round(co2Sum * 10) / 10, // Round to 1 decimal
      });
    }

    return data;
  }

  function generateDepartmentEngagementData() {
    return departments.map((dept) => ({
      name: dept.name,
      engagement: dept.engagement,
    }));
  }

  function generateChallengeParticipationData() {
    return challenges.map((challenge) => ({
      name: challenge.title,
      participants: challenge.participants,
    }));
  }

  function generateActionTypeDistribution() {
    const typeCounts: Record<string, number> = {};

    actions.forEach((action) => {
      if (!typeCounts[action.type]) {
        typeCounts[action.type] = 0;
      }
      typeCounts[action.type]++;
    });

    return Object.entries(typeCounts).map(([name, value]) => ({
      name,
      value,
    }));
  }

  function getActionColor(type: string) {
    return actionTypeColors[type] || "bg-gray-500";
  }

  function getActionIcon(type: string) {
    return actionTypeIcons[type] || <Activity className="h-4 w-4" />;
  }

  function getSDGColor(sdgId: number) {
    // Return color based on SDG number
    const colors = {
      1: "#E5243B", // No Poverty
      2: "#DDA63A", // Zero Hunger
      3: "#4C9F38", // Good Health
      4: "#C5192D", // Quality Education
      5: "#FF3A21", // Gender Equality
      6: "#26BDE2", // Clean Water
      7: "#FCC30B", // Affordable Energy
      8: "#A21942", // Decent Work
      9: "#FD6925", // Industry & Infrastructure
      10: "#DD1367", // Reduced Inequalities
      11: "#FD9D24", // Sustainable Cities
      12: "#BF8B2E", // Responsible Consumption
      13: "#3F7E44", // Climate Action
      14: "#0A97D9", // Life Below Water
      15: "#56C02B", // Life on Land
      16: "#00689D", // Peace & Justice
      17: "#19486A", // Partnerships
    };

    return colors[sdgId as keyof typeof colors] || "#777777";
  }

  function capitalizeFirstLetter(string: string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  }

  const actionTypeLabels: Record<string, string> = {
    RECYCLE: "Recycling",
    TRANSPORT: "Public Transport",
    ENERGY: "Energy Saving",
    CYCLING: "Cycling",
    GARDENING: "Gardening",
  };

  const handleCreateChallenge = async (values: any) => {
    try {
      const challengeType = values.challengeType;
      const challengeConfig =
        CHALLENGE_TYPES[challengeType as keyof typeof CHALLENGE_TYPES];

      if (!challengeConfig) {
        const errMsg = `Invalid challenge type: ${challengeType}`;
        setErrorDialogMessage(errMsg);
        throw new Error(errMsg);
      }

      // Process participant emails
      let studentEmails: string[] = [...(values.manualEmails || [])];
      const participantFile = values.participantFile;

      if (participantFile) {
        const fileName = participantFile.name;
        if (!fileName || typeof fileName !== "string") {
          const errMsg = "Invalid file name (empty or not a string)";
          setErrorDialogMessage(errMsg);
          throw new Error(errMsg);
        }

        const fileExtension = fileName.split(".").pop()?.toLowerCase();
        if (!fileExtension) {
          const errMsg = "Uploaded file has no extension (e.g., .csv, .xlsx)";
          setErrorDialogMessage(errMsg);
          throw new Error(errMsg);
        }

        if (fileExtension === "csv") {
          try {
            const text = await participantFile.text();
            if (typeof text !== "string") {
              const errMsg = "Failed to read CSV: content is not text";
              setErrorDialogMessage(errMsg);
              throw new Error(errMsg);
            }

            const csvEmails = text
              .split("\n")
              .slice(1)
              .map((line) => line.trim())
              .filter((email) => {
                if (!email) return false;
                const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailReg.test(email);
              });

            if (csvEmails.length === 0) {
              const warnMsg =
                "No valid emails found in the CSV file (check format)";
              setErrorDialogMessage(warnMsg);
            }

            csvEmails.forEach((email) => {
              if (!studentEmails.includes(email)) {
                studentEmails.push(email);
              }
            });
          } catch (error) {
            const errMsg = `CSV processing failed: ${(error as Error).message}`;
            setErrorDialogMessage(errMsg);
            throw new Error(errMsg);
          }
        } else if (["xlsx", "xls"].includes(fileExtension)) {
          try {
            const arrayBuffer = await participantFile.arrayBuffer();
            if (!(arrayBuffer instanceof ArrayBuffer)) {
              const errMsg =
                "Failed to read Excel: content is not an array buffer";
              setErrorDialogMessage(errMsg);
              throw new Error(errMsg);
            }

            const workbook = XLSX.read(arrayBuffer, { type: "array" });
            if (
              !workbook ||
              !workbook.SheetNames ||
              workbook.SheetNames.length === 0
            ) {
              const errMsg = "Excel file has no sheets (empty file)";
              setErrorDialogMessage(errMsg);
              throw new Error(errMsg);
            }

            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            if (!worksheet) {
              const errMsg = `Excel sheet "${firstSheetName}" is empty or corrupted`;
              setErrorDialogMessage(errMsg);
              throw new Error(errMsg);
            }

            const excelData = XLSX.utils.sheet_to_json(worksheet, {
              header: 1,
            }) as string[][];
            if (!Array.isArray(excelData) || excelData.length === 0) {
              const errMsg = "Excel sheet contains no data (empty sheet)";
              setErrorDialogMessage(errMsg);
              throw new Error(errMsg);
            }

            const excelEmails = excelData
              .slice(1)
              .map((row) => {
                if (!Array.isArray(row) || row.length === 0) return "";
                return row[0] ? row[0].toString().trim() : "";
              })
              .filter((email) => {
                if (!email) return false;
                const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailReg.test(email);
              });

            if (excelEmails.length === 0) {
              const warnMsg =
                "No valid emails found in the Excel file (check format)";
              setErrorDialogMessage(warnMsg);
            }

            excelEmails.forEach((email) => {
              if (!studentEmails.includes(email)) {
                studentEmails.push(email);
              }
            });
          } catch (error) {
            const errMsg = `Excel processing failed: ${
              (error as Error).message
            }`;
            setErrorDialogMessage(errMsg);
            throw new Error(errMsg);
          }
        } else {
          const errMsg = `Unsupported file type: .${fileExtension}. Only CSV, XLSX, XLS are allowed`;
          setErrorDialogMessage(errMsg);
          throw new Error(errMsg);
        }
      }

      if (studentEmails.length === 0) {
        console.warn("No participant emails collected");
      }

      // Create challenge object
      const challenge: Challenge = {
        title: values.title,
        description: values.description,
        type: challengeType,
        startDate: new Date(values.startDate),
        endDate: new Date(values.endDate),
        targetValue: values.duration,
        unit: challengeConfig.unit,
        sdgGoals: challengeConfig.sdgGoals
          ? [...challengeConfig.sdgGoals]
          : [13],
        points: challengeConfig.pointsPerActivity * values.duration,
        createdBy: user.id,
        status:
          new Date().setHours(0, 0, 0, 0) <
          new Date(values.startDate).setHours(0, 0, 0, 0)
            ? "upcoming"
            : "active",
        progress: 0,
        co2Saved: 0,
        participants: 0,
        validationType: values.validationType,
      };

      const response = await fetch("/api/challenges", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(challenge),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.error || "Failed to save challenge to database"
        );
      }

      const newChallenge = await response.json();
      const newChallengeId = newChallenge.id;
      let participantsAdded = 0;
      if (studentEmails.length > 0 && newChallengeId) {
        const joinEmailsRes = await fetch(
          `/api/challenges/${newChallengeId}/join-by-emails`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ emails: studentEmails, adminId: user?.id }),
          }
        );
        if (!joinEmailsRes.ok) {
          const errorData = await joinEmailsRes.json().catch(() => null);
          console.warn(
            "Failed to invite all participants:",
            errorData?.error || "Unknown error"
          );
        } else {
          const joinResult = await joinEmailsRes.json();
          participantsAdded = joinResult.success || 0;
          if (joinResult.failed > 0 && joinResult.failedDetails) {
            const failedList = joinResult.failedDetails
              .map(
                (item: { email: string; reason: string }) =>
                  `${item.email} email(s) failed to join:（${item.reason}）`
              )
              .join("、");
            setErrorDialogMessage(`${failedList}`);
            setErrorDialogOpen(true);
          } else {
            setErrorDialogMessage("");
          }
        }
      }
      setChallenges((prev) => [
        ...prev,
        {
          ...newChallenge,
          participants: (newChallenge.participants || 0) + participantsAdded,
        },
      ]);
      toast({
        title: "Challenge Created! 🌱",
        description: `Educational eco-challenge created with ${participantsAdded} students invited.`,
        className: "bg-green-50 border-green-200",
      });
      setCreateDialogOpen(false);
    } catch (error) {
      console.error("Error creating challenge:", error);
      toast({
        title: "Error",
        description: "Failed to create challenge. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Handle Challenge Updates
  const handleEditChallenge = async (updatedValues: EditChallengeValues) => {
    if (!selectedChallengeId) return;

    try {
      // Transform EditChallengeValues to API format (InsertChallenge)
      // Determine status based on startDate and endDate
      const end = new Date(updatedValues.endDate);

      const apiData = {
        title: updatedValues.title,
        description: updatedValues.description,
        type: updatedValues.challengeType, // Map challengeType to type
        endDate: end,
        targetValue: updatedValues.duration, // Map duration to targetValue
        // Keep other fields that might exist in the original challenge
        ...(challenges.find((c) => c.id === selectedChallengeId) && {
          unit: challenges.find((c) => c.id === selectedChallengeId)?.unit,
          progress: challenges.find((c) => c.id === selectedChallengeId)
            ?.progress,
          co2Saved: challenges.find((c) => c.id === selectedChallengeId)
            ?.co2Saved,
          points: challenges.find((c) => c.id === selectedChallengeId)?.points,
          sdgGoals: challenges.find((c) => c.id === selectedChallengeId)
            ?.sdgGoals,
          participants: challenges.find((c) => c.id === selectedChallengeId)
            ?.participants,
        }),
      };

      const response = await fetch(`/api/challenges/${selectedChallengeId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(apiData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update challenge");
      }

      setChallenges((prevChallenges) =>
        prevChallenges.map((challenge) =>
          challenge.id === selectedChallengeId ? data : challenge
        )
      );

      toast({
        title: "Challenge updated successfully",
      });
      setEditChallengeDialogOpen(false);
    } catch (error) {
      console.error("Error updating challenge:", error);
      toast({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Please try again later",
        variant: "destructive",
      });
    }
  };

  // Handle Challenge Deletion
  const handleDeleteChallenge = async () => {
    if (!selectedChallengeId) return;

    try {
      const response = await fetch(`/api/challenges/${selectedChallengeId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.error || "Failed to delete challenge from database"
        );
      }

      setChallenges((prev) =>
        prev.filter((challenge) => challenge.id !== selectedChallengeId)
      );
      toast({
        title: "Challenge Deleted 🗑️",
        description: "The challenge has been successfully deleted.",
        className: "bg-green-50 border-green-200",
      });
      setDeleteDialogOpen(false);
      setSelectedChallengeId(null);
    } catch (error) {
      console.error("Error deleting challenge:", error);
      toast({
        title: "Error",
        description: "Failed to delete challenge. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleSendNotification = async () => {
    if (!notificationTitle.trim()) {
      toast({
        title: "Missing Title",
        description: "Please enter a notification title.",
        variant: "destructive",
      });
      return;
    }

    if (!notificationMessage.trim()) {
      toast({
        title: "Missing Message",
        description: "Please enter a notification message.",
        variant: "destructive",
      });
      return;
    }

    try {
      const deliveryMethods: string[] = [];
      if (notificationUsePush) deliveryMethods.push("push");
      if (notificationUseEmail) deliveryMethods.push("email");

      const notificationData = {
        title: notificationTitle.trim(),
        message: notificationMessage.trim(),
        audienceType: notificationTarget,
        adminId: user?.id || 1,
        deliveryMethods,
      };

      const response = await fetch("/api/notifications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(notificationData),
      });

      const responseData = await response.json();
      if (!response.ok) {
        throw new Error(responseData.error || "Failed to send notification");
      }

      // Process notification sending
      const targetCount =
        notificationTarget === "all"
          ? users.length
          : users.filter(
              (user) =>
                (user.role || "").toString().toLowerCase() ===
                notificationTarget.toString().toLowerCase()
            ).length;

      toast({
        title: "Notifications Sent! 🔔",
        description: `Successfully sent notifications to ${targetCount} ${notificationTarget} users`,
        className: "bg-green-50 border-green-200",
      });

      setNotificationDialogOpen(false);
      setNotificationMessage("");
      setNotificationTitle("");
      setNotificationTarget("all");
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Please try again later",
        variant: "destructive",
      });
    }
  };


  return (
    <div className="max-w-screen-xl mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{user.organizationName}</h1>
          <p className="text-muted-foreground">
            Education Sustainability Dashboard
          </p>
        </div>
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setReportDialogOpen(true)}>
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Generate Report
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={async () => {
                  if (!user) return;
                  const params = new URLSearchParams({
                    userId: user.id.toString(),
                    reportType: "comprehensive",
                    timeframe: "monthly",
                  });
                try {
                  await downloadEsgCsv(params, user.organizationName || undefined);
                    } catch (error) {
                      console.error("Error downloading CSV:", error);
                      toast({
                        title: "Download failed",
                        description: error instanceof Error ? error.message : "Failed to download CSV report.",
                        variant: "destructive",
                      });
                    }
                  }}
                >
                <DownloadIcon className="h-4 w-4 mr-2" />
                Download CSV
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            onClick={() => setNotificationDialogOpen(true)}
            variant="outline"
          >
            <BellRing className="h-4 w-4 mr-2" />
            Notifications
          </Button>

          <Button onClick={() => setCreateDialogOpen(true)}>
            Create Challenge
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="scope3">Scope 3 Dashboard</TabsTrigger>
          <TabsTrigger value="engagement">User Engagement</TabsTrigger>
          <TabsTrigger value="actions">Sustainable Actions</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="carbon">Carbon & ESG</TabsTrigger>
          <TabsTrigger value="sdg">SDG Alignment</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric) => (
              <Card
                key={metric.label}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-all"
                onClick={() => {
                  if (metric.label === "Registered Users") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "users",
                      title: "Registered Users",
                      description:
                        "View and manage all registered users on the platform",
                      data: users,
                    });
                  } else if (metric.label.includes("Active Users")) {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "active-users",
                      title: `${
                        userTimeframe.charAt(0).toUpperCase() +
                        userTimeframe.slice(1)
                      } Active Users`,
                      description: `Users who were active in the last ${userTimeframe} period`,
                      data: users.filter((u) => {
                        const now = new Date();
                        let cutoffDate;

                        switch (userTimeframe) {
                          case "daily":
                            cutoffDate = subDays(now, 1);
                            break;
                          case "weekly":
                            cutoffDate = subWeeks(now, 1);
                            break;
                          case "monthly":
                            cutoffDate = subMonths(now, 1);
                            break;
                          default:
                            cutoffDate = subDays(now, 1);
                        }

                        return (
                          new Date(u.lastActive) >= cutoffDate && u.isActive
                        );
                      }),
                    });
                  } else if (metric.label === "Challenge Participants") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "challenge-participants",
                      title: "Challenge Participants",
                      description:
                        "View and manage students and staff participating in sustainability challenges",
                      data: challenges.filter((c) => c.status === "active"),
                    });
                  } else if (metric.label === "CO₂ Reduction") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "carbon-reduction",
                      title: "CO₂ Reduction Details",
                      description:
                        "Detailed breakdown of carbon reduction by activity type and time period",
                      data: actions,
                    });
                  }
                }}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.label}
                  </CardTitle>
                  <div
                    className={`${metric.color} p-2 rounded-full text-white`}
                  >
                    {metric.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {typeof metric.value === "number"
                      ? metric.value.toLocaleString()
                      : metric.value}
                    {metric.unit && ` ${metric.unit}`}
                  </div>

                  {metric.trend && (
                    <div
                      className={`flex items-center text-xs mt-1 ${
                        metric.trend === "up"
                          ? "text-green-500"
                          : metric.trend === "down"
                          ? "text-red-500"
                          : "text-gray-500"
                      }`}
                    >
                      {metric.trend === "up" ? (
                        <TrendingUp className="h-3 w-3 mr-1" />
                      ) : metric.trend === "down" ? (
                        <TrendingUp className="h-3 w-3 mr-1 rotate-180" />
                      ) : null}
                      {metric.trendValue} from last period
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Active Users Trend</CardTitle>
                <CardDescription>
                  Daily active student and staff users over the past week
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activeUsersData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="students" name="Students" fill="#8884d8" />
                    <Bar dataKey="staff" name="Staff" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Carbon Reduction</CardTitle>
                <CardDescription>
                  Daily CO₂ reduction over the past week (kg)
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={carbonReductionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="co2"
                      name="CO₂ Saved (kg)"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle>Action Distribution</CardTitle>
                <CardDescription>
                  Types of sustainable actions performed
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPlot>
                    <Pie
                      data={actionTypeDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) =>
                        `${actionTypeLabels[name] || name}: ${(
                          percent * 100
                        ).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {actionTypeDistribution.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPlot>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle>Department Engagement</CardTitle>
                <CardDescription>
                  Participation rates by academic department
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentEngagementData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={150}
                      tick={{
                        fontSize: 12,
                        fontWeight: 500,
                        fill: "#374151",
                        textAnchor: "end",
                      }}
                    />
                    <Tooltip
                      formatter={(value) => [`${value}%`, "Engagement"]}
                    />
                    <Bar dataKey="engagement" fill="#8884d8">
                      {departmentEngagementData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
              <CardFooter>
                <div className="text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 inline text-green-500 mr-1" />
                  Highest participation in {mostEngagedDepartment.name}{" "}
                  department at {mostEngagedDepartment.engagement}%
                </div>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* Scope 3 Dashboard Tab */}
        <TabsContent value="scope3" className="space-y-4">
          <Scope3Dashboard userId={user.id} />
        </TabsContent>

        {/* User Engagement Tab */}
        <TabsContent value="engagement" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {userMetrics.map((metric) => (
              <Card
                key={metric.label}
                className="overflow-hidden cursor-pointer hover:shadow-md transition-all"
                onClick={() => {
                  if (metric.label === "Student Users") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "student-users",
                      title: "Student Users",
                      description:
                        "All registered student users on the platform",
                      data: users.filter((u) => u.role === "student"),
                    });
                  } else if (metric.label === "Staff Users") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "staff-users",
                      title: "Staff Users",
                      description: "All registered staff users on the platform",
                      data: users.filter((u) => u.role === "staff"),
                    });
                  } else if (metric.label === "Most Engaged") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "department-engagement",
                      title: `${metric.value} Department`,
                      description:
                        "Analysis of engagement in the most active department",
                      data: users.filter((u) => u.department === metric.value),
                    });
                  } else if (metric.label === "Least Engaged") {
                    setDetailDialogOpen(true);
                    setDetailDialogContent({
                      type: "department-engagement",
                      title: `${metric.value} Department`,
                      description:
                        "Analysis of engagement in the least active department",
                      data: users.filter((u) => u.department === metric.value),
                    });
                  }
                }}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">
                    {metric.label}
                  </CardTitle>
                  <div
                    className={`${metric.color} p-2 rounded-full text-white`}
                  >
                    {metric.icon}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {typeof metric.value === "number"
                      ? metric.value.toLocaleString()
                      : metric.value}
                    {metric.unit && ` ${metric.unit}`}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">User Engagement Metrics</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Active timeframe:
              </span>
              <Select value={userTimeframe} onValueChange={setUserTimeframe}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Timeframe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Registered Users</CardTitle>
                <CardDescription>View and manage user accounts</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All roles</SelectItem>
                    <SelectItem value="student">Students only</SelectItem>
                    <SelectItem value="staff">Staff only</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] rounded-md border">
                <div className="p-4">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs border-b">
                        <th className="font-medium p-2">Name</th>
                        <th className="font-medium p-2">Department</th>
                        <th className="font-medium p-2">Role</th>
                        <th className="font-medium p-2">Actions</th>
                        <th className="font-medium p-2">Points</th>
                        <th className="font-medium p-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.slice(0, 12).map((user) => (
                        <tr
                          key={user.id}
                          className="border-b last:border-0 hover:bg-muted/50"
                        >
                          <td className="p-2 text-sm">{user.name}</td>
                          <td className="p-2 text-sm">{user.department}</td>
                          <td className="p-2 text-sm capitalize">
                            {user.role}
                          </td>
                          <td className="p-2 text-sm">{user.actionsCount}</td>
                          <td className="p-2 text-sm">{user.points}</td>
                          <td className="p-2 text-sm">
                            <Badge
                              variant={user.isActive ? "default" : "outline"}
                            >
                              {user.isActive ? "Active" : "Inactive"}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing 12 of {users.length} users
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </CardFooter>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Individual vs Group Participation</CardTitle>
                <CardDescription>
                  Challenge participation breakdown between individual and group
                  activities
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Individual", value: 68 },
                        { name: "Group", value: 32 },
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      <Cell fill="#3b82f6" />
                      <Cell fill="#10b981" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
              <CardFooter>
                <p className="text-sm text-muted-foreground">
                  Individual participants are more active on cycling and
                  energy-saving challenges, while group participation dominates
                  in recycling initiatives.
                </p>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Department Comparison</CardTitle>
                <CardDescription>
                  Comparative engagement rates across departments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departments.map((dept) => (
                    <div key={dept.id}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm">{dept.name}</span>
                        <span className="text-sm">{dept.engagement}%</span>
                      </div>
                      <Progress value={dept.engagement} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>{dept.usersCount} users</span>
                        <span>{dept.actionsCount} actions</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Sustainable Actions Tab */}
        <TabsContent value="actions" className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">
                Sustainable Action Tracking
              </h3>
              <p className="text-sm text-muted-foreground">
                Monitor and analyze sustainability actions across campus
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Select value={actionsFilter} onValueChange={setActionsFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Action type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All actions</SelectItem>
                  {Object.keys(ACTION_TYPES).map((type) => (
                    <SelectItem key={type} value={type}>
                      {actionTypeLabels[type] || type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={departmentFilter}
                onValueChange={setDepartmentFilter}
              >
                <SelectTrigger className="w-[170px]">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.name}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Weekly Action Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(weeklyActionCounts).map(([type, count]) => (
                    <div
                      key={type}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`${getActionColor(
                            type
                          )} p-1 rounded-full text-white`}
                        >
                          {getActionIcon(type)}
                        </div>
                        <span className="text-sm">
                          {actionTypeLabels[type] || type}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Monthly vs Weekly</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(monthlyActionCounts)
                    .slice(0, 5)
                    .map(([type, count]) => {
                      const weeklyCount = weeklyActionCounts[type];
                      const percentChange = weeklyCount
                        ? (count / weeklyCount - 1) * 100
                        : 0;

                      return (
                        <div
                          key={type}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`${getActionColor(
                                type
                              )} p-1 rounded-full text-white`}
                            >
                              {getActionIcon(type)}
                            </div>
                            <span className="text-sm">
                              {actionTypeLabels[type] || type}
                            </span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium">{count}</span>
                            <div
                              className={`ml-2 text-xs ${
                                percentChange > 0
                                  ? "text-green-500"
                                  : "text-red-500"
                              }`}
                            >
                              {percentChange > 0 ? "+" : ""}
                              {percentChange.toFixed(0)}%
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Carbon Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="text-4xl font-bold text-primary">
                    {totalCO2Saved.toFixed(1)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    kg CO₂ saved
                  </div>

                  <div className="mt-4 w-full">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-muted-foreground">
                        Monthly Target
                      </span>
                      <span className="text-xs font-medium">
                        {Math.round((totalCO2Saved / 1000) * 100)}%
                      </span>
                    </div>
                    <Progress
                      value={Math.min(
                        Math.round((totalCO2Saved / 1000) * 100),
                        100
                      )}
                      className="h-1"
                    />
                  </div>

                  <div className="mt-4 text-sm text-center">
                    Equivalent to planting {Math.round(totalCO2Saved / 25)}{" "}
                    trees
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Actions</CardTitle>
              <CardDescription>
                Latest sustainable actions logged across campus
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] rounded-md border">
                <div className="p-4">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs border-b">
                        <th className="font-medium p-2">User</th>
                        <th className="font-medium p-2">Department</th>
                        <th className="font-medium p-2">Action Type</th>
                        <th className="font-medium p-2">Date</th>
                        <th className="font-medium p-2">CO₂ Saved</th>
                        <th className="font-medium p-2">Points</th>
                        <th className="font-medium p-2">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredActions()
                        .slice(0, 15)
                        .map((action) => (
                          <tr
                            key={action.id}
                            className="border-b last:border-0 hover:bg-muted/50"
                          >
                            <td className="p-2 text-sm">{action.userName}</td>
                            <td className="p-2 text-sm">{action.department}</td>
                            <td className="p-2 text-sm">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`${getActionColor(
                                    action.type
                                  )} p-1 rounded-full text-white`}
                                >
                                  {getActionIcon(action.type)}
                                </div>
                                <span>
                                  {actionTypeLabels[action.type] || action.type}
                                </span>
                              </div>
                            </td>
                            <td className="p-2 text-sm">
                              {format(new Date(action.date), "MMM dd, yyyy")}
                            </td>
                            <td className="p-2 text-sm">
                              {action.co2Saved.toFixed(1)} kg
                            </td>
                            <td className="p-2 text-sm">{action.points}</td>
                            <td className="p-2 text-sm">
                              <Badge
                                variant={
                                  action.isVerified ? "default" : "outline"
                                }
                              >
                                {action.isVerified ? "Verified" : "Pending"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </ScrollArea>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div className="text-sm text-muted-foreground">
                Showing 15 of {filteredActions().length} actions
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  Previous
                </Button>
                <Button variant="outline" size="sm">
                  Next
                </Button>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Challenges Tab */}
        <TabsContent value="challenges" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">
                Challenge & Campaign Management
              </h3>
              <p className="text-sm text-muted-foreground">
                Create and monitor sustainability challenges across campus
              </p>
            </div>

            <Button onClick={() => setCreateDialogOpen(true)}>
              Create New Challenge
            </Button>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Total Challenges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceMetrics.totalChallenges}</div>
                <p className="text-xs text-muted-foreground">
                  Active and completed challenges
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Total Participants</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceMetrics.totalParticipants}</div>
                <p className="text-xs text-muted-foreground">
                  Across all challenges
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Total CO₂ Saved</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{performanceMetrics.totalCo2Saved.toFixed(2)} kg</div>
                <p className="text-xs text-muted-foreground">
                  Carbon emissions reduced
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Active Challenges</CardTitle>
              <CardDescription>
                Currently running sustainability challenges
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] rounded-md border">
                <div className="p-4 space-y-4">
                  {challenges
                    .filter((c) => c.status === "active")
                    .map((challenge) => (
                      <Card key={challenge.id} className="bg-muted/50">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-medium">
                              {challenge.title}
                            </h3>
                            <div className="flex items-center">
                              <Badge className="mr-2">{challenge.status}</Badge>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <CalendarIcon className="h-4 w-4 mr-1" />
                                {Math.max(
                                  0,
                                  Math.ceil(
                                    (new Date(challenge.endDate).getTime() -
                                      Date.now()) /
                                      (1000 * 60 * 60 * 24)
                                  )
                                )}{" "}
                                days left
                              </div>
                            </div>
                          </div>

                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {challenge.description ||
                              "No description provided."}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                            <div className="flex flex-col">
                              <span className="text-sm text-muted-foreground">
                                Participants
                              </span>
                              <span className="font-medium">
                                {challenge.participants}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-muted-foreground">
                                Target
                              </span>
                              <span className="font-medium">
                                {challenge.targetValue} {challenge.unit}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-muted-foreground">
                                Reward
                              </span>
                              <span className="font-medium">
                                {challenge.points} eko-coins
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm text-muted-foreground">
                                CO₂ Impact
                              </span>
                              <span className="font-medium">
                                {challenge.co2Saved.toFixed(1)} kg
                              </span>
                            </div>
                          </div>

                          <div className="mb-3">
                            <div className="flex justify-between mb-1">
                              <span className="text-sm">Progress</span>
                              <span className="text-sm">
                                {challenge.progress}%
                              </span>
                            </div>
                            <Progress
                              value={challenge.progress}
                              className="h-2"
                            />
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex space-x-1">
                              {challenge.sdgGoals.map((sdgId) => (
                                <SDGIcon
                                  key={sdgId}
                                  goal={sdgId as number}
                                  className="w-6 h-6"
                                  clickable={false}
                                />
                              ))}
                            </div>

                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedChallengeId(challenge.id ?? null);
                                  setEditChallengeDialogOpen(true);
                                }}
                              >
                                <Pencil className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedChallengeId(challenge.id ?? null);
                                  setChallengeDetailDialogOpen(true);
                                }}
                              >
                                View Details
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setNotificationDialogOpen(true);
                                  setNotificationTitle(
                                    `${challenge.title} Update`
                                  );
                                  setNotificationMessage(
                                    `Don't forget to complete your activities for the "${challenge.title}" challenge!`
                                  );
                                }}
                              >
                                <BellRing className="h-4 w-4 mr-1" />
                                Notify
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-red-500 hover:bg-red-500/10"
                                onClick={() => {
                                  setSelectedChallengeId(challenge.id ?? null);
                                  setDeleteDialogOpen(true);
                                }}
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  {challenges.filter((c) => c.status === "active").length ===
                    0 && (
                    <div className="text-center text-muted-foreground py-8">
                      No active challenges. Click "Create New Challenge" to get
                      started.
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Challenge Participation</CardTitle>
                <CardDescription>
                  Number of participants for each challenge
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={challengeParticipationData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                      dataKey="name" 
                      tick={{
                        fontSize: 12,
                        fontWeight: 500,
                        fill: "#374151",
                      }}
                      angle={-45}
                      textAnchor="end"
                    />
                    <YAxis 
                      label={{ value: 'Participants', angle: -90, position: 'insideLeft' }}
                      tick={{
                        fontSize: 12,
                        fontWeight: 500,
                        fill: "#374151",
                      }}
                    />
                    <Tooltip
                      formatter={(value) => [`${value}`, "Participants"]}
                    />
                    <Bar dataKey="participants" fill="#8884d8">
                      {challengeParticipationData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Carbon & ESG Tab */}
        <TabsContent value="carbon" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">
                Carbon Credit & ESG Reporting
              </h3>
              <p className="text-sm text-muted-foreground">
                Track and report carbon reduction metrics and ESG alignment
              </p>
            </div>

            <Button variant="outline" onClick={() => setReportDialogOpen(true)}>
              <Download className="h-4 w-4 mr-2" />
              Generate ESG Report
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Total Carbon Reduction
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold mb-2 text-primary">
                    {totalCO2Saved.toFixed(1)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    kg CO₂ equivalent saved
                  </div>

                  <div className="flex items-center text-sm text-green-500 mt-2">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +31% from last period
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Environmental Equivalence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 pt-2">
                  <div className="flex justify-between items-center border-b pb-2">
                    <div className="flex items-center">
                      <TreePine className="h-5 w-5 mr-2 text-green-500" />
                      <span className="text-sm">Trees Planted</span>
                    </div>
                    <span className="font-medium">
                      {Math.round(totalCO2Saved / 25)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b pb-2">
                    <div className="flex items-center">
                      <Bike className="h-5 w-5 mr-2 text-blue-500" />
                      <span className="text-sm">Car Miles Avoided</span>
                    </div>
                    <span className="font-medium">
                      {Math.round(totalCO2Saved * 2.5)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Battery className="h-5 w-5 mr-2 text-yellow-500" />
                      <span className="text-sm">kWh Energy Saved</span>
                    </div>
                    <span className="font-medium">
                      {Math.round(totalCO2Saved * 1.8)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Eco-Coin Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 pt-2">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Earned from Actions</span>
                      <span className="text-sm">18,540</span>
                    </div>
                    <Progress value={62} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Earned from Challenges</span>
                      <span className="text-sm">7,320</span>
                    </div>
                    <Progress value={24} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Earned from Content</span>
                      <span className="text-sm">4,240</span>
                    </div>
                    <Progress value={14} className="h-2" />
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between text-sm font-medium">
                    <span>Total Eco-Coins</span>
                    <span>30,100</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Carbon Reduction Trend</CardTitle>
                <CardDescription>
                  Monthly carbon footprint reduction (in kg CO₂e)
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { month: "Jan", amount: 1240 },
                      { month: "Feb", amount: 1580 },
                      { month: "Mar", amount: 1890 },
                      { month: "Apr", amount: 2390 },
                      { month: "May", amount: 3120 },
                      { month: "Jun", amount: 3580 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => [
                        `${value} kg CO₂e`,
                        "Carbon Reduction",
                      ]}
                    />
                    <Line
                      type="monotone"
                      dataKey="amount"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={{ r: 6, fill: "#10b981", strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
              <CardFooter>
                <div className="text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 inline text-green-500 mr-1" />
                  Consistently exceeding carbon reduction targets by average of
                  18%
                </div>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>GHG Protocol Alignment</CardTitle>
                <CardDescription>
                  Breakdown of emissions scopes according to the GHG Protocol
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      {
                        name: "Scope 1 (Direct)",
                        reduction: 1250,
                        target: 1000,
                      },
                      {
                        name: "Scope 2 (Indirect)",
                        reduction: 3400,
                        target: 3000,
                      },
                      {
                        name: "Scope 3 (Value Chain)",
                        reduction: 2100,
                        target: 3000,
                      },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="reduction"
                      name="Current Reduction"
                      fill="#10b981"
                    />
                    <Bar
                      dataKey="target"
                      name="Target Reduction"
                      fill="#3b82f6"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
              <CardFooter>
                <Alert>
                  <AlertTitle className="text-sm font-medium flex items-center">
                    <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
                    On track for Scope 1 & 2 targets
                  </AlertTitle>
                  <AlertDescription className="text-xs mt-2">
                    Scope 3 emissions require additional attention to meet 2025
                    institutional carbon reduction goals.
                  </AlertDescription>
                </Alert>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* SDG Alignment Tab */}
        <TabsContent value="sdg" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">
                UN Sustainable Development Goals Alignment
              </h3>
              <p className="text-sm text-muted-foreground">
                Track progress towards SDG-aligned institutional commitments
              </p>
            </div>

            <div className="flex gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by SDG" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All SDGs</SelectItem>
                  {sdgData.map((sdg) => (
                    <SelectItem key={sdg.id} value={sdg.id.toString()}>
                      SDG {sdg.id}: {sdg.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export SDG Report
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>SDG Progress Overview</CardTitle>
              <CardDescription>
                Overall progress toward UN Sustainable Development Goals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-4">
                <div className="text-5xl font-bold text-primary mb-2">
                  {sdgAlignment.toFixed(0)}%
                </div>
                <div className="text-sm text-muted-foreground mb-4">
                  Average progress across all tracked SDGs
                </div>

                <div className="w-full max-w-md">
                  <Progress value={sdgAlignment} className="h-3" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
                {sdgData.map((sdg) => (
                  <Card key={sdg.id} className="overflow-hidden">
                    <div
                      className="h-2"
                      style={{ backgroundColor: getSDGColor(sdg.id) }}
                    ></div>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-8 w-8 flex items-center justify-center rounded-md text-white font-bold"
                          style={{ backgroundColor: getSDGColor(sdg.id) }}
                        >
                          {sdg.id}
                        </div>
                        <CardTitle className="text-base">{sdg.name}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Progress</span>
                          <span className="text-sm">{sdg.progress}%</span>
                        </div>
                        <Progress value={sdg.progress} className="h-2" />

                        <div className="flex justify-between text-sm mt-4">
                          <span>Actions: {sdg.actions}</span>
                          <span>Target: {sdg.goal || 100}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>SDG Action Distribution</CardTitle>
                <CardDescription>
                  How actions map to specific Sustainable Development Goals
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={sdgData.map((sdg) => ({
                      name: `SDG ${sdg.id}`,
                      actions: sdg.actions,
                    }))}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="actions" name="Actions" fill="#8884d8">
                      {sdgData.map((sdg, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={getSDGColor(sdg.id)}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Institutional SDG Commitments</CardTitle>
                <CardDescription>
                  Progress on institutional sustainability commitments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[350px]">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center">
                        <div
                          className="h-5 w-5 flex items-center justify-center rounded-md text-white font-bold mr-2 text-xs"
                          style={{ backgroundColor: getSDGColor(13) }}
                        >
                          13
                        </div>
                        Climate Action Plan
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs">
                            Carbon Neutrality by 2030
                          </span>
                          <span className="text-xs">42%</span>
                        </div>
                        <Progress value={42} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          On track to meet 2025 intermediate target of 50%
                          reduction from baseline.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center">
                        <div
                          className="h-5 w-5 flex items-center justify-center rounded-md text-white font-bold mr-2 text-xs"
                          style={{ backgroundColor: getSDGColor(7) }}
                        >
                          7
                        </div>
                        Clean Energy Transition
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs">
                            100% Renewable Energy by 2028
                          </span>
                          <span className="text-xs">65%</span>
                        </div>
                        <Progress value={65} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          Campus solar project and wind energy contracts exceed
                          expectations.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center">
                        <div
                          className="h-5 w-5 flex items-center justify-center rounded-md text-white font-bold mr-2 text-xs"
                          style={{ backgroundColor: getSDGColor(11) }}
                        >
                          11
                        </div>
                        Sustainable Campus
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs">Zero Waste by 2029</span>
                          <span className="text-xs">38%</span>
                        </div>
                        <Progress value={38} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          Recycling and composting programs show room for
                          improvement.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center">
                        <div
                          className="h-5 w-5 flex items-center justify-center rounded-md text-white font-bold mr-2 text-xs"
                          style={{ backgroundColor: getSDGColor(4) }}
                        >
                          4
                        </div>
                        Sustainability Education
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs">
                            Sustainability in All Curricula by 2026
                          </span>
                          <span className="text-xs">76%</span>
                        </div>
                        <Progress value={76} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          Ahead of schedule with sustainability integrated into
                          most departments.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2 flex items-center">
                        <div
                          className="h-5 w-5 flex items-center justify-center rounded-md text-white font-bold mr-2 text-xs"
                          style={{ backgroundColor: getSDGColor(12) }}
                        >
                          12
                        </div>
                        Responsible Consumption
                      </h4>
                      <div className="space-y-2">
                        <div className="flex justify-between mb-1">
                          <span className="text-xs">
                            Sustainable Procurement at 90% by 2027
                          </span>
                          <span className="text-xs">52%</span>
                        </div>
                        <Progress value={52} className="h-2" />
                        <p className="text-xs text-muted-foreground">
                          Making steady progress with sustainable vendor
                          policies.
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Challenge Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] p-0 border bg-background shadow-lg fixed w-[90vw] max-w-md max-h-[85vh] overflow-y-auto">
          <CreateChallengeForm
            onSubmit={handleCreateChallenge}
            onClose={() => setCreateDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
      {/* Edit Challenge Dialog */}
      <Dialog
        open={editChallengeDialogOpen}
        onOpenChange={setEditChallengeDialogOpen}
      >
        <DialogContent className="top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] p-0 border bg-background shadow-lg fixed w-[90vw] max-w-md max-h-[85vh] overflow-y-auto">
          <EditChallengeForm
            challengeData={
              selectedChallengeId
                ? challenges.find((c) => c.id === selectedChallengeId) || null
                : null
            }
            onSubmit={handleEditChallenge}
            onClose={() => setEditChallengeDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center text-red-600">
              <AlertCircle className="h-5 w-5 mr-2" />
              Confirm Deletion
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete the challenge
              <br />
              This action cannot be undone. All related data will be permanently
              removed.
            </DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700"
              onClick={handleDeleteChallenge}
            >
              Delete Permanently
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog open={errorDialogOpen} onOpenChange={setErrorDialogOpen}>
        <DialogContent className="sm:max-w-md bg-red-50 border border-red-200">
          <DialogHeader>
            <DialogTitle className="text-red-700 flex items-center">
              <X className="h-5 w-5 mr-2" />
              Error
            </DialogTitle>
            <DialogDescription className="text-red-600">
              {errorDialogMessage}
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end mt-4">
            <Button
              variant="destructive"
              onClick={() => setErrorDialogOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Notification Dialog */}
      <Dialog
        open={notificationDialogOpen}
        onOpenChange={setNotificationDialogOpen}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Send Notification</DialogTitle>
            <DialogDescription>
              Send push notifications or email alerts to users about
              sustainability challenges and milestones.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="notification-title">Notification Title</Label>
              <Input
                id="notification-title"
                placeholder="Enter notification title"
                value={notificationTitle}
                onChange={(e) => setNotificationTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notification-message">Message</Label>
              <Textarea
                id="notification-message"
                placeholder="Enter notification message"
                className="min-h-[100px]"
                value={notificationMessage}
                onChange={(e) => setNotificationMessage(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Target Audience</Label>
              <RadioGroup
                defaultValue="all"
                value={notificationTarget}
                onValueChange={setNotificationTarget}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="all" />
                  <Label htmlFor="all">All Users</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="students" />
                  <Label htmlFor="students">Students Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="staff" id="staff" />
                  <Label htmlFor="staff">Staff Only</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Delivery Method</Label>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="push"
                  checked={notificationUsePush}
                  onCheckedChange={(v) => setNotificationUsePush(Boolean(v))}
                />
                <label
                  htmlFor="push"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Push Notification
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="email"
                  checked={notificationUseEmail}
                  onCheckedChange={(v) => setNotificationUseEmail(Boolean(v))}
                />
                <label
                  htmlFor="email"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Email
                </label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setNotificationDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSendNotification}>Send Notification</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Generation Dialog */}
      <ESGReportGenerator
        user={user}
        open={reportDialogOpen}
        onOpenChange={setReportDialogOpen}
      />

      {/* Challenge Detail Dialog */}
      {selectedChallengeId && (
        <Dialog
          open={challengeDetailDialogOpen}
          onOpenChange={() => setChallengeDetailDialogOpen(false)}
        >
          <DialogContent className="max-w-2xl">
            {(() => {
              const challenge = challenges.find(
                (c) => c.id === selectedChallengeId
              );
              if (!challenge) return null;

              return (
                <>
                  <DialogHeader>
                    <DialogTitle>{challenge.title}</DialogTitle>
                    <DialogDescription>
                      Challenge details and participant information
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        Challenge Details
                      </h4>
                      <div className="text-sm space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge className="justify-self-start">
                            {capitalizeFirstLetter(challenge.status)}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            Start Date:
                          </span>
                          <span>
                            {format(
                              new Date(challenge.startDate),
                              "MMM dd, yyyy"
                            )}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            End Date:
                          </span>
                          <span>
                            {format(
                              new Date(challenge.endDate),
                              "MMM dd, yyyy"
                            )}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">Target:</span>
                          <span>
                            {challenge.targetValue} {challenge.unit}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">Reward:</span>
                          <span>{challenge.points} eko-coins</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            CO₂ Impact:
                          </span>
                          <span>{challenge.co2Saved.toFixed(1)} kg</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            Progress:
                          </span>
                          <div className="w-full">
                            <div className="flex justify-between mb-1">
                              <span className="text-xs">
                                {challenge.progress}%
                              </span>
                            </div>
                            <Progress
                              value={challenge.progress}
                              className="h-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        Participation Details
                      </h4>
                      <div className="text-sm space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            Total Participants:
                          </span>
                          <span>{challenge.participants}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            Individual Participants:
                          </span>
                          <span>
                            {Math.floor(challenge.participants * 0.7)}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <span className="text-muted-foreground">
                            Group Participants:
                          </span>
                          <span>
                            {Math.floor(challenge.participants * 0.3)}
                          </span>
                        </div>

                        <div>
                          <span className="text-muted-foreground">
                            Department Engagement:
                          </span>
                          <div className="space-y-2 mt-2">
                            <div className="text-xs text-muted-foreground">
                              Department engagement data coming soon
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="py-4">
                    <h4 className="text-sm font-medium mb-2">SDG Alignment</h4>
                    <div className="flex flex-wrap gap-2">
                      {challenge.sdgGoals.map((sdgId) => (
                        <div
                          key={sdgId}
                          className="flex items-center gap-2 border rounded-full px-3 py-1"
                        >
                          <SDGIcon
                            goal={sdgId as number}
                            className="w-5 h-5"
                            clickable={false}
                          />
                          <span className="text-xs">
                            {sdgData.find((sdg) => sdg.id === sdgId)?.name ||
                              `SDG ${sdgId}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => setSelectedChallengeId(null)}
                    >
                      Close
                    </Button>
                    <Button
                      onClick={() => {
                        setNotificationDialogOpen(true);
                        setSelectedChallengeId(null);
                        setNotificationTitle(`${challenge.title} Update`);
                        setNotificationMessage(
                          `Don't forget to complete your activities for the "${challenge.title}" challenge!`
                        );
                      }}
                    >
                      <BellRing className="h-4 w-4 mr-2" />
                      Notify Participants
                    </Button>
                  </DialogFooter>
                </>
              );
            })()}
          </DialogContent>
        </Dialog>
      )}

      {/* Detail Dialog */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="sm:max-w-[750px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{detailDialogContent.title}</DialogTitle>
            <DialogDescription>
              {detailDialogContent.description}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {detailDialogContent.type === "users" && (
              <div className="space-y-4">
                <div className="flex justify-between mb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-medium">
                      Registered User Data
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      All users registered in the platform
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setDataUploadDialogOpen(true)}
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload User Data
                  </Button>
                </div>

                <div className="border rounded-md">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="text-left p-2 text-xs font-medium">
                          Name
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Email
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Department
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Role
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Actions
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Points
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(detailDialogContent.data as UserEngagement[])
                        .slice(0, 20)
                        .map((user) => (
                          <tr key={user.id} className="border-b">
                            <td className="p-2 text-sm">{user.name}</td>
                            <td className="p-2 text-sm">{user.email}</td>
                            <td className="p-2 text-sm">{user.department}</td>
                            <td className="p-2 text-sm capitalize">
                              {user.role}
                            </td>
                            <td className="p-2 text-sm">{user.actionsCount}</td>
                            <td className="p-2 text-sm">{user.points}</td>
                            <td className="p-2 text-sm">
                              <Badge
                                variant={user.isActive ? "default" : "outline"}
                              >
                                {user.isActive ? "Active" : "Inactive"}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-muted-foreground">
                    Showing 20 of{" "}
                    {(detailDialogContent.data as UserEngagement[]).length}{" "}
                    users
                  </div>
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export User Data
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {detailDialogContent.type === "active-users" && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-medium">Active User Details</h3>
                  <p className="text-sm text-muted-foreground">
                    Users who have been active in the last {userTimeframe}{" "}
                    period
                  </p>
                </div>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-md">Activity Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeUsersData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="students"
                          name="Students"
                          fill="#8884d8"
                        />
                        <Bar dataKey="staff" name="Staff" fill="#82ca9d" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <div className="border rounded-md">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="text-left p-2 text-xs font-medium">
                          Name
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Department
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Role
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Last Active
                        </th>
                        <th className="text-left p-2 text-xs font-medium">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(detailDialogContent.data as UserEngagement[])
                        .slice(0, 10)
                        .map((user) => (
                          <tr key={user.id} className="border-b">
                            <td className="p-2 text-sm">{user.name}</td>
                            <td className="p-2 text-sm">{user.department}</td>
                            <td className="p-2 text-sm capitalize">
                              {user.role}
                            </td>
                            <td className="p-2 text-sm">
                              {format(
                                new Date(user.lastActive),
                                "MMM dd, yyyy"
                              )}
                            </td>
                            <td className="p-2 text-sm">{user.actionsCount}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {detailDialogContent.type === "challenge-participants" && (
              <div className="space-y-4">
                <div className="flex justify-between mb-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-medium">
                      Challenge Participation
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Active challenges and their participants
                    </p>
                  </div>
                </div>

                <ScrollArea className="h-[400px]">
                  <div className="space-y-6">
                    {(detailDialogContent.data as Challenge[]).map(
                      (challenge) => (
                        <Card key={challenge.id} className="mb-4">
                          <CardHeader className="pb-2">
                            <div className="flex justify-between">
                              <div>
                                <CardTitle>{challenge.title}</CardTitle>
                                <CardDescription>
                                  {challenge.description}
                                </CardDescription>
                              </div>
                              <Badge>{challenge.type}</Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                  Participants
                                </p>
                                <p className="text-lg font-medium">
                                  {challenge.participants} users
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                  Progress
                                </p>
                                <Progress
                                  value={challenge.progress}
                                  className="h-2 mt-2"
                                />
                                <p className="text-sm mt-1">
                                  {challenge.progress}% complete
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mt-4">
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                  Target
                                </p>
                                <p className="text-md font-medium">
                                  {challenge.targetValue} {challenge.unit}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                  Days Left
                                </p>
                                <p className="text-md font-medium">
                                  {Math.max(
                                    0,
                                    Math.ceil(
                                      (new Date(challenge.endDate).getTime() -
                                        Date.now()) /
                                        (1000 * 60 * 60 * 24)
                                    )
                                  )}{" "}
                                  days
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground mb-1">
                                  Points
                                </p>
                                <p className="text-md font-medium">
                                  {challenge.points} points
                                </p>
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter className="pt-0">
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                <Users className="h-4 w-4 mr-1" /> View
                                Participants
                              </Button>
                              <Button variant="outline" size="sm">
                                <Pencil className="h-4 w-4 mr-1" /> Edit
                                Challenge
                              </Button>
                            </div>
                          </CardFooter>
                        </Card>
                      )
                    )}
                  </div>
                </ScrollArea>
              </div>
            )}

            {detailDialogContent.type === "carbon-reduction" && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-medium">
                    Carbon Reduction Impact
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Detailed breakdown of carbon reduction by activities
                  </p>
                </div>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-md">
                      CO₂ Reduction Trend
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={carbonReductionData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="co2"
                          name="CO₂ Saved (kg)"
                          stroke="#10b981"
                          strokeWidth={2}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-md">
                        Impact by Action Type
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={actionTypeDistribution}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) =>
                              `${actionTypeLabels[name] || name}: ${(
                                percent * 100
                              ).toFixed(0)}%`
                            }
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {actionTypeDistribution.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={COLORS[index % COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-md">
                        Top Carbon Reducers
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <table className="w-full">
                        <thead>
                          <tr className="text-left text-xs border-b">
                            <th className="font-medium p-2">User</th>
                            <th className="font-medium p-2">Department</th>
                            <th className="font-medium p-2">CO₂ Saved (kg)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[...actions]
                            .sort((a, b) => b.co2Saved - a.co2Saved)
                            .slice(0, 5)
                            .map((action) => (
                              <tr key={action.id} className="border-b">
                                <td className="p-2 text-sm">
                                  {action.userName}
                                </td>
                                <td className="p-2 text-sm">
                                  {action.department}
                                </td>
                                <td className="p-2 text-sm">
                                  {action.co2Saved.toFixed(1)}
                                </td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex justify-between">
                  <div className="text-sm text-muted-foreground">
                    Total CO₂ saved:{" "}
                    <span className="font-medium">
                      {totalCO2Saved.toFixed(1)} kg
                    </span>
                  </div>
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Export Carbon Data
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setReportDialogOpen(true)}
                    >
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                      Generate GHG Report
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button onClick={() => setDetailDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Data Upload Dialog */}
      <Dialog
        open={dataUploadDialogOpen}
        onOpenChange={setDataUploadDialogOpen}
      >
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>Upload Data</DialogTitle>
            <DialogDescription>
              {dataUploadType === "users"
                ? "Upload user registration data from CSV or Excel file."
                : "Upload sustainability action data."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="upload-type" className="text-right">
                Data Type
              </Label>
              <Select value={dataUploadType} onValueChange={setDataUploadType}>
                <SelectTrigger className="col-span-3">
                  <SelectValue placeholder="Select data type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="users">User Registration Data</SelectItem>
                  <SelectItem value="actions">
                    Sustainability Actions
                  </SelectItem>
                  <SelectItem value="departments">Department Data</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">File</Label>
              <div className="col-span-3">
                <Input type="file" accept=".csv,.xlsx,.xls" />
                <p className="text-xs text-muted-foreground mt-1">
                  Supported formats: CSV, Excel (.xlsx, .xls)
                </p>
              </div>
            </div>

            <div className="col-span-full">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="example">
                  <AccordionTrigger>
                    <span className="text-sm">View expected format</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    {dataUploadType === "users" && (
                      <>
                        <p className="text-sm mb-2">
                          Required columns for user data:
                        </p>
                        <code className="text-xs bg-muted p-2 rounded-md block overflow-x-auto whitespace-nowrap">
                          name,email,role,department,isActive
                        </code>
                        <p className="text-xs text-muted-foreground mt-1">
                          Example: "John
                          Doe,john.doe@university.edu,student,Computer
                          Science,true"
                        </p>
                      </>
                    )}

                    {dataUploadType === "actions" && (
                      <>
                        <p className="text-sm mb-2">
                          Required columns for action data:
                        </p>
                        <code className="text-xs bg-muted p-2 rounded-md block overflow-x-auto whitespace-nowrap">
                          userId,userName,type,date,co2Saved,points,department,isVerified
                        </code>
                      </>
                    )}

                    {dataUploadType === "departments" && (
                      <>
                        <p className="text-sm mb-2">
                          Required columns for department data:
                        </p>
                        <code className="text-xs bg-muted p-2 rounded-md block overflow-x-auto whitespace-nowrap">
                          name,usersCount,actionsCount,co2Saved,engagement
                        </code>
                      </>
                    )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDataUploadDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => {
                toast({
                  title: "Data Uploaded! 📊",
                  description: `${
                    dataUploadType === "users"
                      ? "User registration"
                      : dataUploadType === "actions"
                      ? "Sustainability action"
                      : "Department"
                  } data has been successfully imported.`,
                  className: "bg-green-50 border-green-200",
                });
                setDataUploadDialogOpen(false);
              }}
            >
              Upload Data
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
