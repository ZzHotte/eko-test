import { useQuery } from "@tanstack/react-query";
import { useState, useContext } from "react";
import { type User } from "@shared/schema";
import { GovernmentDashboard as GovernmentDashboardComponent } from "./dashboard/GovernmentDashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TopNav } from "@/components/top-nav";
import { AuthContext } from "@/context/AuthContext";

const MOCK_USER_ID = 1;

export default function GovernmentDashboard() {
  const { user: authUser, loading: authLoading } = useContext(AuthContext);
  
  const { data: apiUser, isLoading: apiLoading } = useQuery<User>({
    queryKey: ["/api/users", authUser?.id || MOCK_USER_ID],
    enabled: !!authUser?.id || !authLoading, // Only fetch if we have a user ID or auth is done loading
  });
  
  const [activeTab, setActiveTab] = useState("education");
  
  const user = authUser || apiUser;
  const isLoading = authLoading || apiLoading;
  
  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Loading government dashboard...</h2>
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  // Create an enhanced user object with organization data for the government dashboard
  const enhancedUser = {
    ...user,
    organizationName: (user as any).organizationName || "Urban Green Vision",
    organizationType: "GOVERNMENT"
  };

  return (
    <>
      <TopNav />
      <div className="container mx-auto">
        <GovernmentDashboardComponent user={enhancedUser as any} />
      </div>
    </>
  );
}
