import { ReactNode } from "react";
import { motion } from "framer-motion";

interface AchievementIconProps {
  level: "BEGINNER" | "ECO_WARRIOR" | "EARTH_GUARDIAN";
  className?: string;
  isUnlocked?: boolean;
}

// Color palettes for different achievement levels
const ACHIEVEMENT_COLORS = {
  BEGINNER: {
    primary: "#10B981", // Green
    secondary: "#059669"
  },
  ECO_WARRIOR: {
    primary: "#3B82F6", // Blue
    secondary: "#2563EB"
  },
  EARTH_GUARDIAN: {
    primary: "#8B5CF6", // Purple
    secondary: "#7C3AED"
  }
};

// SVG paths for different achievement levels
const ACHIEVEMENT_PATHS = {
  BEGINNER: {
    id: "beginner",
    paths: [
      "M12 20V10", // Stem
      "M4 10c4-4 8-4 8-4s4 0 8 4", // Top leaf arch
      "M8 14c2-2 4-2 4-2s2 0 4 2", // Middle leaf arch
    ],
    circle: { cx: 12, cy: 22, r: 1 } // Root base
  },
  ECO_WARRIOR: {
    id: "warrior",
    paths: [
      "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", // Shield outline
      "M12 16s4-2 4-5V7l-4-1.5L8 7v4c0 3 4 5 4 5z", // Inner shield
      "M12 13l-2-2 2-2 2 2-2 2z" // Center emblem
    ]
  },
  EARTH_GUARDIAN: {
    id: "guardian",
    paths: [
      "M12 12a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z", // Globe detail
      "M2.5 9h19", // Latitude line
      "M2.5 15h19", // Latitude line
      "M12 2s4 4 4 10-4 10-4 10" // Longitude line
    ],
    circle: { cx: 12, cy: 12, r: 10 } // Globe outline
  }
};

export function AchievementIcon({ level, className = "h-8 w-8", isUnlocked = true }: AchievementIconProps): ReactNode {
  const colors = ACHIEVEMENT_COLORS[level];
  const paths = ACHIEVEMENT_PATHS[level];

  if (!colors || !paths) return null;

  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <defs>
        <linearGradient
          id={`gradient-${paths.id}`}
          x1="0"
          y1="0"
          x2="24"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={isUnlocked ? colors.primary : "#9CA3AF"} />
          <stop offset="100%" stopColor={isUnlocked ? colors.secondary : "#6B7280"} />
        </linearGradient>
      </defs>

      {/* Render the circle if it exists */}
      {paths.circle && (
        <circle
          cx={paths.circle.cx}
          cy={paths.circle.cy}
          r={paths.circle.r}
          stroke={`url(#gradient-${paths.id})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Render all paths */}
      {paths.paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={`url(#gradient-${paths.id})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: i * 0.2 }}
        />
      ))}
    </motion.svg>
  );
}
