import { Component, inject, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from '../../core/services/chat.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-container">
      <h2>Чат</h2>
      
      @if (!chatService.isConnected()) {
        <div class="connect-panel">
          <input [(ngModel)]="targetUserId" type="number" placeholder="ID пользователя" />
          <button (click)="connect()">Подключиться</button>
        </div>
      } @else {
        <div class="chat-window">
          @for (msg of chatService.messages(); track msg) {
            <div [class.mine]="msg.sender_id === currentUserId">
              <strong>Пользователь {{ msg.sender_id }}:</strong> {{ msg.message }}
            </div>
          }
        </div>
        <div class="message-input">
          <input [(ngModel)]="messageText" placeholder="Введите сообщение..." (keyup.enter)="send()" />
          <button (click)="send()">Отправить</button>
        </div>
        <button class="disconnect" (click)="chatService.disconnect()">Отключиться</button>
      }
    </div>
  `,
  styles: [`
    .chat-container { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; height: 80vh; }
    .chat-window { flex: 1; overflow-y: auto; border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; border-radius: 4px; background: #f9f9f9; }
    .mine { text-align: right; color: blue; margin-bottom: 5px; }
    .message-input { display: flex; gap: 10px; }
    .message-input input { flex: 1; padding: 8px; }
    .disconnect { margin-top: 10px; background: #ff4c4c; color: white; }
  `]
})
export class ChatComponent implements OnDestroy {
  chatService = inject(ChatService);
  private authService = inject(AuthService);

  targetUserId: number | null = null;
  messageText = '';
  currentUserId = this.authService.currentUser()?.id;

  connect() {
    if (this.targetUserId) {
      this.chatService.connect(this.targetUserId);
    }
  }

  send() {
    if (this.messageText.trim()) {
      this.chatService.sendMessage(this.messageText);
      this.messageText = '';
    }
  }

  ngOnDestroy(): void {
    this.chatService.disconnect();
  }
}