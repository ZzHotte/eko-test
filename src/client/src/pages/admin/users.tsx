import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, MoreHorizontal, UserCheck, UserX, Lock, Unlock, Edit, Building, History, Users, Shield } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  statusActive: boolean;
  institutionType: string | null;
  institutionId: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editRole, setEditRole] = useState("");
  const [editInstitutionType, setEditInstitutionType] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  // Fetch users
  const { data: users, isLoading, error } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    queryFn: async () => {
      const response = await fetch(`/api/admin/users`, {
        credentials: "include",
      });
      
      console.log("Admin API response status:", response.status);
      console.log("Admin API response headers:", response.headers);
      
      if (!response.ok) {
        let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        
        // Handle specific status codes
        if (response.status === 401) {
          errorMessage = "Authentication required. Please log in.";
        } else if (response.status === 403) {
          errorMessage = "Access denied. Admin role required.";
        } else if (response.status === 500) {
          errorMessage = "Server error. Please try again later.";
        }
        
        try {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const errorData = await response.json();
            errorMessage = errorData.error || errorData.message || errorMessage;
            console.error("Admin API JSON error:", errorData);
          } else {
            // Only try to read text if there's content
            const contentLength = response.headers.get("content-length");
            if (contentLength && parseInt(contentLength) > 0) {
              const textData = await response.text();
              console.error("Admin API text error:", textData);
              errorMessage = `Server returned: ${textData.substring(0, 100)}...`;
            }
          }
        } catch (parseError) {
          console.error("Error parsing response:", parseError);
        }
        
        throw new Error(errorMessage);
      }
      
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const textData = await response.text();
        console.error("Expected JSON but got:", textData.substring(0, 200));
        throw new Error("Server returned non-JSON response");
      }
      
      const data = await response.json();
      console.log("Admin API success:", data);
      return data;
    },
  });

  // Update user status mutation
  const updateUserStatus = useMutation({
    mutationFn: async ({ userId, status }: { userId: string; status: boolean }) => {
      const response = await fetch(`/api/admin/users/${userId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ statusActive: status }),
      });
      if (!response.ok) throw new Error("Failed to update user status");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "User status updated",
        description: "The user's status has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update user status. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update user role mutation
  const updateUserRole = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      const response = await fetch(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ role }),
      });
      if (!response.ok) throw new Error("Failed to update user role");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "User role updated",
        description: "The user's role has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update user role. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Update user info mutation (role and institution type)
  const updateUserInfo = useMutation({
    mutationFn: async ({ userId, role, institutionType }: { userId: string; role: string; institutionType: string | null }) => {
      console.log("Updating user:", { userId, role, institutionType });
      
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ role, institutionType }),
      });
      
      console.log("Update response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Update failed:", errorText);
        throw new Error(`Failed to update user info: ${response.status} ${errorText}`);
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      setEditingUser(null);
      toast({
        title: "User updated",
        description: "The user's information has been successfully updated.",
      });
    },
    onError: (error) => {
      console.error("Update user error:", error);
      toast({
        title: "Error",
        description: `Failed to update user information: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Filter users
  const filteredUsers = users?.filter((user) => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "active" && user.statusActive) ||
                         (statusFilter === "inactive" && !user.statusActive);
    
    return matchesSearch && matchesRole && matchesStatus;
  }) || [];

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

  const getInstitutionTypeDisplayName = (type: string | null) => {
    const typeMap: { [key: string]: string } = {
      'GOVERNMENT': 'Government',
      'UNIVERSITY': 'University',
      'COMPANY': 'Company',
      'NGO': 'NGO'
    };
    return type ? typeMap[type] || type : 'None';
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setEditRole(user.role);
    setEditInstitutionType(user.institutionType || 'NONE');
  };

  const handleSaveUser = () => {
    if (editingUser) {
      updateUserInfo.mutate({
        userId: editingUser.id,
        role: editRole,
        institutionType: editInstitutionType === 'NONE' ? null : editInstitutionType
      });
    }
  };

  const getStatusBadge = (user: User) => {
    if (user.statusActive) {
      return <Badge variant="default" className="bg-green-100 text-green-800">Active</Badge>;
    } else {
      return <Badge variant="secondary" className="bg-gray-100 text-gray-800">Inactive</Badge>;
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-600">
              <h3 className="text-lg font-semibold mb-2">Failed to load users</h3>
              <p className="mb-4">{error.message}</p>
              <div className="text-sm text-gray-600">
                <p>Possible causes:</p>
                <ul className="list-disc list-inside mt-2 space-y-1">
                  <li>You need to be logged in</li>
                  <li>Your account needs ADMIN role</li>
                  <li>Server connection issue</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Admin Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => navigate('/admin/users')}
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-blue-500 text-blue-600 font-medium text-sm"
          >
            <Users className="h-4 w-4" />
            Users
          </button>
          <button
            onClick={() => navigate('/admin/institutions')}
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm"
          >
            <Building className="h-4 w-4" />
            Institutions
          </button>
          <button
            onClick={() => navigate('/admin/audit-logs')}
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm"
          >
            <History className="h-4 w-4" />
            Audit Logs
          </button>
        </nav>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground">Manage user accounts, roles, and permissions</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            onClick={() => navigate('/admin/audit-logs')}
            className="flex items-center gap-2"
          >
            <History className="h-4 w-4" />
            View Audit Logs
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by email or username..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Role</label>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All roles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All roles</SelectItem>
                  <SelectItem value="ADMIN">Administrator</SelectItem>
                  <SelectItem value="STAFF">Staff Member</SelectItem>
                  <SelectItem value="STUDENT">Student</SelectItem>
                  <SelectItem value="CITIZEN">Citizen</SelectItem>
                  <SelectItem value="UNASSIGNED">Unassigned</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Status</label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Institution</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="w-[50px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="hover:bg-muted/50"
                >
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.username}</div>
                      <div className="text-sm text-muted-foreground">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{getRoleDisplayName(user.role)}</Badge>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(user)}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {user.institutionType || "N/A"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : "Never"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => updateUserStatus.mutate({ 
                            userId: user.id, 
                            status: !user.statusActive 
                          })}
                        >
                          {user.statusActive ? (
                            <>
                              <UserX className="h-4 w-4 mr-2" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="h-4 w-4 mr-2" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditUser(user)}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit User
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>

    {/* Edit User Dialog */}
    <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Update user role and institution type for {editingUser?.email}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="role" className="text-right">
              Role
            </label>
            <Select value={editRole} onValueChange={setEditRole}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ADMIN">Administrator</SelectItem>
                <SelectItem value="STAFF">Staff Member</SelectItem>
                <SelectItem value="STUDENT">Student</SelectItem>
                <SelectItem value="CITIZEN">Citizen</SelectItem>
                <SelectItem value="UNASSIGNED">Unassigned</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <label htmlFor="institutionType" className="text-right">
              Institution Type
            </label>
            <Select value={editInstitutionType} onValueChange={setEditInstitutionType}>
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select institution type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NONE">None</SelectItem>
                <SelectItem value="GOVERNMENT">Government</SelectItem>
                <SelectItem value="UNIVERSITY">University</SelectItem>
                <SelectItem value="COMPANY">Company</SelectItem>
                <SelectItem value="NGO">NGO</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setEditingUser(null)}>
            Cancel
          </Button>
          <Button onClick={handleSaveUser} disabled={updateUserInfo.isPending}>
            {updateUserInfo.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
);
}
