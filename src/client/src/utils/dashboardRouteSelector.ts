/**
 * Utility function to determine the appropriate dashboard route based on user type
 * Handles both demo users and real users with different data structures
 */

type User = {
  id: string;
  email: string;
  username?: string;
  role?: string;
  institutionType?: string | null;
  institutionId?: string | null;
  isDemo?: boolean;
};

/**
 * Get the appropriate dashboard route based on user type
 * @param user - User object from AuthContext
 * @returns Dashboard route path
 */
export const getDashboardRoute = (user: User | null): string => {
  if (!user) return "/dashboard";
  
  // Use getDashboardRouteByType to handle both frontend and database enum values
  return getDashboardRouteByType(user.institutionType);
};

/**
 * Get dashboard route based on user type string (for backward compatibility)
 * @param userType - User type string (INDIVIDUAL, BUSINESS, GOVERNMENT, EDUCATION, or database enum values)
 * @returns Dashboard route path
 */
export const getDashboardRouteByType = (userType?: string | null): string => {
  if (!userType) return "/dashboard";
  
  switch (userType) {
    // Frontend user types (used by demo users)
    case "INDIVIDUAL":
      return "/indv-dashboard";
    case "BUSINESS":
      return "/bus-dashboard";
    case "GOVERNMENT":
      return "/gov-dashboard";
    case "EDUCATION":
      return "/edu-dashboard";
    
    // Database enum values (from institutionType pgEnum)
    case "NGO":
      return "/indv-dashboard";
    case "COMPANY":
      return "/bus-dashboard";
    case "UNIVERSITY":
      return "/edu-dashboard";
    
    default:
      return "/dashboard";
  }
};

/**
 * Dashboard route mapping for reference
 */
export const DASHBOARD_ROUTES = {
  INDIVIDUAL: "/indv-dashboard",
  BUSINESS: "/bus-dashboard", 
  GOVERNMENT: "/gov-dashboard",
  EDUCATION: "/edu-dashboard",
  DEFAULT: "/dashboard"
} as const;

/**
 * User type mapping for reference
 */
export const USER_TYPES = {
  INDIVIDUAL: "INDIVIDUAL",
  BUSINESS: "BUSINESS",
  GOVERNMENT: "GOVERNMENT", 
  EDUCATION: "EDUCATION"
} as const;
