const Discord = require("discord.js");
const db = require("quick.db");

module.exports = async (client, message) => {
  if (!db.fetch(`${message.guild.id}.logi`)) return;
  if (message.author.bot) return;
  try {
    let logich = db.fetch(`${message.guild.id}.logi`);
    let removedMsg = client.embed()
      .setTitle("Usunięto wiadomość:")
      .addField("Treść wiadomości:", `${message.content}`, true)
      .addField("Autor wiadomości:", `${message.author.username}`, true)
      .addField("ID wiadomości:", `${message.id}`, true)
      .addField(
        "Kanał:",
        `${message.channel} \`${message.channel.name}\`(\`${message.channel.id}\`)`,
        true
      )
      .setColor("#ff0000")
      .setTimestamp();
    client.channels.get(`${logich}`).send(removedMsg);
  } catch (err) {
    return;
  }
};
