import React, { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, FileImage, Calendar, User, Building2, TrendingUp, ExternalLink, Filter, X, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, ArrowUpDown } from "lucide-react";
import { format } from "date-fns";
import { SDG_COLORS, SCOPE3_CATEGORIES } from "./constants";

interface Scope3Entry {
  id: number;
  userId: number;
  categoryId: number;
  department: string;
  inputData: string;
  calculatedCo2e: string;
  relatedSdgs: string;
  evidenceId: number | null;
  submittedAt: string;
  validatedAt: string | null;
  validatedBy: number | null;
  categoryName?: string;
  sdgGoals?: number[];
}

interface Scope3Evidence {
  id: number;
  submitterName: string;
  submitterDepartment: string | null;
  submitterEmail: string;
  submitterPhone: string | null;
  imageUrls: string;
  uploadedAt: string;
  createdAt: string;
}

type Scope3CategoryConfig = (typeof SCOPE3_CATEGORIES)[keyof typeof SCOPE3_CATEGORIES];

interface Scope3EntriesTableProps {
  userId: number;
  timeframe?: string;
}

// SDG color mapping (using centralized configuration)
const getSdgHexColor = (sdg: number): string => {
  return SDG_COLORS[sdg as keyof typeof SDG_COLORS] || '#6B7280'; // fallback gray-500
};

