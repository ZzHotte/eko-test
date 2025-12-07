import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Leaf, Send, Loader2, X, Minimize2, Maximize2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";

interface Message {
  content: string;
  role: "user" | "assistant";
  timestamp: number;
}

interface LeafyChatProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LeafyChat({ isOpen, onClose }: LeafyChatProps) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{
    content: "Hi! I'm Leafy, your sustainability assistant. Every small action counts! How can I help you today?",
    role: "assistant",
    timestamp: Date.now()
  }]);
  const queryClient = useQueryClient();
  const [lastMessageTime, setLastMessageTime] = useState(0);
  const RATE_LIMIT_MS = 5000; // 5 seconds between messages
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isExpanded, setIsExpanded] = useState(false);

  const sendMessage = useMutation({
    mutationFn: async (message: string) => {
      const response = await fetch("/api/leafy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      
      const data = await response.json();
      
      // Even if the response is not OK, we'll use the error message from the server
      if (!response.ok) {
        const errorMsg = data?.error || "Failed to send message";
        throw new Error(errorMsg);
      }
      
      // If we get success: false in the response, we still want to show the message
      if (data && data.success === false) {
        // These are handled errors from the API
        const fallbackResponses = getFallbackResponses(message);
        return {
          ...data,
          fallbackMessage: fallbackResponses.message,
          fallbackTips: fallbackResponses.tips
        };
      }
      
      return data;
    },
    onSuccess: (data) => {
      // If we have a fallback message (API unavailable), use that
      if (data.fallbackMessage) {
        setMessages(prev => [...prev, {
          content: data.message, // Show the original error message
          role: "assistant",
          timestamp: Date.now()
        }]);
        
        // After a short delay, also show some fallback tips
        setTimeout(() => {
          setMessages(prev => [...prev, {
            content: data.fallbackMessage + "\n\n" + data.fallbackTips,
            role: "assistant",
            timestamp: Date.now() + 100
          }]);
        }, 1000);
      } else {
        // Normal success flow
        setMessages(prev => [...prev, {
          content: data.message,
          role: "assistant",
          timestamp: Date.now()
        }]);
      }
    },
    onError: (error: any) => {
      // On complete failure, show a generic error
      setMessages(prev => [...prev, {
        content: "I'm sorry, I encountered an error while processing your message. Please try again later.",
        role: "assistant",
        timestamp: Date.now()
      }]);
    }
  });
  
  // Function to provide fallback responses when API is unavailable
  const getFallbackResponses = (message: string) => {
    // Detect common sustainability topics in the message
    const lowerMessage = message.toLowerCase();
    
    // Default fallback
    let response = {
      message: "While my live response service is temporarily unavailable, I can still offer some general sustainability tips:",
      tips: "• Reduce single-use plastics\n• Choose reusable items when possible\n• Consider walking or cycling for short trips\n• Turn off lights and electronics when not in use\n• Shop locally and seasonally for food"
    };
    
    // Topic-specific fallbacks
    if (lowerMessage.includes("recycl")) {
      response.tips = "• Rinse containers before recycling\n• Check local recycling guidelines for accepted materials\n• Recycle paper, cardboard, glass, and most plastics\n• Consider composting organic waste\n• Donate usable items instead of disposing them";
    }
    else if (lowerMessage.includes("energy") || lowerMessage.includes("electricity") || lowerMessage.includes("power")) {
      response.tips = "• Switch to LED bulbs to reduce energy consumption\n• Unplug chargers when not in use\n• Use natural lighting when possible\n• Consider energy-efficient appliances\n• Adjust your thermostat by 1-2 degrees to save energy";
    }
    else if (lowerMessage.includes("water") || lowerMessage.includes("shower")) {
      response.tips = "• Take shorter showers to conserve water\n• Fix leaky faucets promptly\n• Collect rainwater for plants\n• Use a water-efficient dishwasher instead of hand washing\n• Only run full loads of laundry";
    }
    else if (lowerMessage.includes("food") || lowerMessage.includes("eat") || lowerMessage.includes("diet")) {
      response.tips = "• Reduce meat consumption, especially red meat\n• Buy local, seasonal produce when possible\n• Plan meals to reduce food waste\n• Compost food scraps\n• Store food properly to extend shelf life";
    }
    else if (lowerMessage.includes("transport") || lowerMessage.includes("car") || lowerMessage.includes("travel") || lowerMessage.includes("commut")) {
      response.tips = "• Consider carpooling or public transportation\n• Combine errands to reduce trips\n• Keep your vehicle properly maintained\n• Consider an electric or hybrid vehicle for your next purchase\n• Try cycling or walking for short distances";
    }
    
    return response;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const now = Date.now();
    if (now - lastMessageTime < RATE_LIMIT_MS) {
      setMessages(prev => [...prev, {
        content: "Please wait a few seconds before sending another message.",
        role: "assistant",
        timestamp: now
      }]);
      return;
    }

    const userMessage: Message = {
      content: input,
      role: "user",
      timestamp: now
    };
    setMessages(prev => [...prev, userMessage]);
    setLastMessageTime(now);

    sendMessage.mutate(input);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className={`fixed z-50 ${isExpanded ? 'inset-4 md:inset-auto md:bottom-4 md:right-4 md:w-[800px] md:h-[600px]' : 'bottom-20 right-4 md:bottom-4'}`}
      initial={{ scale: 0 }}
      animate={{ 
        scale: 1,
        x: position.x,
        y: position.y
      }}
      drag
      dragMomentum={false}
      onDragEnd={(event, info) => {
        setPosition(pos => ({
          x: pos.x + info.offset.x,
          y: pos.y + info.offset.y
        }));
      }}
      dragConstraints={{
        left: -window.innerWidth + 100,
        right: 0,
        top: -window.innerHeight + 100,
        bottom: 0
      }}
      whileDrag={{ scale: 1.02 }}
    >
      <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${isExpanded ? 'w-full h-full' : 'w-80 md:w-96'}`}>
        <div className="bg-blue-100 p-4 flex items-center justify-between cursor-move handle">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-blue-200 p-2">
              <Leaf className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-blue-900">Chat with Leafy</h2>
              <p className="text-sm text-blue-700">Every Small Action Counts!</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-blue-200 text-blue-700"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-blue-200 text-blue-700"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={75} minSize={25}>
            <ScrollArea className={`${isExpanded ? 'h-[calc(100vh-12rem)]' : 'h-[400px]'} p-4`}>
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.timestamp}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} mb-4`}
                  >
                    {message.role === "assistant" && (
                      <div className="rounded-full bg-blue-100 p-2 mr-2">
                        <Leaf className="h-4 w-4 text-blue-600" />
                      </div>
                    )}
                    <div
                      className={`
                        max-w-[80%] rounded-lg p-3
                        ${message.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100"
                        }
                      `}
                    >
                      {message.content}
                    </div>
                  </motion.div>
                ))}
                {sendMessage.isPending && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start mb-4"
                  >
                    <div className="rounded-full bg-blue-100 p-2 mr-2">
                      <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3">
                      Thinking...
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </ScrollArea>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={25}>
            <form onSubmit={handleSubmit} className="border-t p-4 flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Leafy about sustainability..."
                className="flex-1"
                disabled={sendMessage.isPending}
              />
              <Button 
                type="submit" 
                size="icon" 
                disabled={sendMessage.isPending}
                className="bg-blue-100 hover:bg-blue-200 text-blue-600"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </motion.div>
  );
}