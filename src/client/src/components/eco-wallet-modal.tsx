import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ArrowDownRight, ArrowUpRight, Coins, Gift, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { EcoCoinGiftModal } from "./eco-coin-gift-modal";
import { useToast } from "@/hooks/use-toast";

interface EcoWalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EcoWalletModal({ isOpen, onClose }: EcoWalletModalProps) {
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch user's eko-coins balance
  const { data: balanceData } = useQuery({
    queryKey: ['/api/eco-coins/balance/1'], // TODO: Replace with actual user ID
  });

  // Fetch transaction history
  const { data: transactions } = useQuery({
    queryKey: ['/api/eco-coins/transactions/1'], // TODO: Replace with actual user ID
  });

  const handleDeleteTransaction = async (transactionId: number) => {
    try {
      const response = await fetch(`/api/eco-coins/transactions/${transactionId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete transaction');
      }

      // Show success message
      toast({
        title: "Success",
        description: "Transaction deleted successfully",
      });

      // Refresh transactions and balance
      queryClient.invalidateQueries(['/api/eco-coins/transactions/1']);
      queryClient.invalidateQueries(['/api/eco-coins/balance/1']);
    } catch (error) {
      console.error('Error deleting transaction:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to delete transaction",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[85vw] sm:w-[500px]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold flex items-center gap-2">
              <Coins className="h-6 w-6 text-primary" />
              Eko-Coins Wallet
            </DialogTitle>
            <Button
              onClick={() => setIsGiftModalOpen(true)}
              variant="outline"
              className="gap-2"
            >
              <Gift className="h-4 w-4" />
              Gift Coins
            </Button>
          </div>
        </DialogHeader>

        {/* Balance Display */}
        <div className="bg-primary/5 rounded-lg p-4 mb-4">
          <div className="text-sm text-muted-foreground">Current Balance</div>
          <div className="text-3xl font-bold text-primary">
            {balanceData?.balance?.toLocaleString()} Eko-coins
          </div>
        </div>

        {/* Transaction History */}
        <Tabs defaultValue="earned" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="earned">Earned</TabsTrigger>
            <TabsTrigger value="purchases">Purchases</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="redemptions">Redemptions</TabsTrigger>
          </TabsList>

          {['earned', 'purchases', 'sales', 'redemptions'].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <ScrollArea className="h-[300px] md:h-[400px] rounded-md border p-3 md:p-4">
                <div className="space-y-3">
                  {transactions?.filter((t: any) => {
                    switch (tab) {
                      case 'earned':
                        return t.type === 'EARNING';
                      case 'purchases':
                        return t.type === 'MARKETPLACE_PURCHASE';
                      case 'sales':
                        return t.type === 'MARKETPLACE_SALE';
                      case 'redemptions':
                        return t.type === 'PARTNER_REDEMPTION';
                      default:
                        return false;
                    }
                  }).map((transaction: any) => (
                    <div
                      key={transaction.id}
                      className="flex items-start gap-3 pb-3 border-b last:border-b-0 last:pb-0"
                    >
                      <div className={`shrink-0 p-2 rounded-full ${
                        transaction.amount > 0
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}>
                        {transaction.amount > 0 ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium">
                              {transaction.type === 'MARKETPLACE_PURCHASE' ? 'Purchase' :
                               transaction.type === 'MARKETPLACE_SALE' ? 'Sale' :
                               transaction.type === 'PARTNER_REDEMPTION' ? 'Partner Redemption' :
                               'Earning'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {transaction.description}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${
                              transaction.amount > 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}>
                              {transaction.amount > 0 ? '+' : ''}{transaction.amount} Eko-coins
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {format(new Date(transaction.createdAt), 'MMM d, yyyy')}
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* Add delete button for deletable transactions */}
                      {(tab === 'purchases' || tab === 'sales' || tab === 'redemptions') && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="shrink-0 h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => handleDeleteTransaction(transaction.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          ))}
        </Tabs>

        {/* Gift Modal */}
        <EcoCoinGiftModal
          isOpen={isGiftModalOpen}
          onClose={() => setIsGiftModalOpen(false)}
          onGift={async (amount, recipientId, message) => {
            try {
              const response = await fetch('/api/eco-coins/gift', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  senderId: 1, // TODO: Replace with actual user ID
                  recipientId,
                  amount,
                  message,
                }),
              });

              if (!response.ok) {
                throw new Error('Failed to send gift');
              }

              queryClient.invalidateQueries(['/api/eco-coins/balance/1']);
              queryClient.invalidateQueries(['/api/eco-coins/transactions/1']);

              toast({
                title: "Success",
                description: "Gift sent successfully!",
              });
            } catch (error) {
              console.error("Error sending gift:", error);
              toast({
                title: "Error",
                description: "Failed to send gift",
                variant: "destructive",
              });
            }
          }}
        />
      </DialogContent>
    </Dialog>
  );
}