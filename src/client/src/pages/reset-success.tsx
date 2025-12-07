// client/src/pages/reset-success.tsx
import { Link } from "wouter";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Mail, Clock, RefreshCw } from "lucide-react";
import { useMemo } from "react";

export default function ResetSuccessPage() {
  // Get email from URL search params
  const email = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('email') || '';
  }, []);

  return (
    <div className="min-h-screen grid place-items-center bg-muted/20 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle className="text-green-600">Reset Link Sent</CardTitle>
          <CardDescription>
            Check your email for password reset instructions.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Mail className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-800">Email Sent Successfully</h4>
                <p className="text-sm text-green-700 mt-1">
                  We've sent a password reset link to{' '}
                  {email ? (
                    <strong>{email}</strong>
                  ) : (
                    <span>your registered email address</span>
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-800">Link Expires Soon</h4>
                <p className="text-sm text-blue-700 mt-1">
                  The reset link is valid for <strong>1 hour</strong>. 
                  Please check your email and follow the instructions.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-medium text-gray-900">Next steps:</h5>
            <ol className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium mt-0.5">1</span>
                <span>Check your email inbox (and spam folder)</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium mt-0.5">2</span>
                <span>Click the password reset link in the email</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-600 rounded-full text-xs font-medium mt-0.5">3</span>
                <span>Create a new secure password</span>
              </li>
            </ol>
          </div>

          <div className="flex flex-col space-y-2 pt-4">
            <Button asChild variant="default" className="w-full">
              <Link href="/login">Back to Login</Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/forgot">
                <RefreshCw className="h-4 w-4 mr-2" />
                Send Another Link
              </Link>
            </Button>
          </div>

          <div className="text-center pt-2">
            <p className="text-xs text-muted-foreground">
              Didn't receive the email?{' '}
              <Link href="/contact" className="text-primary hover:underline">
                Contact Support
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}