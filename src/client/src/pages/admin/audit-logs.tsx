import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, User, Shield, Building, Search, Filter, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

interface AuditLog {
  id: string;
  adminId: string;
  action: string;
  targetUserId?: string;
  details: any;
  createdAt: string;
  adminEmail?: string;
  targetUserEmail?: string;
}

export default function AdminAuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [, navigate] = useLocation();

  // Fetch audit logs
  const { data: auditLogs, isLoading, error } = useQuery<AuditLog[]>({
    queryKey: ["/api/admin/audit-logs"],
    queryFn: async () => {
      const response = await fetch(`/api/admin/audit-logs`, {
        credentials: "include",
      });
      
      if (!response.ok) {
        throw new Error("Failed to fetch audit logs");
      }
      
      return response.json();
    },
  });

  // Filter audit logs
  const filteredLogs = auditLogs?.filter((log) => {
    const matchesSearch = 
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.adminEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.targetUserEmail?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter === "all" || log.action === actionFilter;
    
    return matchesSearch && matchesAction;
  }) || [];

  const getActionDisplayName = (action: string) => {
    const actionMap: { [key: string]: string } = {
      'USER_UPDATE': 'User Updated',
      'USER_STATUS_UPDATE': 'User Status Changed',
      'USER_ROLE_UPDATE': 'User Role Changed',
      'SSO_ENABLE': 'SSO Enabled',
      'SSO_DISABLE': 'SSO Disabled',
      'INSTITUTION_UPDATE': 'Institution Updated'
    };
    return actionMap[action] || action;
  };

  const getActionIcon = (action: string) => {
    if (action.includes('USER')) return <User className="h-4 w-4" />;
    if (action.includes('SSO') || action.includes('INSTITUTION')) return <Building className="h-4 w-4" />;
    return <Shield className="h-4 w-4" />;
  };

  const getActionBadge = (action: string) => {
    const colorMap: { [key: string]: string } = {
      'USER_UPDATE': 'bg-blue-100 text-blue-800',
      'USER_STATUS_UPDATE': 'bg-orange-100 text-orange-800',
      'USER_ROLE_UPDATE': 'bg-purple-100 text-purple-800',
      'SSO_ENABLE': 'bg-green-100 text-green-800',
      'SSO_DISABLE': 'bg-red-100 text-red-800',
      'INSTITUTION_UPDATE': 'bg-indigo-100 text-indigo-800'
    };
    return colorMap[action] || 'bg-gray-100 text-gray-800';
  };

  const formatDetails = (details: any) => {
    if (!details) return "No details";
    
    const parts = [];
    if (details.prev && details.next) {
      const changes = [];
      for (const key in details.next) {
        if (details.prev[key] !== details.next[key]) {
          changes.push(`${key}: ${details.prev[key]} → ${details.next[key]}`);
        }
      }
      if (changes.length > 0) {
        parts.push(changes.join(", "));
      }
    }
    
    if (details.institutionName) {
      parts.push(`Institution: ${details.institutionName}`);
    }
    
    return parts.length > 0 ? parts.join(" | ") : "No changes";
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="text-center text-muted-foreground">Loading audit logs...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-600">
              <h3 className="text-lg font-semibold mb-2">Failed to load audit logs</h3>
              <p>{error.message}</p>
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
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 font-medium text-sm"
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
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-blue-500 text-blue-600 font-medium text-sm"
          >
            <History className="h-4 w-4" />
            Audit Logs
          </button>
        </nav>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <History className="h-8 w-8" />
            Audit Logs
          </h1>
          <p className="text-muted-foreground mt-2">
            Track all administrative actions and changes
          </p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by action, admin, or target user..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Action Type</label>
              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by action" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="USER_UPDATE">User Updates</SelectItem>
                  <SelectItem value="USER_STATUS_UPDATE">Status Changes</SelectItem>
                  <SelectItem value="USER_ROLE_UPDATE">Role Changes</SelectItem>
                  <SelectItem value="SSO_ENABLE">SSO Enabled</SelectItem>
                  <SelectItem value="SSO_DISABLE">SSO Disabled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Administrative Actions</CardTitle>
          <CardDescription>
            {filteredLogs.length} of {auditLogs?.length || 0} actions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[600px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>Admin</TableHead>
                  <TableHead>Target User</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <motion.tr
                    key={log.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="hover:bg-muted/50"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getActionIcon(log.action)}
                        <Badge className={getActionBadge(log.action)}>
                          {getActionDisplayName(log.action)}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {log.adminEmail || "Unknown Admin"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {log.targetUserEmail || "N/A"}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground max-w-xs truncate">
                        {formatDetails(log.details)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">
                        {new Date(log.createdAt).toLocaleString()}
                      </div>
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
