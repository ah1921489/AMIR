// Keeps the balance of every UID in config.json -> "adminBot" at an unlimited (huge) amount.
const UNLIMITED = 1e15;

async function topUp(usersData, uid) {
  try {
    const money = Number(await usersData.get(uid, "money")) || 0;
    if (money < UNLIMITED || money > 9e15) {
      await usersData.set(uid, { money: UNLIMITED });
    }
  } catch (_) {}
}

function getAdmins() {
  const list = global.GoatBot?.config?.adminBot;
  return Array.isArray(list) ? list.map(String).filter(Boolean) : [];
}

module.exports = {
  config: {
    name: "adminmoney",
    version: "1.0",
    author: "RN MUSIC",
    countDown: 5,
    role: 2,
    shortDescription: { en: "Unlimited balance for bot admins" },
    category: "owner",
    guide: { en: "{pn}" }
  },

  // runs once when the bot loads the command
  onLoad: async function ({ usersData }) {
    for (const uid of getAdmins()) await topUp(usersData, uid);
  },

  onStart: async function ({ message, usersData }) {
    const admins = getAdmins();
    for (const uid of admins) await topUp(usersData, uid);
    return message.reply(`✅ Unlimited balance is active for ${admins.length} admin(s).`);
  },

  // runs on every message: if the sender is an admin, refill their balance
  onChat: async function ({ event, usersData }) {
    const uid = String(event.senderID);
    if (getAdmins().includes(uid)) await topUp(usersData, uid);
  }
};
