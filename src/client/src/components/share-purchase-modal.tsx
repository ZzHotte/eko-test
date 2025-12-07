import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Share2, Twitter, Facebook, Linkedin } from "lucide-react";

interface SharePurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  purchase: {
    title: string;
    seller: string;
    ecoCoins: number;
    impact?: string;
  };
}

export function SharePurchaseModal({
  isOpen,
  onClose,
  purchase,
}: SharePurchaseModalProps) {
  const shareText = `I just made a sustainable purchase on EkoEarn! 🌱\n\nI bought "${purchase.title}" from ${purchase.seller} using ${purchase.ecoCoins} eco-coins.\n\n${purchase.impact ? `Environmental Impact: ${purchase.impact}` : ''}\n\nJoin me in making eco-friendly choices! 🌍`;

  const shareUrl = window.location.origin;

  const handleShare = (platform: string) => {
    let shareUrl = '';
    const encodedText = encodeURIComponent(shareText);

    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}&quote=${encodedText}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(window.location.origin)}&title=${encodeURIComponent('My Sustainable Purchase on EkoEarn')}&summary=${encodedText}`;
        break;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Share Your Sustainable Purchase
          </DialogTitle>
          <DialogDescription>
            Let your network know about your eco-friendly choice!
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-3 gap-4 py-4">
          <Button
            className="flex flex-col items-center gap-2 h-auto py-4"
            variant="outline"
            onClick={() => handleShare('twitter')}
          >
            <Twitter className="h-5 w-5 text-[#1DA1F2]" />
            <span className="text-sm">Twitter</span>
          </Button>

          <Button
            className="flex flex-col items-center gap-2 h-auto py-4"
            variant="outline"
            onClick={() => handleShare('facebook')}
          >
            <Facebook className="h-5 w-5 text-[#4267B2]" />
            <span className="text-sm">Facebook</span>
          </Button>

          <Button
            className="flex flex-col items-center gap-2 h-auto py-4"
            variant="outline"
            onClick={() => handleShare('linkedin')}
          >
            <Linkedin className="h-5 w-5 text-[#0077B5]" />
            <span className="text-sm">LinkedIn</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}