import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Award,
  Users,
  Calendar as CalendarIcon,
  Trophy,
  LayoutGrid,
  Share2,
  Bike,
  ArrowLeft,
  Trash2,
} from "lucide-react";
import { SDGIcon } from "@/components/sdg-icon";
import { CreateChallengeForm } from "@/components/create-challenge-form";
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { ChallengeProgress } from "@/components/challenge-progress";
import { CHALLENGE_TYPES, COMMUNITY_CHALLENGE_TYPES } from "@shared/schema";
import { ShareModal } from "@/components/share-modal";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserChat } from "@/components/user-chat";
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
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

interface Challenge {
  id: number;
  title: string;
  participants: number;
  daysLeft: number;
  description: string;
  sdgGoals: readonly number[];
  points: number;
  endDate: Date;
  targetValue: number;
  progress?: number;
  unit: string;
  validationType:
    | "PHOTO"
    | "GPS"
    | "TICKET"
    | "METER"
    | "PHOTO_WITH_DESCRIPTION";
  validationRequired?: string;
  challengeType: string;
  creatorOrgId?: string | null;
  membersList?: {
    id?: number;
    name: string;
    avatar?: string;
    online?: boolean;
  }[];
}

const fetchUserNotifications = async (userId: number | undefined) => {
  if (!userId) return [];
  try {
    const res = await fetch(`/api/notifications/user/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch notifications");
    return await res.json();
  } catch (err) {
    console.error("Fetch notifications error:", err);
    return [];
  }
};

const getStoredChallenges = async (
  currentUserOrgId?: string | null | undefined
): Promise<Challenge[]> => {
  try {
    const response = await fetch("/api/challenges");
    if (!response.ok)
      throw new Error(`Failed to fetch challenges: ${response.statusText}`);
    const allChallenges: Challenge[] = await response.json();

    const filteredChallenges = allChallenges.filter((challenge) => {
      if (!currentUserOrgId) return false;
      return challenge.creatorOrgId === currentUserOrgId;
    });

    // Calculate daysLeft for each challenge
    const challengesWithDaysLeft = filteredChallenges.map((challenge: any) => {
      const endDate = new Date(challenge.endDate);
      const currentDate = new Date();
      const timeDifference = endDate.getTime() - currentDate.getTime();
      const daysLeft = Math.max(
        0,
        Math.ceil(timeDifference / (1000 * 3600 * 24))
      );

      return {
        ...challenge,
        daysLeft: daysLeft,
      };
    });

    return challengesWithDaysLeft;
  } catch (error) {
    console.error("Error loading challenges:", error);
    return [];
  }
};

const getJoinedChallenges = async (
  userId: number | undefined
): Promise<number[]> => {
  try {
    if (!userId) {
      console.warn("User not logged in. Cannot fetch joined challenges.");
      return [];
    }
    const response = await fetch(`/api/challenges/user/${userId}`);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch joined challenges: ${response.statusText}`
      );
    }
    const data = await response.json();
    return data.map((joinRecord: any) => joinRecord.challengeId);
  } catch (error) {
    console.error("Error loading joined challenges:", error);
    return [];
  }
};

const joinChallenge = async (challengeId: number, userId: number) => {
  try {
    const response = await fetch(`/api/challenges/${challengeId}/join`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId }),
    });
    if (!response.ok) {
      throw new Error(`Failed to join challenge: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error joining challenge:", error);
    return null;
  }
};

const createChallenge = async (challenge: Partial<Challenge>) => {
  try {
    const response = await fetch("/api/challenges", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(challenge),
    });
    if (!response.ok) {
      throw new Error(`Failed to create challenge: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating challenge:", error);
    return null;
  }
};

