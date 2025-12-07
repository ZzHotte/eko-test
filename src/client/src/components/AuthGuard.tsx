import React from "react";
import { useLocation } from "wouter";
import { AuthContext } from "@/context/AuthContext";


export default function AuthGuard({ children }: { children: React.ReactNode }) {
const { user, loading } = React.useContext(AuthContext);
const [_, nav] = useLocation();


React.useEffect(() => {
if (!loading && !user) nav("/login");
}, [user, loading, nav]);


if (loading) return <div className="p-6 text-sm text-muted-foreground">Checking session…</div>;
if (!user) return null; // redirecting
return <>{children}</>;
}