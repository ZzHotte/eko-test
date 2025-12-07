import React from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState, useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import { getDashboardRouteByType } from "@/utils/dashboardRouteSelector";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 chars"),
  remember: z.boolean().optional().default(false)
});
type FormValues = z.infer<typeof schema>;

export default function LoginPage() {
  const [_, nav] = useLocation();
  const [show, setShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const { setUser } = useContext(AuthContext);
  
  // SSO success is handled by AuthContext when it detects token in URL
  
  const form = useForm<FormValues>({ 
    resolver: zodResolver(schema), 
    defaultValues: { email: "", password: "", remember: false } 
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setErrorMessage(null);
    setWarningMessage(null);
    try {
      console.log('Making login request...');
      const res = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(values)
      });


      if (res.ok) {
        const data = await res.json().catch(() => ({}));

        localStorage.removeItem('demoUser');
        
        // Update user state immediately after successful login
        if (data.user) {
          setUser(data.user);
          
          // Use setTimeout to ensure state update is processed
          setTimeout(() => {
            const userType = data.user.institutionType;
            const dashboardRoute = getDashboardRouteByType(userType);
            nav(dashboardRoute);
          }, 100);
        } else {
          // If user data is not in response, fetch it
          try {
            const userRes = await fetch(`/api/auth/me`, {
              credentials: "include",
              headers: {
                'Content-Type': 'application/json',
              }
            });
            if (userRes.ok) {
              const userData = await userRes.json();
              setUser(userData);
              // Redirect to appropriate dashboard based on user type
              const userType = userData.institutionType;
              const dashboardRoute = getDashboardRouteByType(userType);
              nav(dashboardRoute);
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
          }
        }
        return;
      } else {
        const data = await res.json().catch(() => ({}));
        
        // Handle specific error cases first
        if (res.status === 404 || data?.code === "USER_NOT_FOUND") {
          // User doesn't exist - suggest signing up
          setErrorMessage("notfound");
        } else if (res.status === 423 || (data?.error && data.error.toLowerCase().includes('locked'))) {
          setErrorMessage("ratelimit");
          if (data.warning) {
            setWarningMessage(data.warning);
          }
        } else if (res.status === 401) {
          setErrorMessage("credentials");
          if (data.warning) {
            setWarningMessage(data.warning);
          }
        } else if (res.status === 429) {
          setErrorMessage("ratelimit");
        } else {
          setErrorMessage("general");
          console.error("Login failed:", data?.error || "Invalid credentials");
        }
      }
    } catch (error) {
      console.error("Network error:", error);
      setErrorMessage("network");
    } finally {
      setIsLoading(false);
    }
  };

  const sso = (p: "google") => {
    window.location.href = `/api/auth/sso/${p}`;
  };

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Welcome back</CardTitle>
          <CardDescription className="text-center">Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* SSO */}
          <Button 
            variant="outline" 
            className="w-full" 
            onClick={() => sso("google")}
            disabled={isLoading}
          >
            Continue with Google
          </Button>

          {/* Warning Message Display */}
          {warningMessage && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 text-sm font-medium">⚠</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-orange-800">Security Warning</h4>
                  <p className="text-sm text-orange-700 mt-1">
                    {warningMessage}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message Display */}
          {errorMessage === "notfound" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-medium">!</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-blue-800">Account Not Found</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    No account exists with this email address. 
                  </p>
                  <Button 
                    variant="link" 
                    className="text-blue-600 hover:text-blue-800 p-0 h-auto font-medium"
                    onClick={() => nav("/signup")}
                  >
                    Create an account →
                  </Button>
                </div>
              </div>
            </div>
          )}

          {errorMessage === "credentials" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-medium">✗</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-red-800">Invalid Credentials</h4>
                  <p className="text-sm text-red-700 mt-1">
                    The email or password you entered is incorrect. Please try again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorMessage === "ratelimit" && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 text-sm font-medium">⚠</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-yellow-800">Too Many Attempts</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Please wait a moment before trying to log in again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorMessage === "network" && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center">
                    <span className="text-yellow-600 text-sm font-medium">⚠</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-yellow-800">Connection Issue</h4>
                  <p className="text-sm text-yellow-700 mt-1">
                    Unable to connect to the server. Please check your internet connection and try again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorMessage === "general" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-medium">✗</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-red-800">Login Failed</h4>
                  <p className="text-sm text-red-700 mt-1">
                    Unable to sign in. Please try again or contact support.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-4">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <Separator className="flex-1" />
          </div>

          {/* Password form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type="email" 
                        autoComplete="email" 
                        className="pl-9" 
                        placeholder="you@example.com"
                        disabled={isLoading}
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={show ? "text" : "password"} 
                        className="pl-9 pr-9" 
                        autoComplete="current-password" 
                        placeholder="••••••••"
                        disabled={isLoading}
                        {...field} 
                      />
                      <button 
                        type="button" 
                        aria-label={show ? "Hide password" : "Show password"} 
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShow(s => !s)}
                        disabled={isLoading}
                      >
                        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  
                  <div className="flex items-center justify-between mt-1">
                    <FormField name="remember" render={({ field }) => (
                      <label className="flex items-center gap-2">
                        <Checkbox 
                          checked={field.value} 
                          onCheckedChange={v => field.onChange(Boolean(v))}
                          disabled={isLoading}
                        />
                        <span className="text-sm">Remember device</span>
                      </label>
                    )} />
                    <Link href="/forgot" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <FormMessage />
                </FormItem>
              )} />

              <Button 
                type="submit" 
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </Form>
        </CardContent>
        
        <div className="px-6 pb-6">
          <p className="text-sm text-center text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
}