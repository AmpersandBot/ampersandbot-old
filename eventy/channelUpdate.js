const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, oldChannel, channel, message) => {
  if (!db.fetch(`${channel.guild.id}.logsChannels`)) return;
  try {
    let logich = db.fetch(`${channel.guild.id}.logsChannels`);
    let editedChannel = new Discord.MessageEmbed()
      .setTitle("Kanał został zedytowany")
      .addField("Stara nazwa kanału", `${oldChannel.name}`, true)
      .addField("Nowa nazwa kanału", `${channel.name}`, true)
      .addField("ID kanału", `${channel.id}`, true)
      .setColor("#ffff00")
      .setTimestamp();
    return client.channels.get(`${logich}`).send(editedChannel);
  } catch (err) {
    return;
  }
};
