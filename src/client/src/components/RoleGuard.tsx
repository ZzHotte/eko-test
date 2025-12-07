import React from "react";
import { useLocation } from "wouter";
import { AuthContext } from "@/context/AuthContext";

export default function RoleGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = React.useContext(AuthContext);
  const [location, nav] = useLocation();

  React.useEffect(() => {
    // Only redirect if user is on a role-protected page and has UNASSIGNED role
    if (!loading && user && user.role === "UNASSIGNED") {
      // Check if user is on a role-protected page
      const roleProtectedPaths = ['/dashboard', '/education'];
      if (roleProtectedPaths.some(path => location.startsWith(path))) {
        console.log("User has UNASSIGNED role and is on role-protected page, redirecting to contact-admin");
        nav("/contact-admin");
      }
    }
  }, [user, loading, nav, location]);

  if (loading) {
    return <div className="p-6 text-sm text-muted-foreground">Checking role assignment...</div>;
  }

  // If user is not logged in, let AuthGuard handle it
  if (!user) {
    return null;
  }

  // If user has UNASSIGNED role, redirect to contact-admin
  if (user.role === "UNASSIGNED") {
    return null; // Will redirect via useEffect
  }

  return <>{children}</>;
}
