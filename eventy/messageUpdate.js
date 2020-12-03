const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, newMessage) => {
   if (!db.fetch(`${message.guild.id}.logi`) || newMessage.embeds.length !== 0) return;
  try {
    let logich = db.fetch(`${message.guild.id}.logi`);
    let editedMsg = new Discord.MessageEmbed()
      .setTitle("Zedytowano wiadomość")
      .addField("💬 Stara treść wiadomości", `${message.content}`, true)
      .addField("💬 Nowa treść wiadomości", `${newMessage.content}`, true)
      .addField("👤 Autor wiadomości", `${message.author.username}`, true)
      .addField("🎚️ Kanał", `${message.channel}`, true)
      .setColor("#ebb209")
      .setTimestamp()
      .setFooter("System logów w AmpersandBocie");
    client.channels.get(`${logich}`).send(editedMsg);
  } catch (err) {
    return;
  }
};
