import React, { useContext, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, ArrowLeft, UserCheck, Building, Shield, HelpCircle, Send, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { AuthContext } from "@/context/AuthContext";
import { useToast } from "@/hooks/use-toast";

export default function ContactAdmin() {
  const [, navigate] = useLocation();
  const { user } = useContext(AuthContext);
  const { toast } = useToast();
  
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Determine user status and content to display
  const needsRoleAssignment = user?.role === 'UNASSIGNED' || !user?.institutionId;
  const hasAssignedRole = user?.role && user.role !== 'UNASSIGNED' && user.institutionId;

  // Auto-fill subject for role assignment requests
  React.useEffect(() => {
    if (needsRoleAssignment) {
      const username = user?.username || 'User';
      setSubject(`Role Assignment Required - ${username}`);
    }
  }, [needsRoleAssignment, user?.username]);

  const handleGoBack = () => {
    navigate("/");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast({
        title: "Please fill in the message",
        description: "Message is required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      const apiUrl = `/api/contact-admin`;
      
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          subject: subject.trim(),
          message: message.trim(),
          userEmail: user?.email || 'Unknown',
          userName: user?.username || 'User'
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        toast({
          title: "Message sent successfully!",
          description: data.message,
        });
        setSubject("");
        setMessage("");
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Failed to send message",
        description: error instanceof Error ? error.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-6">
            <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
              needsRoleAssignment ? 'bg-amber-100' : 'bg-blue-100'
            }`}>
              {needsRoleAssignment ? (
                <UserCheck className="h-8 w-8 text-amber-600" />
              ) : (
                <HelpCircle className="h-8 w-8 text-blue-600" />
              )}
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              {needsRoleAssignment ? 'Role Assignment Required' : 'Contact Support'}
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-2">
              {needsRoleAssignment 
                ? 'Your account must be assigned a specific role in order to access certain platform features and permissions.'
                : 'Need help with your account? Our support team is here to assist you.'
              }
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {needsRoleAssignment ? (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-blue-900 mb-2">Why do I need a role?</h3>
                      <p className="text-blue-800 text-sm">
                        Roles determine what features and data you can access on the EkoEarn platform. 
                        This ensures proper security and appropriate access levels for different user types.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Building className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-green-900 mb-2">Available Roles</h3>
                      <ul className="text-green-800 text-sm space-y-1">
                        <li>• <strong>Student:</strong> Access to educational content and eco-activities</li>
                        <li>• <strong>Staff:</strong> Manage institutional programs and students</li>
                        <li>• <strong>Citizen:</strong> Participate in community eco-initiatives</li>
                        <li>• <strong>Admin:</strong> Full platform administration access</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <HelpCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">How can we help?</h3>
                    <p className="text-blue-800 text-sm">
                      Our support team can assist you with technical issues, account questions, 
                      feature requests, or any other concerns you may have about the platform.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-green-900 mb-2">Message Sent Successfully!</h3>
                  <p className="text-green-700 text-sm mb-4">
                    Your message has been sent to our administrators. You will receive a response soon.
                  </p>
                  <Button 
                    onClick={() => setIsSubmitted(false)}
                    variant="outline"
                    className="text-green-700 border-green-300 hover:bg-green-100"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      {needsRoleAssignment ? 'Contact Administrator' : 'Contact Support Team'}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {needsRoleAssignment 
                        ? 'Please provide details about your role assignment request.'
                        : 'Please describe your issue and we will assist you.'
                      }
                    </p>
                    
                    <div className="space-y-3">
                      {/* Only show subject field for non-role assignment requests */}
                      {!needsRoleAssignment && (
                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                            Subject
                          </label>
                          <Input
                            id="subject"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Technical Support Request"
                            className="w-full"
                            required
                          />
                        </div>
                      )}
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                          Message
                        </label>
                        <Textarea
                          id="message"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={needsRoleAssignment 
                            ? "Please provide your name, institution, and the role you need assigned..."
                            : "Please describe your issue in detail..."
                          }
                          rows={4}
                          className="w-full"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end mt-4">
                      <Button 
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            <div className="flex justify-center pt-4">
              <Button 
                variant="outline" 
                onClick={handleGoBack}
                className="text-gray-600 hover:text-gray-800"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}