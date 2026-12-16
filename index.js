const {
  default: makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  DisconnectReason,
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const config = require("./config");
const { handleCommand } = require("./command");

const logger = pino({ level: "silent" });

async function startFireBase() {
  const { state, saveCreds } = await useMultiFileAuthState("./session");
  const { version } = await fetchLatestBaileysVersion();

  const sock = makeWASocket({
    version,
    logger,
    printQRInTerminal: false,
    browser: ["FIRE BASE MD", "Chrome", "120.0.0"],
    auth: state,
  });

  // Pairing code if no session exists
  if (!sock.authState.creds.registered && config.PAIR_NUMBER) {
    setTimeout(async () => {
      const code = await sock.requestPairingCode(config.PAIR_NUMBER);
      console.log(`══════════════════════════════`);
      console.log(`🔥 FIRE BASE MD — PAIRING CODE`);
      console.log(`   👉 ${code}`);
      console.log(`══════════════════════════════`);
    }, 3000);
  } else {
    console.log("✅ Session loaded — FIRE BASE MD is starting...");
  }

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === "connecting") console.log("🔌 Connecting to WhatsApp...");
    if (connection === "open") {
      console.log("══════════════════════════════");
      console.log("🔥 FIRE BASE MD CONNECTED ✅");
      console.log("⚡ Powered by COOLGUY TECH WRLD UG");
      console.log("📞 +256 781 539 746");
      console.log("══════════════════════════════");
    }
    if (connection === "close") {
      const code = lastDisconnect?.error?.output?.statusCode;
      if (code === DisconnectReason.loggedOut) {
        console.log("❌ Logged out. Delete ./session and restart to pair again.");
        fs.rmSync("./session", { recursive: true, force: true });
      }
      console.log("🔄 Reconnecting...");
      startFireBase();
    }
  });

  sock.ev.on("messages.upsert", async (msg) => {
    try {
      await handleCommand(sock, msg, config);
    } catch (e) {
      console.error("Command error:", e);
    }
  });
}

startFireBase();
