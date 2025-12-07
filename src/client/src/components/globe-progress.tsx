import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GlobeProgressProps {
  co2Saved: number;
  maxCo2: number;
}

export function GlobeProgress({ co2Saved, maxCo2 = 1000 }: GlobeProgressProps) {
  const [progress, setProgress] = useState(0);
  const radius = 180;
  const strokeWidth = 12;
  const size = (radius + strokeWidth) * 2;
  const circumference = 2 * Math.PI * radius;

  // Calculate progress percentage
  useEffect(() => {
    const percentage = Math.min((co2Saved / maxCo2) * 100, 100);
    setProgress(percentage);
  }, [co2Saved, maxCo2]);

  // Calculate stroke dash offset based on progress
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // More realistic continent paths with greater detail
  const continents = {
    northAmerica: "M 200,100 C 190,80 170,70 150,75 C 130,80 120,90 105,105 C 90,120 85,140 90,160 C 95,180 110,190 130,195 C 150,200 170,190 185,175 C 200,160 205,140 210,120 C 215,100 210,90 200,100 Z",
    southAmerica: "M 150,200 C 140,190 138,180 130,185 C 120,190 110,210 112,230 C 115,250 125,270 140,280 C 155,290 170,280 175,265 C 180,250 175,230 170,215 C 165,200 160,190 150,200 Z",
    europe: "M 245,110 C 240,95 230,90 220,95 C 210,100 205,110 208,125 C 210,135 220,145 235,140 C 250,135 255,125 245,110 Z",
    africa: "M 255,150 C 245,140 235,135 225,140 C 215,145 210,160 208,180 C 205,200 215,220 230,230 C 245,240 260,230 265,210 C 270,190 265,160 255,150 Z",
    asia: "M 310,130 C 295,110 270,100 250,105 C 230,110 215,120 210,140 C 205,160 210,180 230,195 C 250,210 275,215 295,205 C 315,195 325,175 330,155 C 335,135 325,115 310,130 Z",
    australia: "M 325,230 C 320,220 310,215 300,220 C 290,225 285,235 287,245 C 290,255 300,265 310,260 C 320,255 325,245 325,230 Z",
    antarctica: "M 230,330 C 210,325 190,320 170,325 C 150,330 140,340 150,350 C 160,360 180,365 210,360 C 240,355 250,345 240,335 C 235,330 235,330 230,330 Z"
  };

  // Grid lines for longitude and latitude
  const createGridLines = () => {
    const lines = [];
    // Longitude lines (vertical)
    for (let i = 0; i < 360; i += 30) {
      const x1 = size/2 + (radius - 20) * Math.cos(i * Math.PI / 180);
      const y1 = size/2 + (radius - 20) * Math.sin(i * Math.PI / 180);
      const x2 = size/2 + (radius - 20) * Math.cos((i + 180) * Math.PI / 180);
      const y2 = size/2 + (radius - 20) * Math.sin((i + 180) * Math.PI / 180);
      
      lines.push(
        <path 
          key={`long-${i}`}
          d={`M ${x1} ${y1} A ${radius - 20} ${radius - 20} 0 0 1 ${x2} ${y2} A ${radius - 20} ${radius - 20} 0 0 1 ${x1} ${y1}`}
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="0.5"
          fill="none"
        />
      );
    }
    
    // Latitude lines (horizontal)
    for (let i = -60; i <= 60; i += 30) {
      const r = (radius - 20) * Math.cos(i * Math.PI / 180);
      const y = size/2 + (radius - 20) * Math.sin(i * Math.PI / 180);
      
      lines.push(
        <circle
          key={`lat-${i}`}
          cx={size/2}
          cy={y}
          r={r}
          stroke="rgba(255, 255, 255, 0.2)"
          strokeWidth="0.5"
          fill="none"
        />
      );
    }
    
    return lines;
  };

  return (
    <div className="relative w-fit mx-auto">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
          className="opacity-20"
        />

        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />

        {/* Enhanced 3D Globe with realistic coloring */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 20}
          fill="url(#realisticGlobeGradient)"
          filter="url(#enhancedGlobeShadow)"
          className="opacity-95"
          animate={{ 
            scale: [1, 1.02, 1],
            opacity: [0.95, 1, 0.95]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Grid lines for Earth */}
        {createGridLines()}

        {/* Cloud Layers */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 20}
          fill="url(#cloudPattern)"
          className="opacity-15"
          animate={{ 
            rotate: [0, 360],
          }}
          transition={{ 
            duration: 240,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Realistic continents with detailed shapes */}
        <motion.g
          animate={{ 
            rotate: [0, 360],
          }}
          transition={{ 
            duration: 180,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {Object.entries(continents).map(([name, path]) => (
            <motion.path
              key={name}
              d={path}
              fill={name === "antarctica" ? "url(#antarcticaGradient)" : "url(#continentGradient)"}
              className="opacity-90"
              filter="url(#enhancedContinentEffect)"
            />
          ))}
        </motion.g>

        {/* Enhanced atmosphere glow */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 10}
          fill="none"
          stroke="url(#atmosphereGradient)"
          strokeWidth="6"
          filter="url(#atmosphereGlow)"
          className="opacity-30"
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
            scale: [0.98, 1, 0.98]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Enhanced gradient and filter definitions */}
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>

          {/* Realistic Earth ocean gradient */}
          <radialGradient id="realisticGlobeGradient" cx="50%" cy="50%" r="70%" fx="40%" fy="40%">
            <stop offset="0%" stopColor="#1a73e8" />
            <stop offset="50%" stopColor="#1a67c9" />
            <stop offset="70%" stopColor="#0d47a1" />
            <stop offset="100%" stopColor="#0a3177" />
          </radialGradient>

          {/* Realistic continent gradient */}
          <linearGradient id="continentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="30%" stopColor="#22c55e" />
            <stop offset="70%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Antarctica gradient */}
          <linearGradient id="antarcticaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f9fafb" />
            <stop offset="100%" stopColor="#e5e7eb" />
          </linearGradient>

          {/* Atmosphere glow gradient */}
          <radialGradient id="atmosphereGradient" cx="50%" cy="50%" r="100%">
            <stop offset="70%" stopColor="#3b82f6" stopOpacity="0" />
            <stop offset="90%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8" />
          </radialGradient>

          {/* Cloud pattern */}
          <pattern id="cloudPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill="none" />
            <path d="M10,20 Q15,15 20,20 T30,20" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
            <path d="M5,30 Q10,25 15,30 T25,30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
          </pattern>

          {/* Enhanced 3D effect filters */}
          <filter id="enhancedGlobeShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
            <feOffset in="blur" dx="3" dy="3" result="offsetBlur" />
            <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
          </filter>

          <filter id="enhancedContinentEffect" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="atmosphereGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 15 -6"
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* CO2 Savings Text with enhanced animation */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-4xl font-bold text-white drop-shadow-md">
            {co2Saved.toFixed(1)}
          </div>
          <div className="text-sm text-white font-medium drop-shadow-md">kg CO₂ saved</div>
        </motion.div>
      </div>
    </div>
  );
}