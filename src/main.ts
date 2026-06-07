import TelegramBot from "node-telegram-bot-api";
import dotenv from "dotenv";

dotenv.config();

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN missing");
}

const webAppUrl = process.env.WEB_APP_URL;

if (!webAppUrl) {
  throw new Error("WEB_APP_URL missing");
}

const bot = new TelegramBot(token, {
  polling: true,
});

bot.onText(/\/start/, async (msg) => {
  try {
    const chatId = msg.chat.id;

    await bot.sendMessage(chatId, "Open the Mini App:", {
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: "🚀 Open App",
              web_app: {
                url: webAppUrl,
              },
            },
          ],
        ],
      },
    });
  } catch (error) {
    console.error("Error handling /start command:", error);
    return;
  }
});

console.log("Bot started");
