import React, { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Building, Shield, ToggleLeft, ToggleRight, Users, History, Search, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

interface Institution {
  id: string;
  name: string;
  type: string;
  ssoEnabled: boolean;
  samlEntityId?: string;
  samlSsoUrl?: string;
}

export default function AdminInstitutions() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch institutions
  const { data: institutions, isLoading, error } = useQuery<Institution[]>({
    queryKey: ["/api/admin/institutions"],
    queryFn: async () => {
      console.log("Fetching institutions from:", `/api/admin/institutions`);
      
      const response = await fetch(`/api/admin/institutions`, {
        credentials: "include",
      });
      
      console.log("Institutions API response status:", response.status);
      console.log("Institutions API response headers:", response.headers);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Institutions API error:", errorText);
        throw new Error(`Failed to fetch institutions: ${response.status} ${errorText}`);
      }
      
      const data = await response.json();
      console.log("Institutions data:", data);
      return data;
    },
  });

  // Toggle SSO mutation
  const toggleSSO = useMutation({
    mutationFn: async ({ institutionId, enabled }: { institutionId: string; enabled: boolean }) => {
      const response = await fetch(`/api/admin/institutions/${institutionId}/sso`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ enabled }),
      });
      if (!response.ok) throw new Error("Failed to toggle SSO");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/institutions"] });
      toast({
        title: "SSO status updated",
        description: "The institution's SSO status has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update SSO status. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getTypeDisplayName = (type: string) => {
    const typeMap: { [key: string]: string } = {
      'GOVERNMENT': 'Government',
      'UNIVERSITY': 'University',
      'COMPANY': 'Company',
      'NGO': 'NGO'
    };
    return typeMap[type] || type;
  };

  const getTypeBadge = (type: string) => {
    const colorMap: { [key: string]: string } = {
      'GOVERNMENT': 'bg-blue-100 text-blue-800',
      'UNIVERSITY': 'bg-green-100 text-green-800',
      'COMPANY': 'bg-purple-100 text-purple-800',
      'NGO': 'bg-orange-100 text-orange-800'
    };
    return colorMap[type] || 'bg-gray-100 text-gray-800';
  };

  // Filter institutions based on search query
  const filteredInstitutions = useMemo(() => {
    if (!institutions) return [];
    if (!searchQuery.trim()) return institutions;

    const query = searchQuery.toLowerCase().trim();
    return institutions.filter(institution => {
      const name = institution.name.toLowerCase();
      const type = getTypeDisplayName(institution.type).toLowerCase();
      const ssoStatus = institution.ssoEnabled ? 'enabled' : 'disabled';
      const entityId = (institution.samlEntityId || '').toLowerCase();

      return (
        name.includes(query) ||
        type.includes(query) ||
        ssoStatus.includes(query) ||
        entityId.includes(query)
      );
    });
  }, [institutions, searchQuery]);

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="text-center text-muted-foreground">Loading institutions...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center text-red-600">
              <h3 className="text-lg font-semibold mb-2">Failed to load institutions</h3>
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
            className="flex items-center gap-2 py-2 px-1 border-b-2 border-blue-500 text-blue-600 font-medium text-sm"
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
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Building className="h-8 w-8" />
            Institution Management
          </h1>
          <p className="text-muted-foreground mt-2">
            Manage institutions and configure SSO settings
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search institution name, type, SSO status or SAML ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <div className="mt-2 text-sm text-muted-foreground">
              Found {filteredInstitutions.length} result{filteredInstitutions.length !== 1 ? 's' : ''}
              {filteredInstitutions.length === 0 && ", try different keywords"}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Institutions
          </CardTitle>
          <CardDescription>
            Configure SSO settings for each institution
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Institution</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>SSO Status</TableHead>
                <TableHead>SAML Entity ID</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInstitutions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    {searchQuery ? (
                      <div>
                        <p className="text-lg font-medium mb-1">No matching institutions found</p>
                        <p className="text-sm">Try different search keywords</p>
                      </div>
                    ) : (
                      <p>No institutions available</p>
                    )}
                  </TableCell>
                </TableRow>
              ) : (
                filteredInstitutions.map((institution) => (
                <motion.tr
                  key={institution.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="hover:bg-muted/50"
                >
                  <TableCell>
                    <div className="font-medium">{institution.name}</div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTypeBadge(institution.type)}>
                      {getTypeDisplayName(institution.type)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {institution.ssoEnabled ? (
                        <Badge variant="default" className="bg-green-100 text-green-800">
                          Enabled
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          Disabled
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground font-mono">
                      {institution.samlEntityId || "Not configured"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={institution.ssoEnabled}
                        onCheckedChange={(enabled) => 
                          toggleSSO.mutate({ 
                            institutionId: institution.id, 
                            enabled 
                          })
                        }
                        disabled={toggleSSO.isPending}
                      />
                      {institution.ssoEnabled ? (
                        <ToggleRight className="h-4 w-4 text-green-600" />
                      ) : (
                        <ToggleLeft className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </TableCell>
                </motion.tr>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
