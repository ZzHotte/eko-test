import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { type User } from "@shared/schema";
import { EducationDashboard } from "./dashboard/EducationDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TopNav } from "@/components/top-nav";

// Mock user ID for demo
const MOCK_USER_ID = 1;

// Demo organization data for education dashboard
const MOCK_ORGANIZATION = {
  id: 1,
  name: "University of Sustainability",
  type: "EDUCATION",
  totalUsers: 3500,
  totalChallenges: 12,
  carbonReduction: 8760
};

export default function Dashboard() {
  // Get user data
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/users", MOCK_USER_ID],
  });
  
  // Default tab is 'education' for schools and universities
  const [activeTab, setActiveTab] = useState("education");
  
  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading dashboard...</h2>
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  // Create an enhanced user object with organization data for the education dashboard
  const enhancedUser = {
    ...user,
    organizationName: user.organizationName || "University of Sustainability",
    organizationType: "EDUCATION"
  };

  // For the education dashboard demo, always show the education dashboard
  return (
    <>
      <TopNav />
      <div className="container mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="education">Education Dashboard</TabsTrigger>
          </TabsList>
          
          <TabsContent value="education">
            <EducationDashboard user={enhancedUser} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}