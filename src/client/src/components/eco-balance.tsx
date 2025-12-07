import { useQuery } from "@tanstack/react-query";
import { Coins } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function EcoBalance() {
  const { data: balance, isLoading } = useQuery({
    queryKey: ['/api/eco-coins/balance/1'], // TODO: Replace with actual user ID
    retry: false
  });

  if (isLoading) {
    return <Skeleton className="h-6 w-24" />;
  }

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
      <Coins className="h-4 w-4 text-primary" />
      <span className="font-medium">{balance?.balance.toFixed(2) || '0.00'}</span>
    </div>
  );
}
