import json
from channels.generic.websocket import AsyncWebsocketConsumer

class EchoConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.group_name = "broadcast_room"

        # 1. Join the broadcast group
        # self.channel_layer.group_add is an async operation, so we MUST 'await' it!
        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name # The unique identifier for this specific connection
        )

        await self.accept()
        print(f"🔌 Connection {self.channel_name} joined {self.group_name}")

    async def disconnect(self, close_code):
        # 2. Leave the broadcast group when the user closes the tab
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )
        print(f"❌ Connection {self.channel_name} left {self.group_name}")

    async def receive(self, text_data):
        data = json.loads(text_data)
        user_message = data.get('message', '')

        print(f"📩 Message received from single user: {user_message}")

        # 3. Broadcast the message to EVERYONE inside the group
        # This sends an internal event payload to all consumer instances in the room
        await self.channel_layer.group_send(
            self.group_name,
            {
                "type": "room_message", # This matches the name of the method below!
                "message": user_message
            }
        )

    # 4. This specific method handles the actual transmission to the browser
    async def room_message(self, event):
        message = event['message']

        # Construct the final JSON payload to send down the pipeline
        reply_payload = {
            'message': f"Broadcast Room Alert: {message}"
        }
        
        # Send it to the individual browser tab associated with this instance
        await self.send(text_data=json.dumps(reply_payload))