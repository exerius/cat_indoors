import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.tokens import AccessToken
from asgiref.sync import sync_to_async

User = get_user_model()


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        # 1. СНАЧАЛА извлекаем ID целевого пользователя из URL маршрута
        self.target_user_id = self.scope['url_route']['kwargs']['user_id']

        # 2. Проверяем, авторизован ли пользователь (благодаря нашему JWT middleware)
        if self.scope['user'].is_anonymous:
            # Если токен невалиден, закрываем соединение
            await self.close()
        else:
            # 3. Сортируем ID, чтобы оба пользователя попали в одну и ту же комнату
            user_ids = sorted([str(self.scope['user'].id), str(self.target_user_id)])
            self.room_group_name = f"chat_{user_ids[0]}_{user_ids[1]}"

            # 4. Подключаемся к группе
            await self.channel_layer.group_add(
                self.room_group_name,
                self.channel_name
            )
            await self.accept()

    async def disconnect(self, close_code):
        # Проверяем, что имя группы было установлено, перед тем как отходить от нее
        if hasattr(self, 'room_group_name'):
            await self.channel_layer.group_discard(
                self.room_group_name,
                self.channel_name
            )

    async def receive(self, text_data):
        data = json.loads(text_data)
        message = data['message']

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "chat.message",
                "message": message,
                "sender_id": self.scope['user'].id
            }
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            "message": event["message"],
            "sender_id": event["sender_id"]
        }))