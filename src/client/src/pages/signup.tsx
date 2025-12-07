import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { useContext, useState } from "react";
import { AuthContext } from "@/context/AuthContext";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { getDashboardRouteByType } from "@/utils/dashboardRouteSelector";

// Updated password schema to match backend requirements
const passwordSchema = z
  .string()
  .min(8, "At least 8 characters")
  .refine((v) => /[A-Za-z]/.test(v), { message: "Must include a letter" })
  .refine((v) => /\d/.test(v), { message: "Must include a number" })
  .refine((v) => /[^A-Za-z0-9]/.test(v), { message: "Must include a symbol" });

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: passwordSchema,
  agree: z.boolean(),
}).refine((data) => data.agree === true, {
  message: "Please accept Terms",
  path: ["agree"],
});

type Values = z.infer<typeof schema>;

export default function SignupPage() {
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { email: "", password: "", agree: false } });
  const [_, nav] = useLocation();
  const { setUser } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Watch password for strength indicator
  const password = form.watch("password");

  // Password strength calculation
  const getPasswordStrength = (pwd: string) => {
    if (!pwd) return null;
    const checks = [
      pwd.length >= 8,
      /[A-Za-z]/.test(pwd),
      /\d/.test(pwd),
      /[^A-Za-z0-9]/.test(pwd)
    ];
    const score = checks.filter(Boolean).length;
    
    if (score === 4) return { label: 'Strong', color: 'bg-green-500', width: 'w-full' };
    if (score === 3) return { label: 'Good', color: 'bg-yellow-500', width: 'w-3/4' };
    if (score === 2) return { label: 'Weak', color: 'bg-orange-500', width: 'w-1/2' };
    return { label: 'Very weak', color: 'bg-red-500', width: 'w-1/4' };
  };

  const strength = getPasswordStrength(password);

  const onSubmit = async (values: Values) => {
    setIsLoading(true);
    setErrorMessage(""); // Clear any previous errors
    
    try {
      console.log('Making registration request...');
      const res = await fetch(`/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: values.email, password: values.password })
      });
      
      console.log('Response status:', res.status);
      
      if (res.ok) {
        // Email+Password registration: No automatic institution assignment
        localStorage.removeItem('demoUser');
        
        const me = await fetch(`/api/auth/me`, { credentials: "include" });
        if (me.ok) {
          const userData = await me.json();
          setUser(userData);
          // Redirect to appropriate dashboard based on user type
          const userType = userData?.institutionType;
          const dashboardRoute = getDashboardRouteByType(userType);
          return nav(dashboardRoute);
        }
        return nav("/dashboard");
      } else {
        const data = await res.json().catch(() => ({}));
        console.log('Error response:', data);
        
        // Check for duplicate email
        if (res.status === 409 || (data?.code === "DUPLICATE_EMAIL") || (data?.error && data.error.toLowerCase().includes('already exists'))) {
          console.log('Setting duplicate error');
          setErrorMessage("duplicate");
        } else {
          console.log('Setting registration error');
          setErrorMessage("registration");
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
    window.location.href = `/api/auth/sso/${p}?mode=signup`;
  };

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Create your account</CardTitle>
          <CardDescription className="text-center">Sign up with email or SSO</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button variant="outline" className="w-full" onClick={() => sso("google")} disabled={isLoading}>
            Continue with Google
          </Button>

          {/* Error Message Display */}
          {errorMessage === "duplicate" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-medium">!</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-blue-800">Account Already Exists</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    An account with this email already exists. 
                  </p>
                  <Button 
                    variant="link" 
                    className="text-blue-600 hover:text-blue-800 p-0 h-auto font-medium"
                    onClick={() => nav("/login")}
                  >
                    Go to login page →
                  </Button>
                </div>
              </div>
            </div>
          )}

          {errorMessage === "registration" && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-red-600 text-sm font-medium">✗</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-red-800">Registration Failed</h4>
                  <p className="text-sm text-red-700 mt-1">
                    Unable to create your account. Please try again or contact support.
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

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input type="email" autoComplete="email" placeholder="you@example.com" className="pl-9" disabled={isLoading} {...field} />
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
                        type={showPassword ? "text" : "password"} 
                        autoComplete="new-password" 
                        placeholder="••••••••" 
                        className="pl-9 pr-9"
                        disabled={isLoading}
                        {...field} 
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>

                  {/* Password Strength Indicator */}
                  {password && strength && (
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full transition-all duration-300 ${strength.color} ${strength.width}`} />
                        </div>
                        <span className="text-xs text-muted-foreground min-w-16">{strength.label}</span>
                      </div>
                      <div className="space-y-1">
                        <div className={`flex items-center space-x-2 text-xs ${password.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{password.length >= 8 ? '✓' : '✗'}</span>
                          <span>At least 8 characters</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/[A-Za-z]/.test(password) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/[A-Za-z]/.test(password) ? '✓' : '✗'}</span>
                          <span>Contains a letter</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/\d/.test(password) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/\d/.test(password) ? '✓' : '✗'}</span>
                          <span>Contains a number</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/[^A-Za-z0-9]/.test(password) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/[^A-Za-z0-9]/.test(password) ? '✓' : '✗'}</span>
                          <span>Contains a symbol</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <FormMessage />
                </FormItem>
              )} />
              
              <FormField name="agree" render={({ field }) => (
                <FormItem>
                  <label className="flex items-center gap-2">
                    <Checkbox checked={field.value} onCheckedChange={v => field.onChange(Boolean(v))} disabled={isLoading} />
                    <span className="text-sm">
                      I agree to the <Link href="/terms" className="underline">Terms</Link> & <Link href="/privacy" className="underline">Privacy</Link>
                    </span>
                  </label>
                  <FormMessage />
                </FormItem>
              )} />
              
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>
          </Form>

          <p className="text-sm text-center text-muted-foreground">
            Already have an account? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}