const deleteChallenge = async (challengeId: number) => {
  try {
    const response = await fetch(`/api/challenges/${challengeId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Challenge not found");
      }
      throw new Error(`Failed to delete challenge: ${response.statusText}`);
    }
    if (response.status === 204) {
      return true;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error deleting challenge:", error);
    return null;
  }
};

function ChallengeModal({
  challenge,
  onStartChat,
}: {
  challenge: Challenge;
  onStartChat: (user: { id: number; name: string; avatar?: string }) => void;
}) {
  const queryClient = useQueryClient();
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isJoined, setIsJoined] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const { toast } = useToast();
  const { user } = useContext(AuthContext);
  const userId = user ? Number(user.id) : 1;

  useEffect(() => {
    const checkJoined = async () => {
      const joinedChallenges = await getJoinedChallenges(userId);
      setIsJoined(joinedChallenges.includes(challenge.id));
    };
    checkJoined();
    console.log("Checking if joined challenge", isJoined);
  }, [challenge.id, user]);

  const handleProgressUpdate = (progress: number) => {
    toast({
      title: "Progress Submitted! 🌱",
      description: "Your activity has been submitted for verification.",
      className: "bg-yellow-50 border-yellow-200",
    });

    setTimeout(() => {
      toast({
        title: "Activity Verified! 🎉",
        description: `Your activity has been verified! You've earned ${
          challenge.points / challenge.targetValue
        } eco-coins.`,
        className: "bg-green-50 border-green-200",
      });
    }, 5000);
  };

  const handleJoinChallenge = async () => {
    if (!user?.id) {
      toast({
        title: "Join Failed",
        description: "Please log in to join a challenge.",
        className: "bg-red-50 border-red-200",
      });
      return;
    }
    if (!isJoined) {
      try {
        const result = await joinChallenge(challenge.id, userId);
        if (result) {
          setIsJoined(true);
          setShowProgress(true);
          toast({
            title: "Challenge Joined! 🎉",
            description: `You've successfully joined the "${challenge.title}" challenge.`,
            className: "bg-green-50 border-green-200",
          });
          queryClient.invalidateQueries({ queryKey: ["challenges"] });
        }
      } catch (error) {
        console.error("Error joining challenge:", error);
        toast({
          title: "Join Failed",
          description: "Failed to join challenge. Please try again later.",
          className: "bg-red-50 border-red-200",
        });
      }
    }
  };

  return (
    <DialogContent className="sm:max-w-xl mx-4 w-[calc(100%-2rem)] p-4 sm:p-6">
      {isJoined && showProgress ? (
        <ChallengeProgress
          challenge={{
            ...challenge,
            targetValue: challenge.targetValue || 100,
            currentValue: challenge.progress || 0,
            unit: challenge.unit || "points",
          }}
          onProgressUpdate={handleProgressUpdate}
          onBack={() => setShowProgress(false)}
        />
      ) : (
        <>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              {challenge.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <HoverCard>
                <HoverCardTrigger asChild>
                  <div className="flex items-center gap-2 cursor-pointer">
                    <Users className="h-4 w-4" />
                    <span>{challenge.participants} participants</span>
                  </div>
                </HoverCardTrigger>
                <HoverCardContent align="start" className="w-80">
                  <ScrollArea className="h-[300px] w-full pr-4">
                    <div className="space-y-2">
                      {challenge.membersList?.map((member, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded-lg cursor-pointer"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (member.online) {
                              onStartChat({
                                id: member.id || index + 1,
                                name: member.name,
                                avatar: member.avatar,
                              });
                            }
                          }}
                        >
                          <div className="relative">
                            <Avatar className="h-8 w-8">
                              <AvatarImage
                                src={member.avatar}
                                alt={member.name}
                              />
                              <AvatarFallback>
                                {member.name
                                  .split(" ")
                                  .map((n: string) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            {member.online && (
                              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-white" />
                            )}
                          </div>
                          <span className="text-sm">{member.name}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </HoverCardContent>
              </HoverCard>
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                <span>{challenge.daysLeft} days left</span>
              </div>
            </div>
            <p>{challenge.description}</p>
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-2">SDG Alignment</h3>
              <div className="flex flex-wrap gap-4">
                {challenge.sdgGoals.map((goal) => (
                  <div key={goal} className="flex items-center gap-2">
                    <SDGIcon goal={goal} className="h-8 w-8" clickable={true} />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                className="flex-1"
                onClick={handleJoinChallenge}
                disabled={isJoined}
              >
                {isJoined ? "Already Joined" : "Join Challenge"}
              </Button>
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
        </>
      )}

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title={challenge.title}
        type="challenge"
        id={challenge.id}
        description={challenge.description}
      />
    </DialogContent>
  );
}

const MemberStatus = ({ online }: { online: boolean }) => (
  <div className="flex items-center gap-2">
    {online ? (
      <>
        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs text-green-600 font-medium">Online</span>
      </>
    ) : (
      <span className="text-xs text-muted-foreground">Offline</span>
    )}
  </div>
);

const renderMemberList = (members: any[]) => (
  <div className="space-y-2">
    {members.map((member, index) => (
      <div
        key={index}
        className={`flex items-center justify-between p-2 rounded-lg ${
          member.online ? "hover:bg-primary/5 cursor-pointer" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Avatar className="h-8 w-8">
              <AvatarImage src={member.avatar} alt={member.name} />
              <AvatarFallback>
                {member.name
                  .split(" ")
                  .map((n: string) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {member.online && (
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full ring-2 ring-background" />
            )}
          </div>
          <span className="text-sm font-medium">{member.name}</span>
        </div>
        <MemberStatus online={!!member.online} />
      </div>
    ))}
  </div>
);

const getFeaturedChallenge = (challenges: Challenge[]) => {
  if (!challenges || challenges.length === 0) return null;

  // Include initial challenges if no user-created ones exist
  const allChallenges = challenges.length === 0 ? [] : challenges;

  const gpsBasedChallenges = allChallenges.filter(
    (challenge) => challenge.validationType === "GPS"
  );

  if (gpsBasedChallenges.length > 0) {
    return gpsBasedChallenges[
      Math.floor(Math.random() * gpsBasedChallenges.length)
    ];
  }

  return allChallenges[Math.floor(Math.random() * allChallenges.length)];
};

const FeaturedChallengeCard = ({
  challenge,
  onJoin,
}: {
  challenge: Challenge;
  onJoin: (challenge: Challenge) => void;
}) => {
  if (!challenge) return null;

  return (
    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Bike className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-semibold">Featured Challenge</h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{challenge.participants} participants</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-medium">{challenge.title}</h4>
            <p className="text-sm text-muted-foreground">
              Complete {challenge.targetValue} {challenge.unit} to earn{" "}
              {challenge.points} eco-coins
            </p>
          </div>
          <Button onClick={() => onJoin(challenge)}>Join Now</Button>
        </div>
      </CardContent>
    </Card>
  );
};

const Challenges = () => {
  const { user } = useContext(AuthContext);
  const currentUserOrgId = user?.institutionId;
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "calendar">("grid");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [chatUser, setChatUser] = useState<{
    id: number;
    name: string;
    avatar?: string;
  } | null>(null);
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false);
  const [notifications, setNotifications] = useState<
    {
      id: number;
      title: string;
      message: string;
    }[]
  >([]);
  const userId = user ? Number(user.id) : 1;
  const [featuredChallenge, setFeaturedChallenge] = useState<Challenge | null>(
    null
  );
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(
    null
  );
  const [location, setLocation] = useLocation();

  // State for deletion confirmation
  const [challengeToDelete, setChallengeToDelete] = useState<Challenge | null>(
    null
  );
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = (e: React.MouseEvent, challenge: Challenge) => {
    e.stopPropagation(); // Prevent dialog from opening
    setChallengeToDelete(challenge);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!challengeToDelete) return;

    const result = await deleteChallenge(challengeToDelete.id);
    if (result) {
      setDeleteDialogOpen(false);
      setChallengeToDelete(null);
      toast({
        title: "Challenge Deleted",
        description: "The challenge has been successfully deleted.",
        className: "bg-red-50 border-red-200",
      });
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      // Update featured challenge if needed
      if (featuredChallenge?.id === challengeToDelete.id) {
        const storedChallenges = await getStoredChallenges();
        setFeaturedChallenge(getFeaturedChallenge(storedChallenges));
      }
    } else {
      toast({
        title: "Deletion Failed",
        description: "Failed to delete the challenge. Please try again later.",
        className: "bg-red-50 border-red-200",
      });
    }
  };

  const { data: challenges = [] } = useQuery({
    queryKey: ["challenges", currentUserOrgId],
    queryFn: () => getStoredChallenges(currentUserOrgId),
  });

  const getChallengesForDate = (date: Date) => {
    return challenges.filter((challenge) => {
      const endDate = new Date(challenge.endDate);
      return format(endDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd");
    });
  };

  const createChallengeMutation = useMutation({
    mutationFn: createChallenge,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      toast({
        title: "Challenge Created! 🌱",
        description: "Your eco-challenge has been created successfully.",
        className: "bg-green-50 border-green-200",
      });
      setCreateDialogOpen(false);
    },
    onError: (error) => {
      console.error("Error creating challenge:", error);
      toast({
        title: "Creation Failed",
        description: "Failed to create challenge. Please try again later.",
        className: "bg-red-50 border-red-200",
      });
    },
  });

  const handleMemberClick = (member: any, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (member.online) {
      setChatUser({
        id: member.id || Date.now(),
        name: member.name,
        avatar: member.avatar,
      });
    }
  };
  useEffect(() => {
    if (userId) {
      fetchUserNotifications(userId).then((data) => {
        const list = Array.isArray(data) ? data : [];
        setNotifications(list);
        if (list.length > 0) {
          setNotificationDialogOpen(true);
        }
      });
    }
  }, [userId]);

  useEffect(() => {
    // Initial setup of featured challenge
    setFeaturedChallenge(getFeaturedChallenge(challenges));

    // Set up rotation interval
    const rotationInterval = setInterval(() => {
      setFeaturedChallenge((prevChallenge) => {
        const currentIndex = challenges.findIndex(
          (c) => c.id === prevChallenge?.id
        );
        const nextIndex = (currentIndex + 1) % challenges.length;
        return challenges[nextIndex];
      });
    }, 5000);

    // Cleanup interval on unmount
    return () => clearInterval(rotationInterval);
  }, [challenges]);

  // Mark a notification as read for the current user and remove from list
  const markNotificationAsRead = async (notificationId: number) => {
    try {
      const res = await fetch(
        `/api/notifications/user/${userId}/read/${notificationId}`,
        {
          method: "POST",
        }
      );
      if (!res.ok) throw new Error("Failed to mark notification as read");
      // remove notification from local state
      setNotifications((prev: any[]) =>
        prev.filter((n) => n.id !== notificationId)
      );
      toast({
        title: "Marked as read",
        description: "Notification marked as read.",
        className: "bg-green-50 border-green-200",
      });
    } catch (err) {
      console.error(err);
      toast({
        title: "Error",
        description: "Unable to mark notification as read",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="max-w-screen-xl mx-auto p-4 pb-20 md:pb-4 space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation("/")}
          className="h-10 w-10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold">Challenges</h1>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() =>
                setViewMode(viewMode === "grid" ? "calendar" : "grid")
              }
            >
              {viewMode === "grid" ? (
                <>
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Calendar View
                </>
              ) : (
                <>
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Grid View
                </>
              )}
            </Button>
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full sm:w-auto">
                  <Award className="h-4 w-4 mr-2" />
                  Create Challenge
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-xl mx-4 max-h-[80vh] overflow-y-auto p-4 sm:p-6">
                <DialogHeader>
                  <DialogTitle>Create New Challenge</DialogTitle>
                </DialogHeader>
                <CreateChallengeForm
                  onSubmit={async (values) => {
                    const challengeType = values.challengeType;
                    const challengeConfig =
                      CHALLENGE_TYPES[
                        challengeType as keyof typeof CHALLENGE_TYPES
                      ];

                    if (!challengeConfig) {
                      throw new Error(
                        `Invalid challenge type: ${challengeType}`
                      );
                    }
                    const challengeData = {
                      title: values.title,
                      description: values.description,
                      type: challengeType,
                      targetValue: values.duration,
                      unit: challengeConfig.unit,
                      sdgGoals: challengeConfig.sdgGoals,
                      points:
                        challengeConfig.pointsPerActivity * values.duration,
                      createdBy: user?.id,
                      startDate: new Date(values.startDate),
                      endDate: new Date(values.endDate),
                      status:
                        new Date().setHours(0, 0, 0, 0) <
                        new Date(values.startDate).setHours(0, 0, 0, 0)
                          ? "upcoming"
                          : "active",
                      validationType: values.validationType,
                    };
                    const challenge = await createChallengeMutation.mutateAsync(
                      challengeData
                    );
                    return challenge;
                  }}
                  onClose={() => setCreateDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {featuredChallenge && (
        <FeaturedChallengeCard
          challenge={featuredChallenge}
          onJoin={(challenge) => setSelectedChallenge(challenge)}
        />
      )}

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {challenges.map((challenge) => (
            <Dialog key={challenge.id}>
              <DialogTrigger asChild>
                <Card
                  className="cursor-pointer hover:shadow-lg transition-shadow group"
                  onClick={() => setSelectedChallenge(challenge)}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{challenge.title}</span>
                      <div className="flex gap-2">
                        {challenge.sdgGoals.map((goal) => (
                          <SDGIcon
                            key={goal}
                            goal={goal}
                            className="h-6 w-6"
                            clickable={true}
                          />
                        ))}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <div className="flex items-center gap-2 cursor-pointer">
                            <Users className="h-4 w-4" />
                            <span>{challenge.participants} participants</span>
                          </div>
                        </HoverCardTrigger>
                        <HoverCardContent align="start" className="w-80">
                          <ScrollArea className="h-[300px] w-full pr-4">
                            {renderMemberList(challenge.membersList || [])}
                          </ScrollArea>
                        </HoverCardContent>
                      </HoverCard>
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-4 w-4" />
                        <span>{challenge.daysLeft} days left</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Trophy className="h-4 w-4 text-primary" />
                        <span className="font-medium">
                          {challenge.points} eko-coins
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => handleDeleteClick(e, challenge)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
            </Dialog>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg p-4">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="mx-auto"
            modifiers={{
              hasChallenges: challenges.map(
                (challenge) => new Date(challenge.endDate)
              ),
            }}
            modifiersStyles={{
              hasChallenges: {
                backgroundColor: "hsl(var(--primary) / 0.1)",
                color: "hsl(var(--primary))",
                fontWeight: "bold",
              },
            }}
          />
          {selectedDate && getChallengesForDate(selectedDate).length > 0 && (
            <div className="mt-6 space-y-4">
              <h2 className="text-lg font-semibold">
                Challenges ending on {format(selectedDate, "MMMM d, yyyy")}
              </h2>
              <div className="grid gap-4">
                {getChallengesForDate(selectedDate).map((challenge) => (
                  <Dialog key={challenge.id}>
                    <DialogTrigger asChild>
                      <Card
                        className="cursor-pointer hover:shadow-lg transition-shadow group"
                        onClick={() => setSelectedChallenge(challenge)}
                      >
                        <CardContent className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-4">
                            {challenge.sdgGoals.map((goal) => (
                              <SDGIcon
                                key={goal}
                                goal={goal}
                                className="h-6 w-6"
                                clickable={true}
                              />
                            ))}
                            <div>
                              <h3 className="font-medium">{challenge.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                {challenge.participants} participants
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-2">
                              <Trophy className="h-4 w-4 text-primary" />
                              <span>{challenge.points} eko-coins</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={(e) => handleDeleteClick(e, challenge)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity ml-2"
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                  </Dialog>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {selectedChallenge && (
        <Dialog
          open={!!selectedChallenge}
          onOpenChange={(open) => !open && setSelectedChallenge(null)}
        >
          <ChallengeModal
            challenge={selectedChallenge}
            onStartChat={(user) => setChatUser(user)}
          />
        </Dialog>
      )}

      {chatUser && (
        <UserChat targetUser={chatUser} onClose={() => setChatUser(null)} />
      )}

      {/* Notification Dialog */}
      <Dialog
        open={notificationDialogOpen}
        onOpenChange={setNotificationDialogOpen}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Notifications</DialogTitle>
            <DialogDescription>
              Recent notifications relevant to you. Tap a notification to mark
              it as read.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-2 py-4">
            {notifications.length === 0 ? (
              <div className="text-sm text-muted-foreground">
                No new notifications
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="border rounded-lg p-3 flex items-start justify-between"
                  >
                    <div>
                      <div className="font-medium">{n.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {n.message}
                      </div>
                    </div>
                    <div className="pl-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markNotificationAsRead(n.id)}
                      >
                        Mark read
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setNotificationDialogOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure you want to delete this challenge?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              challenge "{challengeToDelete?.title}" and remove it from the
              database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setChallengeToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-500 hover:bg-red-600 focus:ring-red-500"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Challenges;
