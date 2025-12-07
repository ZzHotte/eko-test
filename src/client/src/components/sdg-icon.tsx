import { ReactNode } from "react";
import { Link } from "wouter";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface SDGIconProps {
  goal: number;
  className?: string;
  clickable?: boolean;
}

// SVG color palettes for SDG goals
const SDG_COLORS = {
  3: { // Good Health and Well-being
    primary: "#4C9F38",
    secondary: "#3A7C2B"
  },
  11: { // Sustainable Cities & Communities
    primary: "#FD9D24",
    secondary: "#FF6F2C"
  },
  12: { // Responsible Consumption & Production
    primary: "#BF8B2E",
    secondary: "#CF9F29"
  },
  13: { // Climate Action
    primary: "#3F7E44",
    secondary: "#56C02B"
  }
};

const SDG_DESCRIPTIONS = {
  3: "Good Health and Well-being",
  11: "Sustainable Cities & Communities",
  12: "Responsible Consumption & Production",
  13: "Climate Action"
};

export function SDGIcon({ goal, className = "h-8 w-8", clickable = true }: SDGIconProps): ReactNode {
  const colors = SDG_COLORS[goal as keyof typeof SDG_COLORS];
  const description = SDG_DESCRIPTIONS[goal as keyof typeof SDG_DESCRIPTIONS];

  if (!colors || !description) return null;

  const IconContent = (
    <svg
      viewBox="0 0 100 100"
      className={`${className} ${clickable ? "cursor-pointer transition-transform hover:scale-105" : ""}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Circle background with gradient */}
      <circle cx="50" cy="50" r="45" fill={`url(#sdg-gradient-${goal})`} />

      {/* Goal-specific icon paths */}
      {goal === 3 && (
        <path
          d="M50 25C35 25 25 35 25 50C25 65 35 75 50 75C65 75 75 65 75 50C75 35 65 25 50 25ZM45 60L35 50L40 45L45 50L60 35L65 40L45 60Z"
          fill="white"
        />
      )}
      {goal === 11 && (
        <path
          d="M30 70V40H40V70H30ZM45 70V30H55V70H45ZM60 70V50H70V70H60Z"
          fill="white"
        />
      )}
      {goal === 12 && (
        <path
          d="M35 65C42 65 48 59 48 52C48 45 42 39 35 39C28 39 22 45 22 52C22 59 28 65 35 65ZM65 65C72 65 78 59 78 52C78 45 72 39 65 39C58 39 52 45 52 52C52 59 58 65 65 65Z"
          fill="white"
        />
      )}
      {goal === 13 && (
        <path
          d="M50 25C35 25 25 35 25 50C25 65 35 75 50 75C65 75 75 65 75 50C75 35 65 25 50 25ZM60 55H40V45H60V55Z"
          fill="white"
        />
      )}

      {/* Gradient definitions */}
      <defs>
        <linearGradient
          id={`sdg-gradient-${goal}`}
          x1="0"
          y1="0"
          x2="100"
          y2="100"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor={colors.primary} />
          <stop offset="100%" stopColor={colors.secondary} />
        </linearGradient>
      </defs>
    </svg>
  );

  const TooltipIcon = (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          {IconContent}
        </TooltipTrigger>
        <TooltipContent>
          <div className="text-sm">
            <span className="font-bold">SDG {goal}:</span> {description}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );

  // Get the current path to use as the 'from' parameter
  const currentPath = window.location.pathname;

  return clickable ? (
    <Link href={`/products/${goal}?from=${currentPath}`}>
      {TooltipIcon}
    </Link>
  ) : TooltipIcon;
}