export function Scope3EntriesTable({ userId, timeframe = "30" }: Scope3EntriesTableProps) {
  const [selectedEntry, setSelectedEntry] = useState<Scope3Entry | null>(null);
  const [evidenceDialogOpen, setEvidenceDialogOpen] = useState(false);
  
  // Filter states
  const [evidenceFilter, setEvidenceFilter] = useState<string>("all"); // "all", "with", "without"
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all"); // "all", "7", "30", "90"
  const [searchTerm, setSearchTerm] = useState<string>("");
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  
  // Sorting state
  type SortKey = 'category' | 'department' | 'co2e' | 'submittedAt';
  const [sortKey, setSortKey] = useState<SortKey>('submittedAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  
  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const SortIndicator = ({ active, dir }: { active: boolean; dir: 'asc' | 'desc' }) => (
    <span className="ml-1 inline-flex flex-col leading-none">
      <ChevronUp className={`h-3 w-3 ${active && dir === 'asc' ? 'text-foreground' : 'text-muted-foreground/40'}`} />
      <ChevronDown className={`h-3 w-3 -mt-1 ${active && dir === 'desc' ? 'text-foreground' : 'text-muted-foreground/40'}`} />
    </span>
  );

  // Fetch entries data
  const { data: entries, isLoading, error } = useQuery({
    queryKey: ['/api/scope3/entries', timeframe],
    queryFn: async () => {
      const params = new URLSearchParams({
        ...(timeframe && { 
          startDate: new Date(Date.now() - parseInt(timeframe) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        })
      });
      
      const response = await fetch(`/api/scope3/entries?${params}`);
      if (!response.ok) throw new Error('Failed to fetch entries');
      return response.json() as Promise<Scope3Entry[]>;
    }
  });

  // Fetch evidence data for selected entry
  const { data: evidence } = useQuery({
    queryKey: ['/api/scope3/evidence', selectedEntry?.evidenceId],
    queryFn: async () => {
      if (!selectedEntry?.evidenceId) return null;
      
      const response = await fetch(`/api/scope3/evidence/${selectedEntry.evidenceId}`);
      if (!response.ok) throw new Error('Failed to fetch evidence');
      return response.json() as Promise<Scope3Evidence>;
    },
    enabled: !!selectedEntry?.evidenceId
  });

  const handleViewEvidence = (entry: Scope3Entry) => {
    setSelectedEntry(entry);
    setEvidenceDialogOpen(true);
  };

  const parseImageUrls = (imageUrlsJson: string): string[] => {
    try {
      return JSON.parse(imageUrlsJson);
    } catch {
      return [];
    }
  };

  const parseSdgGoals = (sdgGoalsJson: string): number[] => {
    try {
      return JSON.parse(sdgGoalsJson);
    } catch {
      return [];
    }
  };

  const categoryNameById = useMemo(() => {
    const map: Record<number, string> = {};
    Object.values(SCOPE3_CATEGORIES).forEach((category: Scope3CategoryConfig) => {
      map[category.id] = category.name;
    });
    return map;
  }, []);

  const getCategoryDisplayName = useCallback(
    (categoryId: number): string => categoryNameById[categoryId] || `Category ${categoryId}`,
    [categoryNameById]
  );

  // Filter and pagination logic
  const filteredEntries = useMemo(() => {
    if (!entries) return [];
    
    let filtered = [...entries];
    
    // Evidence filter
    if (evidenceFilter === "with") {
      filtered = filtered.filter(entry => entry.evidenceId !== null);
    } else if (evidenceFilter === "without") {
      filtered = filtered.filter(entry => entry.evidenceId === null);
    }
    
    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(entry => entry.categoryId.toString() === categoryFilter);
    }
    
    // Date filter
    if (dateFilter !== "all") {
      const days = parseInt(dateFilter);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);
      filtered = filtered.filter(entry => new Date(entry.submittedAt) >= cutoffDate);
    }
    
    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(entry => 
        getCategoryDisplayName(entry.categoryId).toLowerCase().includes(term) ||
        (entry.department && entry.department.toLowerCase().includes(term)) ||
        entry.calculatedCo2e.includes(term)
      );
    }
    
    return filtered;
  }, [entries, evidenceFilter, categoryFilter, dateFilter, searchTerm, getCategoryDisplayName]);

  // Pagination logic
  const totalPages = Math.ceil(filteredEntries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  // Apply sorting before pagination
  const sortedEntries = useMemo(() => {
    const arr = [...filteredEntries];
    arr.sort((a, b) => {
      switch (sortKey) {
        case 'category': {
          const aName = getCategoryDisplayName(a.categoryId);
          const bName = getCategoryDisplayName(b.categoryId);
          return aName.localeCompare(bName);
        }
        case 'department': {
          const aDept = (a.department || '').toLowerCase();
          const bDept = (b.department || '').toLowerCase();
          return aDept.localeCompare(bDept);
        }
        case 'co2e': {
          const aVal = parseFloat(a.calculatedCo2e);
          const bVal = parseFloat(b.calculatedCo2e);
          return aVal - bVal;
        }
        case 'submittedAt':
        default: {
          const aDate = new Date(a.submittedAt).getTime();
          const bDate = new Date(b.submittedAt).getTime();
          return aDate - bDate;
        }
      }
    });
    return sortDir === 'asc' ? arr : arr.reverse();
  }, [filteredEntries, sortKey, sortDir, getCategoryDisplayName]);

  const paginatedEntries = sortedEntries.slice(startIndex, endIndex);

  // Reset pagination when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [evidenceFilter, categoryFilter, dateFilter, searchTerm]);

  // Clear all filters
  const clearAllFilters = () => {
    setEvidenceFilter("all");
    setCategoryFilter("all");
    setDateFilter("all");
    setSearchTerm("");
  };

  // Get unique categories for filter dropdown
  const uniqueCategories = useMemo(() => {
    if (!entries) return [];
    const categories = new Set(entries.map(entry => entry.categoryId));
    return Array.from(categories).map(id => ({
      id,
      name: getCategoryDisplayName(id)
    }));
  }, [entries, getCategoryDisplayName]);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Scope 3 Entries</CardTitle>
          <CardDescription>Loading entries...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Scope 3 Entries</CardTitle>
          <CardDescription>Error loading entries</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center text-red-500">
            Error: {error.message}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!entries || entries.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Scope 3 Entries</CardTitle>
          <CardDescription>No entries found for the selected time period</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex flex-col items-center justify-center text-muted-foreground">
            <div className="text-4xl mb-2">📊</div>
            <div className="text-lg font-medium mb-1">No Entries Yet</div>
            <div className="text-sm text-center">
              Submit your first Scope 3 entry to see it here
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                Scope 3 Entries
              </CardTitle>
              <CardDescription>
                Submitted emissions data with evidence attachments
              </CardDescription>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span className="text-sm font-medium">Filters</span>
              </div>
              {(evidenceFilter !== "all" || categoryFilter !== "all" || dateFilter !== "all" || searchTerm) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="h-6 px-2 text-xs"
                >
                  <X className="h-3 w-3 mr-1" />
                  Clear All
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters Section */}
          <div className="mb-6 space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="space-y-2">
                <Label htmlFor="search" className="text-xs">Search</Label>
                <Input
                  id="search"
                  placeholder="Search entries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-8"
                />
              </div>
              
              {/* Evidence Filter */}
              <div className="space-y-2">
                <Label className="text-xs">Evidence</Label>
                <Select value={evidenceFilter} onValueChange={setEvidenceFilter}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Entries</SelectItem>
                    <SelectItem value="with">With Evidence</SelectItem>
                    <SelectItem value="without">Without Evidence</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Category Filter */}
              <div className="space-y-2">
                <Label className="text-xs">Category</Label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {uniqueCategories.map(category => (
                      <SelectItem key={category.id} value={category.id.toString()}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Date Filter */}
              <div className="space-y-2">
                <Label className="text-xs">Date Range</Label>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="7">Last 7 Days</SelectItem>
                    <SelectItem value="30">Last 30 Days</SelectItem>
                    <SelectItem value="90">Last 90 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>
                    <button className="flex items-center" onClick={() => toggleSort('category')}>
                      <span>Category</span>
                      <SortIndicator active={sortKey === 'category'} dir={sortDir} />
                    </button>
                  </TableHead>
                  <TableHead>
                    <button className="flex items-center" onClick={() => toggleSort('department')}>
                      <span>Department</span>
                      <SortIndicator active={sortKey === 'department'} dir={sortDir} />
                    </button>
                  </TableHead>
                  <TableHead>
                    <button className="flex items-center" onClick={() => toggleSort('co2e')}>
                      <span>CO₂e (kg)</span>
                      <SortIndicator active={sortKey === 'co2e'} dir={sortDir} />
                    </button>
                  </TableHead>
                  <TableHead>SDGs</TableHead>
                  <TableHead>
                    <button className="flex items-center" onClick={() => toggleSort('submittedAt')}>
                      <span>Submitted</span>
                      <SortIndicator active={sortKey === 'submittedAt'} dir={sortDir} />
                    </button>
                  </TableHead>
                  <TableHead>Evidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedEntries.map((entry) => {
                  const sdgGoals = parseSdgGoals(entry.relatedSdgs);
                  const hasEvidence = !!entry.evidenceId;
                  
                  return (
                    <TableRow key={entry.id}>
                      <TableCell className="font-medium">
                        {getCategoryDisplayName(entry.categoryId)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {entry.department || 'N/A'}
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">
                        {parseFloat(entry.calculatedCo2e).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {sdgGoals.slice(0, 3).map((sdg) => (
                            <Badge 
                              key={sdg}
                              variant="secondary"
                              style={{
                                backgroundColor: getSdgHexColor(sdg) + '20',
                                borderColor: getSdgHexColor(sdg),
                                color: getSdgHexColor(sdg)
                              }}
                              className="text-xs"
                            >
                              {sdg}
                            </Badge>
                          ))}
                          {sdgGoals.length > 3 && (
                            <Badge variant="secondary" className="text-xs" style={{ backgroundColor: '#6B728020', borderColor: '#6B7280', color: '#6B7280' }}>
                              +{sdgGoals.length - 3}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {format(new Date(entry.submittedAt), 'MMM dd, yyyy')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {hasEvidence && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewEvidence(entry)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              View Evidence
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          
          {/* Pagination Section */}
          {filteredEntries.length > 0 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-sm text-muted-foreground">
                  Showing {startIndex + 1} to {Math.min(endIndex, filteredEntries.length)} of {filteredEntries.length} entries
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="items-per-page" className="text-sm">Items per page:</Label>
                  <Select value={itemsPerPage.toString()} onValueChange={(value) => {
                    setItemsPerPage(parseInt(value));
                    setCurrentPage(1);
                  }}>
                    <SelectTrigger className="w-20 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="20">20</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="h-8 w-8 p-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(pageNum)}
                        className="h-8 w-8 p-0"
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="h-8 w-8 p-0"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
          
          {/* No results message */}
          {filteredEntries.length === 0 && entries && entries.length > 0 && (
            <div className="mt-6 text-center py-8 text-muted-foreground">
              <div className="text-lg font-medium mb-2">No entries match your filters</div>
              <div className="text-sm">Try adjusting your search criteria or clearing filters</div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Evidence Dialog */}
      <Dialog open={evidenceDialogOpen} onOpenChange={setEvidenceDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileImage className="h-5 w-5" />
              Evidence Details
            </DialogTitle>
          </DialogHeader>
          
          {selectedEntry && evidence && (
            <div className="space-y-6">
              {/* Entry Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Related Entry</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Category</p>
                      <p className="font-medium">{getCategoryDisplayName(selectedEntry.categoryId)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">CO₂e</p>
                      <p className="font-medium">{parseFloat(selectedEntry.calculatedCo2e).toFixed(2)} kg</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Department</p>
                      <p className="font-medium">{selectedEntry.department || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Submitted</p>
                      <p className="font-medium">{format(new Date(selectedEntry.submittedAt), 'MMM dd, yyyy HH:mm')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Submitter Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Submitter Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Name</p>
                      <p className="font-medium">{evidence.submitterName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium">{evidence.submitterEmail}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Department</p>
                      <p className="font-medium">{evidence.submitterDepartment || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{evidence.submitterPhone || 'N/A'}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Evidence Images */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Evidence Images</CardTitle>
                  <CardDescription>
                    Uploaded on {format(new Date(evidence.uploadedAt), 'MMM dd, yyyy HH:mm')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {parseImageUrls(evidence.imageUrls).map((url, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={url}
                          alt={`Evidence ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg border"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100 rounded-lg">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => window.open(url, '_blank')}
                            className="bg-white/90 hover:bg-white"
                          >
                            <ExternalLink className="h-4 w-4 mr-1" />
                            View Full Size
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
