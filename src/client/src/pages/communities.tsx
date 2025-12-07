import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Users, Plus, MapPin, Share2, ArrowLeft, Trash2 } from "lucide-react";
import { SDGIcon } from "@/components/sdg-icon";
import { CreateCommunityForm } from "@/components/create-community-form";
import { CreateChallengeForm } from "@/components/create-challenge-form";
import { useToast } from "@/hooks/use-toast";
import { ShareModal } from "@/components/share-modal";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useLocation } from "wouter";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface Community {
  id: number;
  name: string;
  members: number;
  location: string;
  description: string;
  sdgGoals: number[];
  membersList?: {
    name: string;
    avatar?: string;
  }[];
}

// Get and set joined communities from localStorage
const getJoinedCommunities = (): number[] => {
  const joined = localStorage.getItem('joinedCommunities');
  if (!joined) {
    localStorage.setItem('joinedCommunities', JSON.stringify([]));
    return [];
  }
  return JSON.parse(joined);
};

// Get communities from localStorage or use initial data
const getStoredCommunities = (): Community[] => {
  const stored = localStorage.getItem('communities');
  if (stored) {
    return JSON.parse(stored);
  }

  // Initial mock data with member names and avatars
  const INITIAL_COMMUNITIES: Community[] = [
    {
      id: 1,
      name: "Cycling Enthusiasts",
      members: 15,
      location: "San Francisco Bay Area",
      description: "A community dedicated to promoting sustainable transportation through cycling. We contribute to sustainable cities, climate action, and good health through eco-friendly mobility.",
      sdgGoals: [11, 13, 3],
      membersList: [
        { name: "John Doe", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John" },
        { name: "Jane Smith", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane" },
        { name: "Alex Johnson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
        { name: "Emily Brown", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily" },
        { name: "Michael Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael" },
        { name: "Sarah Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
        { name: "David Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David" },
        { name: "Lisa Taylor", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa" },
        { name: "James Anderson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
        { name: "Maria Garcia", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria" },
        { name: "Robert Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" },
        { name: "Sofia Patel", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia" },
        { name: "Thomas Wright", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas" },
        { name: "Ana Martinez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana" },
        { name: "Kevin O'Brien", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" }
      ]
    },
    {
      id: 2,
      name: "Zero Waste Warriors",
      members: 12,
      location: "Greater Seattle Area",
      description: "Together we can reduce waste and promote circular economy practices. Our initiatives support responsible consumption, sustainable cities, and climate action through waste reduction.",
      sdgGoals: [12, 11, 13],
      membersList: [
        { name: "Mike Brown", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" },
        { name: "Sarah Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
        { name: "Chris Lee", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chris" },
        { name: "Jessica Chen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica" },
        { name: "Daniel Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel" },
        { name: "Rachel Green", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel" },
        { name: "Ryan Park", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ryan" },
        { name: "Emma Watson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" },
        { name: "Lucas Silva", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas" },
        { name: "Olivia Davis", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia" },
        { name: "Nathan Cohen", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nathan" },
        { name: "Isabella Kim", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella" }
      ]
    },
    {
      id: 3,
      name: "Urban Gardeners",
      members: 9,
      location: "Portland Metro",
      description: "Growing food and greenery in urban spaces. We're dedicated to creating sustainable urban agriculture, supporting zero hunger, sustainable communities, and ecosystem regeneration.",
      sdgGoals: [2, 11, 15],
      membersList: [
        { name: "Elijah Moore", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elijah" },
        { name: "Mia Jackson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mia" },
        { name: "Noah Thompson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Noah" },
        { name: "Amelia Wilson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amelia" },
        { name: "Olivia Martinez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=OliviaM" },
        { name: "Liam Nelson", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Liam" },
        { name: "Eva Rodriguez", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Eva" },
        { name: "Harper Collins", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Harper" },
        { name: "Benjamin White", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Benjamin" }
      ]
    }
  ];

  localStorage.setItem('communities', JSON.stringify(INITIAL_COMMUNITIES));
  return INITIAL_COMMUNITIES;
};

export default function Communities() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();
  const [communities, setCommunities] = useState(getStoredCommunities());
  
  // State for deletion confirmation
  const [communityToDelete, setCommunityToDelete] = useState<Community | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const createCommunity = useMutation({
    mutationFn: async (newCommunity: any) => {
      const storedCommunities = getStoredCommunities();
      const community: Community = {
        ...newCommunity,
        id: storedCommunities.length + 1,
        members: 1,
        // Initialize with the creator as the first member
        membersList: [
          {
            name: "You", // Default to "You" for the creator
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=creator${Date.now()}` // Generate unique avatar
          }
        ]
      };
      const updatedCommunities = [...storedCommunities, community];
      localStorage.setItem('communities', JSON.stringify(updatedCommunities));
      // Update the local state immediately
      setCommunities(updatedCommunities);
      return community;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['communities'] });
      toast({
        title: "Community Created! 🌱",
        description: "Your sustainable community has been created successfully.",
        className: "bg-green-50 border-green-200",
      });
      setCreateDialogOpen(false);
    }
  });

  // Function to handle community deletion
  const deleteCommunity = (communityId: number) => {
    const storedCommunities = getStoredCommunities();
    const filteredCommunities = storedCommunities.filter(c => c.id !== communityId);
    localStorage.setItem('communities', JSON.stringify(filteredCommunities));
    
    // Also remove from joined communities if user had joined it
    const joinedCommunities = getJoinedCommunities();
    const filteredJoined = joinedCommunities.filter(id => id !== communityId);
    localStorage.setItem('joinedCommunities', JSON.stringify(filteredJoined));
    
    // Update the local state immediately
    setCommunities(filteredCommunities);
    
    toast({
      title: "Community Deleted",
      description: "The community has been successfully deleted.",
      className: "bg-red-50 border-red-200",
    });
    
    setDeleteDialogOpen(false);
    setCommunityToDelete(null);
  };

  const handleDeleteClick = (e: React.MouseEvent, community: Community) => {
    e.stopPropagation(); // Prevent dialog from opening
    setCommunityToDelete(community);
    setDeleteDialogOpen(true);
  };
  
  // Add effect to update communities when localStorage changes
  useEffect(() => {
    const handleStorageChange = () => {
      setCommunities(getStoredCommunities());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4">
      <div className="flex items-center gap-4 mb-8">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/")}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Communities</h1>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <Plus className="h-4 w-4 mr-2" />
                Create Community
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl mx-4 w-[calc(100%-2rem)]">
              <DialogHeader>
                <DialogTitle>Create a New Community</DialogTitle>
              </DialogHeader>
              <CreateCommunityForm onSubmit={createCommunity.mutateAsync} />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {communities.map(community => (
          <Dialog key={community.id}>
            <DialogTrigger asChild>
              <div>
                <Card className="cursor-pointer hover:shadow-lg transition-shadow group">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{community.name}</span>
                      <div className="flex gap-2">
                        {community.sdgGoals.map(goal => (
                          <SDGIcon key={goal} goal={goal} className="h-6 w-6" clickable={true} />
                        ))}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span className="truncate">{community.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <div className="flex items-center gap-2 text-sm cursor-pointer">
                            <Users className="h-4 w-4 shrink-0" />
                            <span>{community.members} members</span>
                          </div>
                        </HoverCardTrigger>
                        <HoverCardContent align="start" className="w-80">
                          <ScrollArea className="h-[300px] w-full">
                            <div className="space-y-2">
                              {community.membersList?.map((member, index) => (
                                <div key={index} className="flex items-center gap-3 p-2">
                                  <Avatar className="h-8 w-8">
                                    <AvatarImage src={member.avatar} alt={member.name} />
                                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm">{member.name}</span>
                                </div>
                              ))}
                            </div>
                          </ScrollArea>
                        </HoverCardContent>
                      </HoverCard>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={(e) => handleDeleteClick(e, community)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </DialogTrigger>
            <CommunityModal community={community} />
          </Dialog>
        ))}
      </div>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure you want to delete this community?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the community
              "{communityToDelete?.name}" and remove it from the database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setCommunityToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => communityToDelete && deleteCommunity(communityToDelete.id)}
              className="bg-red-500 hover:bg-red-600 focus:ring-red-500"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function CommunityModal({ community }: { community: Community }) {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [createChallengeDialogOpen, setCreateChallengeDialogOpen] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    const joinedCommunities = getJoinedCommunities();
    setIsJoined(joinedCommunities.includes(community.id));
  }, [community.id]);

  const handleJoinCommunity = () => {
    const joinedCommunities = getJoinedCommunities();
    if (!isJoined) {
      const storedCommunities = getStoredCommunities();
      const updatedCommunities = storedCommunities.map(c =>
        c.id === community.id ? { ...c, members: c.members + 1 } : c
      );
      localStorage.setItem('communities', JSON.stringify(updatedCommunities));

      const updated = [...joinedCommunities, community.id];
      localStorage.setItem('joinedCommunities', JSON.stringify(updated));
      setIsJoined(true);

      queryClient.invalidateQueries({ queryKey: ['communities'] });

      toast({
        title: "Community Joined! 🌱",
        description: `You've successfully joined ${community.name}!`,
        className: "bg-green-50 border-green-200",
      });
    }
  };

  const handleCreateChallenge = async (values: any) => {
    // Here you would typically make an API call to create the challenge
    console.log('Creating challenge:', values);

    toast({
      title: "Challenge Created! 🎯",
      description: "Your community challenge has been created successfully.",
      className: "bg-green-50 border-green-200",
    });

    setCreateChallengeDialogOpen(false);
  };

  return (
    <DialogContent className="sm:max-w-lg mx-4 w-[calc(100%-2rem)] p-0">
      <DialogHeader className="p-4 border-b">
        <DialogTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          {community.name}
        </DialogTitle>
      </DialogHeader>
      <ScrollArea className="max-h-[calc(80vh-8rem)]">
        <div className="p-4 space-y-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{community.location}</span>
          </div>
          <p>{community.description}</p>
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">SDG Alignment</h3>
            <div className="flex flex-wrap gap-4">
              {community.sdgGoals.map(goal => (
                <div key={goal} className="flex items-center gap-2">
                  <SDGIcon goal={goal} className="h-8 w-8" clickable={false} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            {!isJoined ? (
              <Button
                className="flex-1"
                onClick={handleJoinCommunity}
              >
                Join Community
              </Button>
            ) : (
              <Dialog open={createChallengeDialogOpen} onOpenChange={setCreateChallengeDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="flex-1">
                    Create Challenge
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md mx-4 w-[calc(100%-2rem)] p-0">
                  <DialogHeader className="p-4 border-b">
                    <DialogTitle>Create Community Challenge</DialogTitle>
                  </DialogHeader>
                  <ScrollArea className="max-h-[calc(80vh-8rem)]">
                    <div className="p-4">
                      <CreateChallengeForm
                        onSubmit={handleCreateChallenge}
                        onClose={() => setCreateChallengeDialogOpen(false)}
                        communityId={community.id}
                        communityName={community.name}
                      />
                    </div>
                  </ScrollArea>
                </DialogContent>
              </Dialog>
            )}
            <Button
              variant="outline"
              onClick={() => setIsShareModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </ScrollArea>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={community.name}
        type="community"
        id={community.id}
        description={community.description}
      />
    </DialogContent>
  );
}