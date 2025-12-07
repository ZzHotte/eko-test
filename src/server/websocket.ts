import { WebSocketServer, WebSocket } from 'ws';
import type { Server } from 'http';

interface ConnectedUser {
  userId: number;
  ws: WebSocket;
  communities: number[];
  challenges: number[];
}

class WebSocketManager {
  private wss: WebSocketServer;
  private connectedUsers: Map<number, ConnectedUser> = new Map();

  constructor(server: Server) {
    console.log('Initializing WebSocket server on path: /ws');
    this.wss = new WebSocketServer({ 
      server, 
      path: '/ws',
      handleProtocols: (protocols, request) => {
        // Accept any protocol or no protocol
        return protocols[0] || '';
      }
    });
    this.setupWebSocket();
  }

  private setupWebSocket() {
    this.wss.on('connection', (ws: WebSocket) => {
      console.log('New WebSocket connection established');
      let userId: number;

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
      });

      ws.on('message', (message: string) => {
        try {
          const data = JSON.parse(message.toString());

          switch (data.type) {
            case 'connect':
              userId = data.userId;
              this.connectedUsers.set(userId, {
                userId,
                ws,
                communities: data.communities || [],
                challenges: data.challenges || []
              });
              this.broadcastOnlineStatus();
              console.log(`User ${userId} connected`);
              break;

            case 'message':
              this.handleDirectMessage(data);
              break;

            case 'typing':
              this.broadcastTypingStatus(data);
              break;

            default:
              console.log(`Unknown message type: ${data.type}`);
          }
        } catch (error) {
          console.error('WebSocket message error:', error);
        }
      });

      ws.on('close', () => {
        if (userId) {
          console.log(`User ${userId} disconnected`);
          this.connectedUsers.delete(userId);
          this.broadcastOnlineStatus();
        }
      });

      // Send initial connection success message
      ws.send(JSON.stringify({
        type: 'connection_status',
        status: 'connected',
        timestamp: new Date().toISOString()
      }));
    });

    this.wss.on('error', (error) => {
      console.error('WebSocket server error:', error);
    });
  }

  private handleDirectMessage(data: { from: number; to: number; content: string }) {
    const targetUser = this.connectedUsers.get(data.to);
    if (targetUser && targetUser.ws.readyState === WebSocket.OPEN) {
      targetUser.ws.send(JSON.stringify({
        type: 'message',
        from: data.from,
        content: data.content,
        timestamp: new Date().toISOString()
      }));
    }
  }

  private broadcastTypingStatus(data: { from: number; to: number; isTyping: boolean }) {
    const targetUser = this.connectedUsers.get(data.to);
    if (targetUser && targetUser.ws.readyState === WebSocket.OPEN) {
      targetUser.ws.send(JSON.stringify({
        type: 'typing',
        from: data.from,
        isTyping: data.isTyping
      }));
    }
  }

  private broadcastOnlineStatus() {
    const onlineUsers = Array.from(this.connectedUsers.keys());
    this.broadcastToAll({
      type: 'onlineStatus',
      users: onlineUsers
    });
  }

  private broadcastToAll(message: any) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }

  public canMessage(fromUserId: number, toUserId: number): boolean {
    const fromUser = this.connectedUsers.get(fromUserId);
    const toUser = this.connectedUsers.get(toUserId);

    if (!fromUser || !toUser) return false;

    const sharedCommunities = fromUser.communities.filter(c => 
      toUser.communities.includes(c)
    );

    const sharedChallenges = fromUser.challenges.filter(c => 
      toUser.challenges.includes(c)
    );

    return sharedCommunities.length > 0 || sharedChallenges.length > 0;
  }
}

export function setupWebSocket(server: Server) {
  console.log('Setting up WebSocket server');
  return new WebSocketManager(server);
}