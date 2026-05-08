from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    # Используем re_path, так как нам нужно передавать параметры
    re_path(r'ws/chat/(?P<user_id>\d+)/$', consumers.ChatConsumer.as_asgi()),
]