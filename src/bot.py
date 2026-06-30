import asyncio
import discord
import os


class MyClient(discord.Client):
    def __init__(self, *, message: tuple[str,str],  intents: discord.Intents, **options) -> None:
        super().__init__(intents=intents, **options)
        self.author = message[0]
        self.message = message[1]
    async def on_ready(self):
        print(f'Logged on as {self.user}!')
        channel = self.get_channel(1519882324169330720)
        await channel.send(self.author)
        await channel.send(self.message)
        await self.close()


    async def on_message(self, message):
        print(f'Message from {message.author}: {message.content}')



def send_contact(message_dict: dict[str,str]) -> None:
    author: str = f'**New message from: {message_dict['name']}, {message_dict['email']}**'
    message: str = f'{message_dict['message']}'
    
    discord_key = os.environ["DISCORD_KEY"]
    
    intents = discord.Intents.default()
    intents.message_content = True



    client = MyClient(intents=intents, message=(author, message))
    asyncio.run(client.start(discord_key))
    return