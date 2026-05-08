import { Injectable, signal } from '@angular/core';
import { AuthService } from './auth.service';

export interface ChatMessage {
  message: string;
  sender_id: number;
}

@Injectable({ providedIn: 'root' })
export class ChatService {
  private ws: WebSocket | null = null;
  
  messages = signal<ChatMessage[]>([]);
  isConnected = signal<boolean>(false);

  constructor(private authService: AuthService) {}

  connect(targetUserId: number): void {
    if (this.ws) this.disconnect();

    const token = this.authService.getAccessToken();
    
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    
    const wsUrl = `${wsProtocol}//${host}/ws/chat/${targetUserId}/?token=${token}`;
    
    this.ws = new WebSocket(wsUrl);

    this.ws.onopen = () => {
      this.isConnected.set(true);
      console.log('Connected to chat');
    };

    this.ws.onmessage = (event) => {
      const data: ChatMessage = JSON.parse(event.data);
      this.messages.update(msgs => [...msgs, data]);
    };

    this.ws.onclose = () => {
      this.isConnected.set(false);
      console.log('Disconnected from chat');
    };

    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    }
  }

  sendMessage(message: string): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ message }));
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
      this.messages.set([]);
      this.isConnected.set(false);
    }
  }
}