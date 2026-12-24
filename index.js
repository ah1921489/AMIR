const fs = require("fs");
const login = require("fca-nx");

const REACTION = "❤️";   // love react
const MAX = 30;          // ekbare max koyta message e react dibe
const DELAY_MS = 1200;   // protita react er majhe gap (spam detect na hoar jonno)

// Hosting e APPSTATE env variable theke nibe, local e appstate.json theke
const appState = JSON.parse(
  process.env.APPSTATE || fs.readFileSync("appstate.json", "utf8")
);

// Render er moto free host er jonno choto web server (ping korar jonno)
require("http")
  .createServer((req, res) => res.end("Bot is running"))
  .listen(process.env.PORT || 3000);

login({ appState }, (err, api) => {
  if (err) return console.error("Login error:", err);

  api.setOptions({ listenEvents: true, selfListen: true, logLevel: "silent" });
  console.log("Bot chalu hoyeche...");

  api.listenMqtt((err, event) => {
    if (err || event.type !== "message") return;

    // command: "react 10"
    const m = /^react\s+(\d{1,3})$/i.exec((event.body || "").trim());
    if (!m) return;

    const n = Math.min(parseInt(m[1], 10), MAX);

    api.getThreadHistory(event.threadID, n + 1, undefined, (err, history) => {
      if (err) return console.error("History error:", err);

      // command message ta bad diye last n ta
      const targets = history
        .filter((h) => h.messageID !== event.messageID)
        .slice(-n);

      targets.forEach((msg, i) => {
        setTimeout(() => {
          api.setMessageReaction(REACTION, msg.messageID, event.threadID, (e) => {
            if (e) console.error("React error:", e);
          }, true)?.catch(() => {}); // error is already logged above
        }, i * DELAY_MS);
      });
    });
  });
});
