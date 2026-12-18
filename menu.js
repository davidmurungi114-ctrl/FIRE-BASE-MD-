const config = require("./config");

function buildMenu(pushname, speed) {
  const head = `
╭━━━〔 ✦ 𝗙𝗜𝗥𝗘-𝗕𝗔𝗦𝗘-𝗠𝗗 ✦ 〕━━━╮
┃  𝙎𝙈𝘼𝙍𝙏 𝙒𝙃𝘼𝙏𝙎𝘼𝙋𝙋 𝘾𝙊𝙈𝙈𝘼𝙉𝘿 𝘾𝙀𝙉𝙏𝙀𝙍  ┃
╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯

┌─〔 𝗟𝗜𝗩𝗘 𝗦𝗧𝗔𝗧𝗨𝗦 〕──────────────┐
│ ◈ User    : ${pushname}
│ ◈ Mode    : PUBLIC
│ ◈ Speed   : ${speed} ms
│ ◈ Prefix  : ${config.PREFIX}
│ ◈ Owner   : ${config.OWNER_NAME}
│ ◈ Number  : +${config.OWNER_NUMBER}
└─────────────────────────────┘
`;

  const sections = [
    {
      icon: "🤖", title: "𝘼𝙄", bullet: "✫", cmds: ["Ai", "Gpt", "Chatgpt", "Gemini", "Vision", "Imagine", "Define", "Google", "Image", "Img", "Summarize", "Fixgrammar", "Grammar", "Deepseek", "Mistral", "Claude", "Perplexity", "Transcript", "Describe"]
    },
    {
      icon: "🎭", title: "𝘾𝙊𝘿𝙄𝙉𝙂", bullet: "◎", cmds: ["Enc", "Encrypt", "Genpassword", "Compile-py", "Run-py", "Compile-js", "Run-js", "Compile-c", "Run-c", "Compile-c++", "Run-c++"]
    },
    {
      icon: "🔃", title: "𝘾𝙊𝙉𝙑𝙀𝙍𝙏𝙀𝙍", bullet: "◈", cmds: ["Topdf", "Pdf", "Img2pdf", "Text2pdf", "Toexcel", "Excel", "Toword", "Word", "Tovideo", "Mp4", "Toaudio", "Toimg", "Photo", "Ocr", "Scan", "Sticker", "St", "Togif", "Gif", "Tomp3", "Ttovoice", "Listen", "Take", "Steal", "Round"]
    },
    {
      icon: "📥", title: "𝘿𝙊𝙒𝙉𝙇𝙊𝘼𝘿𝙎", bullet: "✦", cmds: ["Ytsearch", "Play", "Ytmp3", "Ytmp4", "Video", "Spotify", "Shazam", "Insta", "Igdl", "Tiktok", "Tikdl", "Twitter", "Xdl", "Fbdl", "Facebook", "Pinterest", "Lyrics", "Movie", "Apk"]
    },
    {
      icon: "🎆", title: "𝙈𝙀𝘿𝙄𝘼", bullet: "◇", cmds: ["Blur", "Greyscale", "Bw", "Invert", "Musiccard", "Ppcouple", "Stickerpack", "Meme", "Vv", "Botpp", "Getpp", "Removebg", "Upscale", "Enhance", "Hd", "Save", "Forward", "Circle", "Bassboost", "Nightcore", "Slow", "Reverb"]
    },
    {
      icon: "📌", title: "𝙂𝘼𝙈𝙀𝙎", bullet: "✠", cmds: ["Daily", "Claim", "Balance", "Bal", "Wallet", "Leaderboard", "Lb", "Trivia", "Quiz", "Blackjack", "21", "Chess", "Dare", "Hangman", "Memory", "Match", "Numberguess", "Slots", "Spin", "Snake", "Tetris", "Truth", "Tictactoe", "Ttt", "Xoxo", "Wordle"]
    },
    {
      icon: "👥", title: "𝙂𝙍𝙊𝙐𝙋", bullet: "✧", cmds: ["Icon", "Setpp", "Revoke", "Newlink", "Link", "Delete", "Del", "Subject", "Setdesc", "Desc", "Tagall", "All", "Add", "Approve", "Kick", "Promote", "P", "Demote", "D", "Close", "Mute", "Open", "Unmute", "Welcome", "Goodbye", "Antilink", "Antibot", "Poll", "Vcf", "Online"]
    },
    {
      icon: "👑", title: "𝙊𝙒𝙉𝙀𝙍", bullet: "✥", cmds: ["Settings", "Mode", "Prefix", "Autolike", "Autobio", "Autoview", "Block", "Unblock", "Broadcast", "Cast", "Restart", "Update", "Eval", "Blocklist", "Getfile", "Sendfile", "Shell", "Exec", "Addsudo", "Delsudo", "Sudos", "Clearsudo", "Logout", "Join", "Setbotname", "Setfooter", "Setprefix", "Shutdown", "Sleep", "Pause", "Start", "Bcall", "Groupadd", "Setmenu", "Pingapi"]
    },
    {
      icon: "⚽️", title: "𝙁𝙊𝙊𝙏𝘽𝘼𝙇𝙇", bullet: "❅", cmds: ["Epl", "Premierleague", "Laliga", "Liga", "Bundesliga", "Bdl", "Ligue1", "Lg1", "Seriea", "Sl1", "Ucl", "Uefa", "Fifa", "Ffa", "Worldcup", "Playoffs", "Wcbracket", "Wcko", "Euro", "Eu", "Topscorers", "Laligascorers", "Uclscorers"]
    }
  ];

  let menu = head;
  for (const s of sections) {
    menu += `\n┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈\n`;
    menu += `╭─〔 ${s.icon} ${s.title} 〕─⟦ ${s.cmds.length} ⟧\n`;
    for (const c of s.cmds) {
      menu += `│ ${s.bullet} ${toBold(c)}\n`;
    }
    menu += `╰─────────────────────────────╯`;
  }

  menu += `

┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈
╭─〔 🔗 𝙇𝙄𝙉𝙆𝙎 〕─────────────┐
│ 👥 Group   : ${config.GROUP_LINK}
│ 📢 Channel : ${config.CHANNEL_LINK}
│ 📞 Owner   : wa.me/${config.OWNER_NUMBER}
╰─────────────────────────────╯

╭━━━〔 ⚡ 𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗖𝗢𝗢𝗟𝗚𝗨𝗬 𝗧𝗘𝗖𝗛 𝗪𝗥𝗟𝗗 𝗨𝗚 ⚡ 〕━━━╮
╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;

  return menu;
}

// Convert ASCII to bold Unicode (like the style you showed)
function toBold(str) {
  const bold = {
    A: "𝗔", B: "𝗕", C: "𝗖", D: "𝗗", E: "𝗘", F: "𝗙", G: "𝗚", H: "𝗛", I: "𝗜",
    J: "𝗝", K: "𝗞", L: "𝗟", M: "𝗠", N: "𝗡", O: "𝗢", P: "𝗣", Q: "𝗤", R: "𝗥",
    S: "𝗦", T: "𝗧", U: "𝗨", V: "𝗩", W: "𝗪", X: "𝗫", Y: "𝗬", Z: "𝗭",
    a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲", f: "𝗳", g: "𝗴", h: "𝗵", i: "𝗶",
    j: "𝗷", k: "𝗸", l: "𝗹", m: "𝗺", n: "𝗻", o: "𝗼", p: "𝗽", q: "𝗾", r: "𝗿",
    s: "𝘀", t: "𝘁", u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅", y: "𝘆", z: "𝘇",
    0: "𝟬", 1: "𝟭", 2: "𝟮", 3: "𝟯", 4: "𝟰", 5: "𝟱", 6: "𝟲", 7: "𝟳", 8: "𝟴", 9: "𝟵"
  };
  return str.replace(/[A-Za-z0-9]/g, (ch) => bold[ch] || ch);
}

module.exports = { buildMenu };
