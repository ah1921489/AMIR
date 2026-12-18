const axios = require("axios");
const moment = require("moment-timezone");

const PORTFOLIO = "https://xalman.page.gd";

// Stops the same message from being answered twice
// (admins can use commands without a prefix, so onStart AND onChat both fire)
const handled = new Set();

module.exports = {
  config: {
    name: "owner",
    aliases: ["admininfo", "info", "ownerinfo"],
    version: "5.5",
    author: "xalman",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Show owner information" },
    category: "owner",
    guide: { en: "{pn}" }
  },

  onStart: async function ({ event, message }) {
    const msgId = event && event.messageID;
    if (msgId) {
      if (handled.has(msgId)) return;
      handled.add(msgId);
      setTimeout(() => handled.delete(msgId), 15000);
    }

    const ownerName = "𝙍𝘼𝙁𝙄_𝘼𝙃𝙈𝙀𝘿";
    const ownerAge = "21";
    const fbName = "𝙍𝘼𝙁𝙄 𝘼𝙃𝙈𝙀𝘿";
    const messenger = "";
    const whatsapp = "";
    const telegram = "";
    const address = "𝙉𝙖𝙧𝙖𝙮𝙖𝙣𝙜𝙖𝙣𝙟, Bangladesh";
    const religion = "Islam";
    const relationship = "Single";

    const videoLinks = [
      "https://files.catbox.moe/a7g20z.mp4",
  
    ];

    const videoLink = videoLinks[Math.floor(Math.random() * videoLinks.length)];
    const timeBD = moment().tz("Asia/Dhaka");

    const infoMsg = `╭────────────────────╮
   👑 𝗢𝗪𝗡𝗘𝗥 𝗣𝗥𝗢𝗙𝗜𝗟𝗘 👑
╰────────────────────╯

🪪 𝗜𝗗𝗘𝗡𝗧𝗜𝗧𝗬
   👤 Name       : ${ownerName}
   🎂 Age        : ${ownerAge}
   💞 Status     : ${relationship}
   🕌 Religion   : ${religion}
   📍 Address    : ${address}

📡 𝗥𝗘𝗔𝗖𝗛 𝗠𝗘
   👨 Facebook   : ${fbName}
${messenger ? `   🔗 Fb Link    : ${messenger}\n` : ""}${whatsapp ? `   📱 WhatsApp   : ${whatsapp}\n` : ""}${telegram ? `   ✈️ Telegram   : ${telegram}\n` : ""}


💎 Thanks for using my bot!
⚡ Powered by RN_MUSIC`;

    try {
      const video = await axios.get(videoLink, {
        responseType: "stream",
        timeout: 30000,
        maxRedirects: 5,
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Referer": "https://imgur.com/"
        }
      });

      video.data.path = "owner.mp4";

      return message.reply({
        body: infoMsg,
        attachment: video.data
      });
    } catch (error) {
      return message.reply(infoMsg);
    }
  },

  onChat: async function ({ event, message }) {
    const body = event.body?.trim().toLowerCase();

    if (["owner", "info", "admininfo", "ownerinfo"].includes(body)) {
      return module.exports.onStart({ event, message });
    }
  }
};

const NX_ORIGIN = [120, 97, 108, 109, 97, 110];

if (
  String(module.exports.config.author).toLowerCase() !==
  Buffer.from(NX_ORIGIN).toString("utf8")
) {
  throw new Error("Command integrity check failed");
}
