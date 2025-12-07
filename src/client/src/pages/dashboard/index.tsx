import { useUser } from "@/context/UserContext";
import { USER_TYPES } from "@shared/schema";
import { IndividualDashboard } from "./IndividualDashboard";
import { BusinessDashboard } from "./BusinessDashboard";
import { GovernmentDashboard } from "./GovernmentDashboard";
import { EducationDashboard } from "./EducationDashboard";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { user, isLoading, error } = useUser();

  if (isLoading) {
    return (
      <div className="p-8 space-y-4">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-xl font-semibold text-red-500 mb-2">Unable to load dashboard</h2>
          <p className="text-gray-600">
            {error.message === "Failed to fetch" 
              ? "There was a problem connecting to the server. Please try again." 
              : "There was a problem loading your dashboard. Please try again later."}
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-8">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-xl font-semibold mb-2">Please log in</h2>
          <p className="text-gray-600">You need to be logged in to view your dashboard</p>
        </div>
      </div>
    );
  }

  // Render different dashboard based on user type
  switch (user.userType) {
    case USER_TYPES.INDIVIDUAL:
      return <IndividualDashboard user={user} />;
    case USER_TYPES.BUSINESS:
      return <BusinessDashboard user={user} />;
    case USER_TYPES.GOVERNMENT:
      return <GovernmentDashboard user={user} />;
    case USER_TYPES.EDUCATION:
      return <EducationDashboard user={user} />;
    default:
      return (
        <div className="p-8">
          <div className="max-w-md mx-auto text-center">
            <h2 className="text-xl font-semibold mb-2">Account setup needed</h2>
            <p className="text-gray-600">Please complete your account setup to access your dashboard</p>
          </div>
        </div>
      );
  }
}