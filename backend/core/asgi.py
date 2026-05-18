import os
from django.core.asgi import get_asgi_application
from channels.routing import ProtocolTypeRouter, URLRouter
from django.urls import path
from core.consumers import EchoConsumer

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')

application = ProtocolTypeRouter({
    # Handles traditional http routes
    "http": get_asgi_application(),
    
    # Handles live websocket routes
    "websocket": URLRouter([
        path("ws/echo/", EchoConsumer.as_asgi()),
    ])
})