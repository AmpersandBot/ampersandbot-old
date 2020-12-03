const Discord = require ("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
  let embed = new Discord.MessageEmbed()
  .setTitle("Przechwytywanie ostatniej wiadomości")
  .addField(`Treść wiadomości`, db.fetch(`${message.guild.id}.snipeMessage.content`))
  .addField(`Autor wiadomości`, db.fetch(`${message.guild.id}.snipeMessage.author`))
  .setColor("RANDOM");
  message.channel.send(embed);
}