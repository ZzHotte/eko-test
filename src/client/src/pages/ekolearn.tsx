import { ArrowLeft, BookOpen, Play, Newspaper, Plus, ThumbsUp, MessageSquare, Share2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { useState } from "react";
import { VideoUploadModal } from "@/components/video-upload-modal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Video } from "@shared/schema";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast, toast } from "@/hooks/use-toast";

interface VideoCardProps {
  video: Video;
  onLike: () => void;
  onComment: () => void;
  onShare: () => void;
  onDelete: () => void;
}

function VideoCard({ video, onLike, onComment, onShare, onDelete }: VideoCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <video 
          poster={video.thumbnailUrl || "https://placehold.co/600x400"}
          controls
          preload="metadata"
          playsInline
          webkit-playsinline="true"
          muted={false}
          className="w-full h-48 object-cover"
          onError={(e) => {
            console.error("Video playback error:", e);
            // Set fallback image if video fails to load
            (e.target as HTMLVideoElement).poster = "https://placehold.co/600x400/FF0000/FFFFFF?text=Video+Unavailable";
            // Add error message
            (e.target as HTMLVideoElement).insertAdjacentHTML('afterend', 
              '<div class="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-sm">Video unavailable</div>');
          }}
        >
          {/* Provide multiple source formats for better compatibility */}
          <source src={video.videoUrl} type="video/mp4" />
          {/* Fallback message */}
          Your browser does not support the video tag.
        </video>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-lg line-clamp-2">{video.title}</h3>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-100">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Video</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this video? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={onDelete} className="bg-red-500 hover:bg-red-600">
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={`https://avatar.vercel.sh/${video.userId}`} />
              <AvatarFallback>UN</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">Jane D.</span>
          </div>
          <span className="text-sm text-primary">Earn 0.5 eko-coins</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <button
              onClick={onLike}
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <ThumbsUp className="h-4 w-4" />
              <span>{video.likes}</span>
            </button>
            <button
              onClick={onComment}
              className="flex items-center gap-1 hover:text-primary transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Comment</span>
            </button>
          </div>
          <button
            onClick={onShare}
            className="flex items-center gap-1 hover:text-primary transition-colors"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function EkoLearn() {
  const [, setLocation] = useLocation();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: videos = [] } = useQuery<Video[]>({
    queryKey: ["/api/videos"],
  });

  const deleteVideo = useMutation({
    mutationFn: async (videoId: number) => {
      const response = await fetch(`/api/videos/${videoId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete video');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
      toast({
        title: "Video deleted",
        description: "The video has been successfully deleted.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete video",
        variant: "destructive",
      });
    },
  });

  const handleLike = (videoId: number) => {
    // TODO: Implement like functionality
    console.log("Like video:", videoId);
  };

  const handleComment = (videoId: number) => {
    // TODO: Implement comment functionality
    console.log("Comment on video:", videoId);
  };

  const handleShare = (videoId: number) => {
    // TODO: Implement share functionality
    console.log("Share video:", videoId);
  };

  const handleDelete = (videoId: number) => {
    deleteVideo.mutate(videoId);
  };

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
        <div className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold">EkoLearn</h1>
        </div>
      </div>

      {/* Section 1: Community Tips & Tricks Videos */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <Play className="h-5 w-5 text-primary" />
            Community Tips & Tricks Videos
          </h2>
          <Button 
            onClick={() => setIsUploadModalOpen(true)}
            className="bg-green-500 hover:bg-green-600"
          >
            <Plus className="h-4 w-4 mr-2" />
            Upload Video
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onLike={() => handleLike(video.id)}
              onComment={() => handleComment(video.id)}
              onShare={() => handleShare(video.id)}
              onDelete={() => handleDelete(video.id)}
            />
          ))}
        </div>
      </section>

      {/* Section 2: Latest Articles and Stories */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-primary" />
          Latest Articles and Stories
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_ARTICLES.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="font-semibold text-xl mb-3">{article.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div>
                    <p className="font-medium">{article.author}</p>
                    <p>{new Date(article.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center">
                    {article.id === 1 && (
                      <Button 
                        variant="link" 
                        className="text-primary p-0 h-auto mr-3"
                        onClick={() => setLocation('/ekoverse')}
                      >
                        Visit EkoVerse
                      </Button>
                    )}
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <VideoUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  );
}

const MOCK_ARTICLES: Article[] = [
  {
    id: 1,
    title: "Introducing EkoVerse: Your Digital Sustainability Twin",
    author: "Alex Terra",
    date: "2025-03-26",
    readTime: "4 min read",
    excerpt: "Explore how your real-world eco-actions shape your personal digital ecosystem in our new EkoVerse feature..."
  },
  {
    id: 2,
    title: "The Rise of Sustainable Fashion",
    author: "Emma Green",
    date: "2025-03-20",
    readTime: "5 min read",
    excerpt: "Discover how the fashion industry is transforming to meet environmental challenges..."
  },
  {
    id: 3,
    title: "Urban Gardening Revolution",
    author: "Mike Nature",
    date: "2025-03-18",
    readTime: "8 min read",
    excerpt: "Learn how city dwellers are turning their balconies and rooftops into thriving gardens..."
  },
  {
    id: 4,
    title: "The Future of Renewable Energy",
    author: "Dr. Sarah Power",
    date: "2025-03-15",
    readTime: "10 min read",
    excerpt: "Exploring the latest innovations in sustainable energy production..."
  }
];

interface Article {
  id: number;
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
}