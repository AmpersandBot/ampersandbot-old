const Discord = require("discord.js");
const db = require("quick.db");
const types = {
  dm: "Wiadomości prywatne",
  group: "Grupa DM",
  text: "Kanał tekstowy",
  voice: "Kanał głosowy",
  category: "Kategoria",
  news: "Kanał do ogłoszeń",
  store: "Kanał sklepu"
};
exports.run = async (client, channel, message) => {
  if (!db.fetch(`${channel.guild.id}.logsChannels`)) return;
  try {
    let logich = db.fetch(`${channel.guild.id}.logsChannels`);
    let removedCh = new Discord.MessageEmbed()
      .setTitle("Usunięto kanał")
      .addField("Nazwa kanału", `${channel.name}`, true)
      .addField("ID kanału", `${channel.id}`, true)
      .addField("Typ kanału", types[channel.type], true)
      .setColor("#ff0000")
      .setTimestamp();
    client.channels.get(`${logich}`).send(removedCh);
  } catch (err) {
    return;
  }
};
