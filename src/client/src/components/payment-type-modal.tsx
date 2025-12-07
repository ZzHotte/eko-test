import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Coins, DollarSign } from "lucide-react";

interface PaymentTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPaymentType: (type: 'usd' | 'eco-coins') => void;
  listing?: {
    title: string;
    seller: string;
    priceUSD: number;
    priceCoins: number;
  };
}

export function PaymentTypeModal({
  isOpen,
  onClose,
  onSelectPaymentType,
  listing,
}: PaymentTypeModalProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleEkoCoinsSelect = () => {
    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    setShowConfirmation(false);
    onSelectPaymentType('eco-coins');
  };

  const handleClose = () => {
    setShowConfirmation(false);
    onClose();
  };

  if (showConfirmation && listing) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Purchase</DialogTitle>
            <DialogDescription>
              You are about to purchase:
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              <p><strong>Item:</strong> {listing.title}</p>
              <p><strong>Seller:</strong> {listing.seller}</p>
              <p><strong>Price:</strong> {listing.priceCoins} Eko-coins</p>
            </div>
          </div>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setShowConfirmation(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>
              Confirm Purchase
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Payment Type</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 pt-4">
          <Button
            className="flex flex-col items-center gap-2 h-auto py-4"
            onClick={() => onSelectPaymentType('usd')}
          >
            <DollarSign className="h-6 w-6" />
            <span>USD</span>
          </Button>
          <Button
            className="flex flex-col items-center gap-2 h-auto py-4"
            onClick={handleEkoCoinsSelect}
          >
            <Coins className="h-6 w-6" />
            <span>Eko-coins</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}