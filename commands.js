const { buildMenu } = require("./menu");

// inside handleCommand switch:
case "menu":
case "start": {
  const speed = (Date.now() - start).toFixed(4); // measure before reply
  await sock.sendMessage(from, {
    image: { url: cfg.BOT_PIC },
    caption: buildMenu(pushname, speed),
  }, { quoted: msg });
  break;
}
