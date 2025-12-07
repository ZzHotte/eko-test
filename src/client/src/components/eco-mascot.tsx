import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, X } from "lucide-react";

interface MascotProps {
  userPoints?: number;
  recentAction?: string;
  isOnboarding?: boolean;
  currentStep?: number;
}

const mascotPhrases = {
  greeting: [
    "Hi! I'm Leafy, your eco-friend! Click me for tips! 🌱",
    "Ready to save the planet together? Click to learn how! 🌍",
    "Need help? I'm here to guide you! ⭐",
  ],
  encouragement: [
    "You're doing great! Keep it up! 🌟",
    "Together we can make a difference! 💪",
    "Nature thanks you for your efforts! 🌳",
  ],
  tips: [
    "Try tracking your first eco-action! 📝",
    "Join a community challenge! 🤝",
    "Check out the marketplace for sustainable items! 🛍️",
    "Every small action counts towards a bigger impact! 🌿",
  ],
  onboarding: [
    "Wave hello! I'll be your guide! 👋",
    "Let's track your first eco-action! 📝",
    "Ready to take on some challenges? 🏆",
    "Let's meet other eco-warriors! 👥",
    "Time to explore the marketplace! 🛍️",
    "You're all set for your eco-journey! ✨",
  ],
  postTutorial: [
    "Remember, every action counts! Check out the marketplace for new challenges. 🌟",
    "Great job so far! Keep tracking your eco-actions for more rewards. 🎯",
    "Your journey continues—click me for more tips! 🌱",
    "Ready to make a bigger impact? Join a community challenge! 🤝",
    "Don't forget to check the marketplace for sustainable items! 🛍️",
    "You're doing great! Need any help navigating the platform? 💫",
  ]
};

// Persist mascot position in localStorage
const getMascotPosition = () => {
  const position = localStorage.getItem('mascotPosition');
  return position ? JSON.parse(position) : { x: 0, y: 0 };
};

export function EcoMascot({ userPoints = 0, recentAction, isOnboarding = false, currentStep = 0 }: MascotProps) {
  const [currentPhrase, setCurrentPhrase] = useState("");
  const [isWaving, setIsWaving] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [position, setPosition] = useState(getMascotPosition());
  const [tipIndex, setTipIndex] = useState(0);
  const [postTutorialIndex, setPostTutorialIndex] = useState(0);

  const handleClick = () => {
    let phrase;

    if (isOnboarding) {
      // During onboarding, show step-specific messages
      phrase = mascotPhrases.onboarding[currentStep];
    } else if (!showBubble) {
      // First click after onboarding shows a greeting
      phrase = mascotPhrases.greeting[Math.floor(Math.random() * mascotPhrases.greeting.length)];
    } else if (recentAction) {
      // If there's a recent action, show encouragement
      phrase = mascotPhrases.encouragement[Math.floor(Math.random() * mascotPhrases.encouragement.length)];
    } else {
      // After onboarding, rotate through post-tutorial tips
      phrase = mascotPhrases.postTutorial[postTutorialIndex];
      setPostTutorialIndex((prevIndex) => (prevIndex + 1) % mascotPhrases.postTutorial.length);
    }

    setCurrentPhrase(phrase);
    setShowBubble(true);
    setIsWaving(true);
    setIsJumping(true);

    setTimeout(() => {
      setIsWaving(false);
      setIsJumping(false);
    }, 1000);
  };

  const handleDragEnd = (event: any, info: any) => {
    const newPosition = { x: position.x + info.offset.x, y: position.y + info.offset.y };
    setPosition(newPosition);
    localStorage.setItem('mascotPosition', JSON.stringify(newPosition));
  };

  return (
    <motion.div 
      className="fixed bottom-20 right-4 md:bottom-4 z-40"
      initial={{ scale: 0 }}
      animate={{ 
        scale: 1,
        x: position.x,
        y: position.y
      }}
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      dragConstraints={{
        left: -window.innerWidth + 100,
        right: 0,
        top: -window.innerHeight + 100,
        bottom: 0
      }}
      whileDrag={{ scale: 1.1 }}
    >
      <AnimatePresence>
        {(showBubble || recentAction) && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="bg-white rounded-lg p-4 shadow-lg mb-2 max-w-[200px] relative"
          >
            <button
              onClick={() => setShowBubble(false)}
              className="absolute top-1 right-1 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
            <p className="text-sm pr-6">{currentPhrase || recentAction}</p>
            <div className="absolute bottom-0 right-4 transform translate-y-1/2 rotate-45 w-4 h-4 bg-white" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="bg-primary/10 rounded-full p-4 cursor-pointer hover:bg-primary/20 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={isJumping ? {
          y: [-10, 0],
          transition: { duration: 0.5 }
        } : {}}
        onClick={handleClick}
      >
        <motion.div
          animate={isWaving ? {
            rotate: [0, -20, 20, -20, 20, 0],
            transition: { duration: 0.5 }
          } : {}}
        >
          <Leaf className="h-8 w-8 text-primary" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}