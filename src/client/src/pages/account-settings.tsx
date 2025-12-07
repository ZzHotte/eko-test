// client/src/pages/account-settings.tsx
import { useContext, useState } from "react";
import { useLocation } from "wouter";
import { AuthContext } from "@/context/AuthContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, Mail, Shield, Building, MessageCircle, ArrowLeft, Settings, Users, BarChart3, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function AccountSettings() {
  const { user } = useContext(AuthContext);
  const [, setLocation] = useLocation();
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  if (!user) {
    return null;
  }

  // Type assertion to include institutionName
  const userWithInstitution = user as typeof user & { institutionName?: string | null };

  const handleContactAdmin = () => {
    setLocation("/contact-admin");
  };

  const handleBack = () => {
    window.history.back();
  };

  const getRoleDisplayName = (role: string) => {
    const roleMap: { [key: string]: string } = {
      'ADMIN': 'Administrator',
      'STAFF': 'Staff Member',
      'STUDENT': 'Student',
      'CITIZEN': 'Citizen',
      'UNASSIGNED': 'Unassigned'
    };
    return roleMap[role] || role;
  };

  const getInstitutionTypeDisplayName = (type: string) => {
    const typeMap: { [key: string]: string } = {
      'GOVERNMENT': 'Government',
      'UNIVERSITY': 'University',
      'COMPANY': 'Company',
      'NGO': 'NGO'
    };
    return typeMap[type] || type;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      {/* Header */}
      <div className="w-full bg-white/80 backdrop-blur-sm border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-screen-xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-600 hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <User className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 text-transparent bg-clip-text">
                  Account Settings
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Profile Overview Card */}
          <Card className="bg-white/50 backdrop-blur border-primary/10 shadow-lg">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2 text-xl">
                <User className="h-6 w-6 text-primary" />
                Profile Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-blue-50 to-green-50 p-4 rounded-lg border border-primary/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Mail className="h-5 w-5 text-blue-600" />
                    </div>
                    <span className="font-medium text-gray-700">Email Address</span>
                  </div>
                  <p className="text-gray-600 font-mono text-sm">{user.email}</p>
                </motion.div>

                {/* Role */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-green-50 to-blue-50 p-4 rounded-lg border border-primary/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Shield className="h-5 w-5 text-green-600" />
                    </div>
                    <span className="font-medium text-gray-700">Role</span>
                  </div>
                  <p className="text-gray-600 font-medium">{getRoleDisplayName(user.role || 'UNASSIGNED')}</p>
                </motion.div>

                {/* Institution Type */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-primary/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <Building className="h-5 w-5 text-purple-600" />
                    </div>
                    <span className="font-medium text-gray-700">Institution Type</span>
                  </div>
                  <p className="text-gray-600 font-medium">
                    {user.institutionType ? getInstitutionTypeDisplayName(user.institutionType) : 'Not assigned'}
                  </p>
                </motion.div>

                {/* Institution Name */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-orange-50 to-yellow-50 p-4 rounded-lg border border-primary/10"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <Building className="h-5 w-5 text-orange-600" />
                    </div>
                    <span className="font-medium text-gray-700">Institution Name</span>
                  </div>
                  <p className="text-gray-600 font-medium">
                    {userWithInstitution.institutionName ? userWithInstitution.institutionName : 'Not assigned'}
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Account Status Card */}
          <Card className="bg-white/50 backdrop-blur border-primary/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Account Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-medium text-green-800">Account Active</span>
                </div>
                <span className="text-sm text-green-600">All systems operational</span>
              </div>
            </CardContent>
          </Card>

          {/* Security Card */}
          <Card className="bg-white/50 backdrop-blur border-primary/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Security Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">
                  Manage your password and security settings to keep your account safe.
                </p>
                <Button
                  onClick={() => setLocation("/set-password")}
                  variant="outline"
                  className="flex items-center gap-2 border-primary/20 text-primary hover:bg-primary/10"
                >
                  <Lock className="h-4 w-4" />
                  Set Password
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Actions Card */}
          <Card className="bg-white/50 backdrop-blur border-primary/10 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Support & Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-600 text-sm">
                  Need help with your account? Contact our support team for assistance.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Only show Contact Admin button for non-ADMIN users */}
                  {user.role !== 'ADMIN' && (
                    <Button
                      onClick={handleContactAdmin}
                      className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Contact Admin
                    </Button>
                  )}
                  {/* Show different button for ADMIN users */}
                  {user.role === 'ADMIN' && (
                    <Dialog open={isAdminModalOpen} onOpenChange={setIsAdminModalOpen}>
                      <DialogTrigger asChild>
                        <Button
                          className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                          <Shield className="h-4 w-4" />
                          Admin Console
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2 text-xl">
                            <Settings className="h-6 w-6 text-purple-600" />
                            Admin Console
                          </DialogTitle>
                          <DialogDescription className="text-base">
                            Access the admin console to manage users, institutions, and monitor platform activity.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="grid grid-cols-1 gap-4">
                            <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                              <Users className="h-5 w-5 text-purple-600 mt-0.5" />
                              <div>
                                <h4 className="font-semibold text-purple-900">User Management</h4>
                                <p className="text-sm text-purple-700">
                                  Manage user roles, assign institutions, and oversee user accounts.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
                              <BarChart3 className="h-5 w-5 text-indigo-600 mt-0.5" />
                              <div>
                                <h4 className="font-semibold text-indigo-900">Analytics & Reports</h4>
                                <p className="text-sm text-indigo-700">
                                  View platform analytics, user engagement metrics, and generate reports.
                                </p>
                              </div>
                            </div>
                            <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg border border-green-200">
                              <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                              <div>
                                <h4 className="font-semibold text-green-900">System Administration</h4>
                                <p className="text-sm text-green-700">
                                  Configure platform settings, manage institutions, and monitor system health.
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-end space-x-2 pt-4">
                            <Button
                              variant="outline"
                              onClick={() => setIsAdminModalOpen(false)}
                              className="text-gray-600"
                            >
                              Close
                            </Button>
                            <Button
                              onClick={() => {
                                setIsAdminModalOpen(false);
                                // Navigate to admin console (users page)
                                setLocation("/admin/users");
                              }}
                              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white"
                            >
                              Access Admin Console
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="flex items-center gap-2 border-primary/20 text-primary hover:bg-primary/10"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}