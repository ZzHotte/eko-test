import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { Coins, Send, Gift } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EcoCoinGiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGift: (amount: number, recipientId: number, message: string) => Promise<void>;
}

export function EcoCoinGiftModal({ isOpen, onClose, onGift }: EcoCoinGiftModalProps) {
  const [amount, setAmount] = useState<string>("");
  const [recipientId, setRecipientId] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);
  const { toast } = useToast();

  const handleGift = async () => {
    if (!amount || !recipientId || !message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsAnimating(true);
      await onGift(Number(amount), Number(recipientId), message);
      toast({
        title: "Gift Sent! 🎉",
        description: "Your eco-coins have been gifted successfully",
        className: "bg-green-50 border-green-200",
      });
      handleClose();
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send gift",
        variant: "destructive",
      });
    } finally {
      setIsAnimating(false);
    }
  };

  const handleClose = () => {
    setAmount("");
    setRecipientId("");
    setMessage("");
    setIsAnimating(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[85vw] sm:w-[425px] p-3 sm:p-6">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-lg sm:text-2xl font-bold flex items-center gap-2">
            <Gift className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />
            Gift Eco-Coins
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Amount</label>
            <div className="relative">
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="pl-8"
              />
              <Coins className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Recipient ID</label>
            <Input
              type="number"
              value={recipientId}
              onChange={(e) => setRecipientId(e.target.value)}
              placeholder="Enter recipient's ID"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Message</label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a personal message..."
              className="min-h-[60px] sm:min-h-[80px]"
            />
          </div>
        </div>

        <AnimatePresence>
          {isAnimating && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="absolute -inset-4"
                  animate={{
                    scale: [1, 1.5],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                >
                  <Coins className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
                </motion.div>
                <Coins className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex justify-end gap-2 mt-2">
          <Button variant="outline" onClick={handleClose} className="px-2 sm:px-4 text-sm">
            Cancel
          </Button>
          <Button onClick={handleGift} className="gap-1 px-2 sm:px-4 text-sm">
            <Send className="h-3 w-3 sm:h-4 sm:w-4" />
            Send Gift
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}