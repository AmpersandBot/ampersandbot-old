const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message) => {
  if (!db.fetch(`${message.guild.id}.logi`)) return;
  try {
    let logich = db.fetch(`${message.guild.id}.logi`);
      let removedMsg = new Discord.MessageEmbed()
      .setTitle(":x: Usunięto wiadomość")
      .addField("💬 Treść wiadomości", `${message.content}`, true)
      .addField("👤 Autor wiadomości", `${message.author.username} (ID: ${message.author.id})`, true)
      .addField(":pager: ID wiadomości", `${message.id}`, true)
      .addField("🎚️ Kanał", `${message.channel}`, true)
      .setColor("#ff0000")
      .setTimestamp()
      .setFooter("System logów w AmpersandBocie");
      client.channels.cache.get(`${logich}`).send(removedMsg);
    db.set(`${message.guild.id}.snipeMessage.content`, message.content);
    db.set(`${message.guild.id}.snipeMessage.author`, message.author.username);
  } catch (err) {
    return;
  }
};
