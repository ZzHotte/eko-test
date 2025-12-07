import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useState, useEffect } from "react";
import { Eye, EyeOff, Lock, ArrowLeft, CheckCircle2, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Password validation schema - matches backend requirements
const passwordSchema = z
  .string()
  .min(8, "At least 8 characters")
  .refine((v) => /[A-Za-z]/.test(v), { message: "Must include a letter" })
  .refine((v) => /\d/.test(v), { message: "Must include a number" })
  .refine((v) => /[^A-Za-z0-9]/.test(v), { message: "Must include a symbol" });

const schema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type Values = z.infer<typeof schema>;

export default function SetPasswordPage() {
  const form = useForm<Values>({ 
    resolver: zodResolver(schema), 
    defaultValues: { 
      currentPassword: "", 
      newPassword: "", 
      confirmPassword: "" 
    } 
  });
  
  const [_, nav] = useLocation();
  const { toast } = useToast();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [hasDefaultPassword, setHasDefaultPassword] = useState(false);
  const [checkingPassword, setCheckingPassword] = useState(true);

  // Check if user has default SSO password
  useEffect(() => {
    const checkDefaultPassword = async () => {
      try {
        const res = await fetch('/api/auth/check-default-password', {
          credentials: 'include',
        });
        
        if (res.ok) {
          const data = await res.json();
          setHasDefaultPassword(data.hasDefaultPassword);
        }
      } catch (error) {
        console.error('Error checking default password:', error);
      } finally {
        setCheckingPassword(false);
      }
    };
    
    checkDefaultPassword();
  }, []);

  // Watch new password for strength indicator
  const newPassword = form.watch("newPassword");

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

  const strength = getPasswordStrength(newPassword);

  const onSubmit = async (values: Values) => {
    setIsLoading(true);
    
    try {
      const res = await fetch(`/api/auth/set-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ 
          currentPassword: values.currentPassword,
          newPassword: values.newPassword 
        })
      });
      
      if (res.ok) {
        setSuccess(true);
        toast({
          title: "Password updated",
          description: "Your password has been successfully updated.",
        });
        
        // Redirect to account settings after 2 seconds
        setTimeout(() => {
          nav("/account-settings");
        }, 2000);
      } else {
        const data = await res.json().catch(() => ({}));
        
        if (res.status === 401) {
          toast({
            title: "Incorrect password",
            description: "Your current password is incorrect. Please try again.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Error",
            description: data.error || "Failed to update password. Please try again.",
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error("Set password error:", error);
      toast({
        title: "Network error",
        description: "Unable to connect to the server. Please check your internet connection.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold">Password Updated!</h2>
              <p className="text-muted-foreground">
                Your password has been successfully updated. Redirecting to account settings...
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => nav("/account-settings")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </div>
          <CardTitle className="text-center flex items-center justify-center gap-2">
            <Lock className="h-6 w-6" />
            Set Password
          </CardTitle>
          <CardDescription className="text-center">
            Update your account password
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* SSO Default Password Alert */}
          {!checkingPassword && hasDefaultPassword && (
            <Alert className="bg-blue-50 border-blue-200">
              <Info className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                <strong>SSO Account Notice:</strong> Your account was created via Google SSO. 
                Your current default password is: <code className="bg-blue-100 px-2 py-0.5 rounded font-mono">Abcde1!</code>
                <br />
                Please use this as your current password to set a new one.
              </AlertDescription>
            </Alert>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* Current Password */}
              <FormField name="currentPassword" render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showCurrentPassword ? "text" : "password"} 
                        autoComplete="current-password" 
                        placeholder="Enter current password" 
                        className="pl-9 pr-9"
                        disabled={isLoading}
                        {...field} 
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        disabled={isLoading}
                      >
                        {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              
              {/* New Password */}
              <FormField name="newPassword" render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showNewPassword ? "text" : "password"} 
                        autoComplete="new-password" 
                        placeholder="Enter new password" 
                        className="pl-9 pr-9"
                        disabled={isLoading}
                        {...field} 
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        disabled={isLoading}
                      >
                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>

                  {/* Password Strength Indicator */}
                  {newPassword && strength && (
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div className={`h-2 rounded-full transition-all duration-300 ${strength.color} ${strength.width}`} />
                        </div>
                        <span className="text-xs text-muted-foreground min-w-16">{strength.label}</span>
                      </div>
                      <div className="space-y-1">
                        <div className={`flex items-center space-x-2 text-xs ${newPassword.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{newPassword.length >= 8 ? '✓' : '✗'}</span>
                          <span>At least 8 characters</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/[A-Za-z]/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/[A-Za-z]/.test(newPassword) ? '✓' : '✗'}</span>
                          <span>Contains a letter</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/\d/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/\d/.test(newPassword) ? '✓' : '✗'}</span>
                          <span>Contains a number</span>
                        </div>
                        <div className={`flex items-center space-x-2 text-xs ${/[^A-Za-z0-9]/.test(newPassword) ? 'text-green-600' : 'text-gray-500'}`}>
                          <span>{/[^A-Za-z0-9]/.test(newPassword) ? '✓' : '✗'}</span>
                          <span>Contains a symbol</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <FormMessage />
                </FormItem>
              )} />

              {/* Confirm Password */}
              <FormField name="confirmPassword" render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm New Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        type={showConfirmPassword ? "text" : "password"} 
                        autoComplete="new-password" 
                        placeholder="Confirm new password" 
                        className="pl-9 pr-9"
                        disabled={isLoading}
                        {...field} 
                      />
                      <button
                        type="button"
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Updating password..." : "Update Password"}
              </Button>
            </form>
          </Form>

          <p className="text-sm text-center text-muted-foreground">
            <Link href="/account-settings" className="text-primary hover:underline">Cancel and return to settings</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

