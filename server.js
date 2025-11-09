import { Telegraf } from "telegraf";

const bot = new Telegraf("7703516205:AAHLRFGBKNlVXxYsiOz9YOT0ez_W7wYzXkQ");

// List of emojis to reply with
const emojis = ["😂", "🔥", "😎", "💀", "🤖", "💯", "🥳", "🦾", "👻", "❤️"];

// When any message is received
bot.on("message", (ctx) => {
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  ctx.reply(randomEmoji);
});

// Start the bot
bot.launch();
console.log("🤖 Emoji Bot is running...");

// Graceful stop (for Render/Heroku)
process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
