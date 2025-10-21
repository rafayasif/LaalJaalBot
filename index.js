const { Client, GatewayIntentBits } = require("discord.js");
const axios = require("axios");

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

const TOKEN = "jd5cpmafyNppoh4HTE/Y6+sT56EVrDdQMG4UyCP/8uvJmbkT36Ph2FsIzXog8s9iWRHlsQroBu/KwHBUbD9OuQ==";
const ATERNOS_SESSION = "AMVq1MaVx9FPo3AgL734ezQ3t60KvnoG4UJqVvUUW248vNvHMsKg9JmhzjH6GFE3aOekDvZ3Vzjn6KgCzP2qiHp9Mp3OR8kItxPK";
const SERVER_NAME = "LaalJaalSMP699";

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

// Command to start Aternos server
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content.toLowerCase() === "!start") {
    message.reply("🟢 Starting the LaalJaal SMP server...");

    try {
      await axios.get(`https://aternos.org/servers/start/${SERVER_NAME}`, {
        headers: { Cookie: `ATERNOS_SESSION=${ATERNOS_SESSION}` },
      });

      message.reply("✅ Server is starting! Please wait 1–2 minutes.");
    } catch (error) {
      console.error(error);
      message.reply("❌ Failed to start the server. Please try again later.");
    }
  }
});

// Keep bot alive (heartbeat)
setInterval(() => {
  console.log("💓 Bot heartbeat — still running!");
}, 300000); // every 5 minutes

client.login(TOKEN);
