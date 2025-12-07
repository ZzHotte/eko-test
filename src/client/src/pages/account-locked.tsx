// client/src/pages/account-locked.tsx
import { Link } from "wouter";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Clock, Mail } from "lucide-react";
import { useSearchParams } from "wouter";

export default function AccountLockedPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') || '';
  const lockoutTime = searchParams.get('lockoutTime') || '30 minutes';

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
            <Shield className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-red-600">Account Temporarily Locked</CardTitle>
          <CardDescription>
            Your account has been locked due to multiple failed login attempts.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-800">Security Lockout Active</h4>
                <p className="text-sm text-red-700 mt-1">
                  For security reasons, your account will be locked for {lockoutTime}. 
                  Please wait before attempting to log in again.
                </p>
              </div>
            </div>
          </div>

          {email && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800">Email Alert Sent</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    We've sent a security alert to <strong>{email}</strong> notifying you of this lockout.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3 pt-4">
            <h5 className="font-medium text-gray-900">What you can do:</h5>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                <span>Wait for the lockout period to expire</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                <span>Reset your password if you've forgotten it</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                <span>Contact support if you believe this is an error</span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col space-y-2 pt-4">
            <Button asChild variant="default" className="w-full">
              <Link href="/forgot">Reset Password</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login">Back to Login</Link>
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Need help? <Link href="/contact" className="text-primary hover:underline">Contact Support</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}