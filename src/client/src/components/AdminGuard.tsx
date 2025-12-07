import React from "react";
import { useLocation } from "wouter";
import { AuthContext } from "@/context/AuthContext";


export default function AdminGuard({ children }: { children: React.ReactNode }) {
const { user, loading } = React.useContext(AuthContext);
const [location, nav] = useLocation();


React.useEffect(() => {
// Only redirect if user is on an admin route and not an admin
if (!loading && user && user.role !== "ADMIN" && location.startsWith("/admin")) {
  nav("/dashboard");
}
}, [user, loading, nav, location]);


if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking admin access…</div>;
if (!user || user.role !== "ADMIN") return null; // redirecting
return <>{children}</>;
}