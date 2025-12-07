import { useEffect, useMemo, useState } from "react";
import { useLocation, Link } from "wouter";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Eye, EyeOff, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PasswordStrengthMeter } from "@/components/password-strength-meter";

const passwordSchema = z
  .string()
  .min(8, "At least 8 characters")
  .refine((v) => /[A-Za-z]/.test(v), { message: "Must include a letter" })
  .refine((v) => /\d/.test(v), { message: "Must include a number" })
  .refine((v) => /[^A-Za-z0-9]/.test(v), { message: "Must include a symbol" });

const schema = z
  .object({
    password: passwordSchema,
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });

type Values = z.infer<typeof schema>;

export default function ResetPage() {
  const [_, nav] = useLocation();
  const { toast } = useToast();
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);

  const token = useMemo(() => new URLSearchParams(window.location.search).get("token"), []);

  useEffect(() => {
    if (!token) nav("/forgot");
  }, [token, nav]);

  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { password: "", confirm: "" },
  });

  const pwd = form.watch("password"); 

  const onSubmit = async (v: Values) => {
    try {
      const res = await fetch(`/api/auth/reset`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password: v.password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Reset failed");
      }
      toast({ title: "Password updated", description: "You can sign in with your new password." });
      nav("/login");
    } catch (e: any) {
      toast({ title: "Reset failed", description: String(e.message || e), variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">Set a new password</CardTitle>
          <CardDescription className="text-center">Your reset link is valid for 1 hour.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                name="password"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type={showA ? "text" : "password"}
                          autoComplete="new-password"
                          className="pl-9 pr-9"
                          placeholder="••••••••"
                          {...field}
                        />
                        <button
                          type="button"
                          aria-label={showA ? "Hide" : "Show"}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground"
                          onClick={() => setShowA((s) => !s)}
                        >
                          {showA ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </FormControl>

                    <div className="mt-2">
                      <PasswordStrengthMeter value={pwd || ""} />
                    </div>

                    <p className="text-xs text-muted-foreground">
                      Must be 8+ chars and include letters, numbers & symbols.
                    </p>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                name="confirm"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type={showB ? "text" : "password"}
                          autoComplete="new-password"
                          className="pl-9 pr-9"
                          placeholder="••••••••"
                          {...field}
                        />
                        <button
                          type="button"
                          aria-label={showB ? "Hide" : "Show"}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground"
                          onClick={() => setShowB((s) => !s)}
                        >
                          {showB ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">Update password</Button>

              <p className="text-xs text-muted-foreground text-center">
                Don’t have a reset link? <Link href="/forgot" className="underline">Request here</Link>.
              </p>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
