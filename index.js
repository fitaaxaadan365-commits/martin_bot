const {
  Client,
  GatewayIntentBits,
  PermissionsBitField
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`✅ MARTIN Bot waa online: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    return message.reply("🏓 Pong! MARTIN Bot waa online.");
  }

  if (message.content === "!help") {
    return message.reply(
      `🤖 **MARTIN BOT**

` +
      `!ping — Hubi bot-ka
` +
      `!help — Caawimaad
` +
      `!server — Macluumaadka server-ka`
    );
  }

  if (message.content === "!server") {
    return message.reply(
      `🏠 **Server:** ${message.guild.name}\n` +
      `👥 **Members:** ${message.guild.memberCount}`
    );
  }

  if (message.content.startsWith("!clear")) {
    if (!message.member.permissions.has(
      PermissionsBitField.Flags.ManageMessages
    )) {
      return message.reply("❌ Uma lihid permission-ka Manage Messages.");
    }

    const args = message.content.split(" ");
    const amount = parseInt(args[1]);

    if (!amount || amount < 1 || amount > 100) {
      return message.reply("❌ Isticmaal: `!clear 10`");
    }

    await message.channel.bulkDelete(amount, true);

    return message.channel.send(
      `🧹 Waxaa la tirtiray **${amount}** fariimood.`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);const {
  Client,
  GatewayIntentBits,
  PermissionsBitField
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`✅ MARTIN Bot waa online: ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!ping") {
    return message.reply("🏓 Pong! MARTIN Bot waa online.");
  }

  if (message.content === "!help") {
    return message.reply(
      `🤖 **MARTIN BOT**

` +
      `!ping — Hubi bot-ka
` +
      `!help — Caawimaad
` +
      `!server — Macluumaadka server-ka`
    );
  }

  if (message.content === "!server") {
    return message.reply(
      `🏠 **Server:** ${message.guild.name}\n` +
      `👥 **Members:** ${message.guild.memberCount}`
    );
  }

  if (message.content.startsWith("!clear")) {
    if (!message.member.permissions.has(
      PermissionsBitField.Flags.ManageMessages
    )) {
      return message.reply("❌ Uma lihid permission-ka Manage Messages.");
    }

    const args = message.content.split(" ");
    const amount = parseInt(args[1]);

    if (!amount || amount < 1 || amount > 100) {
      return message.reply("❌ Isticmaal: `!clear 10`");
    }

    await message.channel.bulkDelete(amount, true);

    return message.channel.send(
      `🧹 Waxaa la tirtiray **${amount}** fariimood.`
    );
  }
});

client.login(process.env.DISCORD_TOKEN);