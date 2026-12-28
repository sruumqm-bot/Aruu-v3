exports.config = {
  name: "fork",
  version: "1.0.0",
  author: "EryXenX",
  countDown: 0,
  role: 0,
  shortDescription: "Fork Link",
  longDescription: "Responds with GitHub repo link when 'fork' or 'repository' is mentioned. Cooldown: 10 seconds.",
  category: "system",
  guide: {
    en: "Type 'fork' or 'repository'"
  }
};

const last = {};
const cool = 10000;

exports.onStart = async function(){};

exports.onChat = async function({event: z, api: y}){
  const t = z.threadID;
  const n = Date.now();
  if(last[t] && n - last[t] < cool) return;

  const m = (z.body || "").toLowerCase().trim();
  if(!m) return;

  const fork = m.includes("fork") || m.includes("repository");

  if(fork){
    y.sendMessage(
`亗 𝗔𝗺𝗿 𝗝𝗮𝗺𝗮𝗶 𝗙𝗮𝗵𝗮𝗱 𝟮.𝟬 𝗥𝗲 𝗞𝗼 𝗔𝗺𝗮𝗿 𝗞𝗮𝗰𝗵𝗲 𝗞𝗶 𝗝𝘂𝘁𝗮 𝗗𝗶𝘆𝗲 𝗱𝗶𝗯𝗼🙄👋 亗`,
      t,
      z.messageID
    );

    last[t] = n;
  }
};
