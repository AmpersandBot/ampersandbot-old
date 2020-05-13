const Discord = require("discord.js");
const db = require("quick.db");

module.exports = async (client, oldMessage, newMessage) => {
   if (!db.fetch(`${newMessage.guild.id}.logi`)) return;
  try {
    let logich = db.fetch(`${newMessage.guild.id}.logi`);
    let editedMsg = new client.embed()
      .setTitle("Zedytowano wiadomość")
      .addField("Stara treść wiadomości", `${oldMessage.content}`, true)
      .addField("Nowa treść wiadomości", `${newMessage.content}`, true)
      .addField("ID wiadomości", `${newMessage.id}`, true)
      .addField("Autor wiadomości", `${newMessage.author.username}`, true)
      .addField("Kanał", `${newMessage.channel} \`${newMessage.channel.name}\`(\`${newMessage.channel.id}\`)`, true)
      .setColor("#ffff00")
      .setTimestamp()
    client.channels.get(`${logich}`).send(editedMsg);
  } catch (err) {
    return;
  }
};
