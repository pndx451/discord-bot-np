require("dotenv").config();

const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = "1404001516456509553";
const VOICE_CHANNEL_ID = "1464473874216390728";
const TEXT_CHANNEL_ID = "1428950431220105357";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once("ready", async () => {

  console.log(`Bot conectado como ${client.user.tag}`);

  const voiceChannel = await client.channels.fetch(VOICE_CHANNEL_ID);

  function connectVoice() {
    joinVoiceChannel({
      channelId: VOICE_CHANNEL_ID,
      guildId: GUILD_ID,
      adapterCreator: voiceChannel.guild.voiceAdapterCreator,
      selfDeaf: false
    });

    console.log("Conectado al canal de voz");
  }

  connectVoice();

  // Reconectar si lo sacan
  setInterval(() => {
    if (!voiceChannel.guild.members.me.voice.channel) {
      console.log("Reconectando al canal de voz...");
      connectVoice();
    }
  }, 10000);

  // MENSAJE CADA 10 HORAS
  setInterval(async () => {

    const channel = await client.channels.fetch(TEXT_CHANNEL_ID);

    channel.send("<@1356125165142151211> eres el amor de mi vida y te amo con todo mi corazon");

    console.log("Mensaje automático enviado");

  }, 36000000);

});

client.login(TOKEN);