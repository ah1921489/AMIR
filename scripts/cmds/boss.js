const axios = require("axios");
const moment = require("moment-timezone");

// ================== EDIT YOUR INFO HERE ==================
const BOSS = {
  name: "𝘼𝙈𝙄𝙍_𝙃𝙊𝙎𝙎𝘼𝙄𝙉_𝙍𝘼𝙉𝘼",
  age: "21",
  relationship: "Single",
  religion: "Islam",
  address: "Dhaka, Bangladesh",
  fbName: "Amir Hossain",
  fbLink: "link diye ki korba direct in korle e hoy",
  whatsapp: "01643040624",
  telegram: "Dimu na ki korbi ",
  portfolio: "",            // leave "" to hide this line
  poweredBy: "RN MUSIC",
  // catbox (or any direct .mp4) links. One is picked randomly. Leave [] for no video.
  videoLinks: [
     "https://files.catbox.moe/f9h3t5.mp4",
  ]
};
// =========================================================

// Stops the same message from being answered twice
// (admins can use commands without a prefix, so onStart AND onChat both fire)
const handled = new Set();

async function sendBossInfo({ event, message }) {
  const msgId = event && event.messageID;
  if (msgId) {
    if (handled.has(msgId)) return;
    handled.add(msgId);
    setTimeout(() => handled.delete(msgId), 15000);
  }

  const timeBD = moment().tz("Asia/Dhaka");

  const infoMsg = `╭────────────────────╮
   👑 𝗕𝗢𝗦𝗦 𝗣𝗥𝗢𝗙𝗜𝗟𝗘 👑
╰────────────────────╯

🪪 𝗜𝗗𝗘𝗡𝗧𝗜𝗧𝗬
   👤 Name       : ${BOSS.name}
   🎂 Age        : ${BOSS.age}
   💞 Status     : ${BOSS.relationship}
   🕌 Religion   : ${BOSS.religion}
   📍 Address    : ${BOSS.address}

📡 𝗥𝗘𝗔𝗖𝗛 𝗠𝗘
   👨 Facebook   : ${BOSS.fbName}
   🔗 Fb Link    : ${BOSS.fbLink}
   📱 WhatsApp   : ${BOSS.whatsapp}
   ✈️ Telegram   : ${BOSS.telegram}

💻 𝗦𝗬𝗦𝗧𝗘𝗠${BOSS.portfolio ? `
   🌐 Portfolio  : ${BOSS.portfolio}` : ""}
   📅 Date (BD)  : ${timeBD.format("DD MMMM, YYYY")}
   🕒 Time (BD)  : ${timeBD.format("hh:mm:ss A")}

💎 Thanks for using my bot!
⚡ Powered by RN_MUSIC`;

  if (!BOSS.videoLinks.length) return message.reply(infoMsg);

  try {
    const videoLink = BOSS.videoLinks[Math.floor(Math.random() * BOSS.videoLinks.length)];
    const video = await axios.get(videoLink, {
      responseType: "stream",
      timeout: 30000,
      maxRedirects: 5,
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    video.data.path = "boss.mp4";
    return message.reply({ body: infoMsg, attachment: video.data });
  } catch (error) {
    return message.reply(infoMsg);
  }
}

module.exports = {
  config: {
    name: "boss",
    aliases: ["bossinfo"],
    version: "1.0",
    author: "RN MUSIC",
    countDown: 5,
    role: 0,
    shortDescription: { en: "Show boss information" },
    category: "owner",
    guide: { en: "{pn}" }
  },

  onStart: async function ({ event, message }) {
    return sendBossInfo({ event, message });
  },

  onChat: async function ({ event, message }) {
    const body = event.body?.trim().toLowerCase();
    if (["boss", "bossinfo"].includes(body)) {
      return sendBossInfo({ event, message });
    }
  }
};
