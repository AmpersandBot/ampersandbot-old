const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, newMessage) => {
   if (!db.fetch(`${message.guild.id}.logi`) || newMessage.embeds.length !== 0) return;
  try {
    let logich = db.fetch(`${message.guild.id}.logi`);
    let editedMsg = new Discord.MessageEmbed()
      .setTitle(":pencil2: Zedytowano wiadomość")
      .addField("💬 Stara treść wiadomości", `${message.content}`, true)
      .addField("💬 Nowa treść wiadomości", `${newMessage.content}`, true)
      .addField("👤 Autor wiadomości", `${message.author.username} (ID: ${message.author.id})`, true)
      .addField("🎚️ Kanał", `${message.channel}`, true)
      .addField(":link: Link do wiadomości", `[Kliknij tutaj](https://discord.com/channels/${message.guild.id}/${message.channel.id}/${message.id})`, true)
      .setColor("#ebb209")
      .setTimestamp()
      .setFooter("System logów w AmpersandBocie");
    if (message.content == newMessage.content) return;
    client.channels.cache.get(`${logich}`).send(editedMsg);
  } catch (err) {
    return;
  }
};
