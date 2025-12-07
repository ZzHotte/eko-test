import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

interface EcoCoinProps {
  x: number;
  y: number;
  onComplete: () => void;
  points?: number;
}

export function EcoCoin({ x, y, onComplete, points = 0 }: EcoCoinProps) {
  // Calculate a fixed target position in the top-right corner
  const targetX = window.innerWidth - 100;
  const targetY = 20;

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      initial={{ x, y, scale: 0, opacity: 0 }}
      animate={{
        x: targetX,
        y: targetY,
        scale: [0, 1.2, 1],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 1.5,
        ease: "easeOut",
        times: [0, 0.3, 0.7, 1]
      }}
      onAnimationComplete={onComplete}
    >
      <div className="bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full p-6 shadow-xl flex items-center justify-center relative">
        <div className="absolute inset-0 bg-white/30 rounded-full animate-pulse"></div>
        <Trophy className="h-12 w-12 text-yellow-700" />
        {points > 0 && (
          <span className="absolute -top-2 -right-2 bg-green-500 text-white text-sm font-bold rounded-full px-2 py-1 shadow-lg">
            +{points}
          </span>
        )}
      </div>
    </motion.div>
  );
}

interface CoinCollectionProps {
  coins: Array<{ id: string; x: number; y: number; points: number }>;
  onCoinCollected: (id: string) => void;
}

export function CoinCollection({ coins, onCoinCollected }: CoinCollectionProps) {
  return (
    <>
      {coins.map((coin) => (
        <EcoCoin
          key={coin.id}
          x={coin.x}
          y={coin.y}
          points={coin.points}
          onComplete={() => onCoinCollected(coin.id)}
        />
      ))}
    </>
  );
}