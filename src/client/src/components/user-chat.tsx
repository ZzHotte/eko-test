import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, X } from "lucide-react";

interface Message {
  from: number;
  content: string;
  timestamp: string;
}

interface UserChatProps {
  targetUser: {
    id: number;
    name: string;
    avatar?: string;
  };
  onClose: () => void;
}

export function UserChat({ targetUser, onClose }: UserChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      socket.send(JSON.stringify({
        type: 'connect',
        userId: 1, // Replace with actual user ID
        communities: [], // Add user's communities
        challenges: [] // Add user's challenges
      }));
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      
      switch (data.type) {
        case 'message':
          if (data.from === targetUser.id) {
            setMessages(prev => [...prev, data]);
          }
          break;
        case 'typing':
          if (data.from === targetUser.id) {
            setIsTyping(data.isTyping);
          }
          break;
      }
    };

    setWs(socket);

    return () => {
      socket.close();
    };
  }, [targetUser.id]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleTyping = () => {
    if (ws?.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'typing',
        from: 1, // Replace with actual user ID
        to: targetUser.id,
        isTyping: true
      }));

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      typingTimeoutRef.current = setTimeout(() => {
        ws.send(JSON.stringify({
          type: 'typing',
          from: 1, // Replace with actual user ID
          to: targetUser.id,
          isTyping: false
        }));
      }, 1000);
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !ws) return;

    const message = {
      type: 'message',
      from: 1, // Replace with actual user ID
      to: targetUser.id,
      content: newMessage.trim()
    };

    ws.send(JSON.stringify(message));
    setMessages(prev => [...prev, { ...message, timestamp: new Date().toISOString() }]);
    setNewMessage('');
  };

  return (
    <Card className="w-[300px] h-[400px] fixed bottom-4 right-4 flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="relative">
              <img
                src={targetUser.avatar}
                alt={targetUser.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full" />
            </div>
            <span>{targetUser.name}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-2">
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-2">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.from === 1 ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-3 py-2 ${
                    message.from === 1
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <span className="text-xs opacity-70">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-lg px-3 py-2">
                  <span className="text-sm">typing...</span>
                </div>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>
        </ScrollArea>
        <div className="flex gap-2 pt-2">
          <Input
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleSendMessage();
              }
            }}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button
            size="icon"
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
