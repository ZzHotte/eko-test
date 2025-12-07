import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Coins, Award, Gift, ShoppingBag, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface EcoWalletInfoProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EcoWalletInfo({ isOpen, onClose }: EcoWalletInfoProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[85vw] sm:w-[500px] max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Coins className="h-6 w-6 text-primary" />
            About Eko-Coins Wallet
          </DialogTitle>
          <DialogDescription>
            Your digital wallet for tracking and using your earned eko-coins
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="pr-4">
          <div className="space-y-6">
            <p className="text-justify">
              The Eko-Coins Wallet is your digital account for all sustainability-related rewards on EkoEarn. 
              As you complete eco-friendly actions and challenges, you'll earn eko-coins that accumulate in your wallet.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-green-50 border-green-100">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-green-100 p-2 rounded-full">
                      <Leaf className="h-5 w-5 text-green-600" />
                    </div>
                    <h3 className="font-medium">Earn Eko-Coins</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Complete sustainable actions, participate in challenges, watch educational videos, and join community events.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-100">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <ShoppingBag className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="font-medium">Spend Eko-Coins</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Purchase sustainable products in our marketplace or exchange for real-world eco-friendly rewards from our partners.
                  </p>
                </CardContent>
              </Card>
            </div>

            <h3 className="text-lg font-medium mt-6">Wallet Features</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Award className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Balance Tracking</p>
                  <p className="text-sm text-muted-foreground">
                    Monitor your current balance and see how many eko-coins you've accumulated over time.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Gift className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Gift Coins</p>
                  <p className="text-sm text-muted-foreground">
                    Share your eko-coins with friends and family to spread environmental awareness.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <ShoppingBag className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <p className="font-medium">Transaction History</p>
                  <p className="text-sm text-muted-foreground">
                    View detailed records of all your earnings, purchases, sales, and redemptions.
                  </p>
                </div>
              </li>
            </ul>

            <div className="bg-blue-50 p-4 rounded-lg mt-4">
              <p className="text-sm text-center font-medium text-blue-700">
                Your functional Eko-Coins Wallet is accessible at any time through the Eko-Coins balance display in the navigation bar.
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}