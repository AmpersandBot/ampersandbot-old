const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
  let globalbanList = db.fetch(`globalBans.idBans`)
  let embed = new Discord.MessageEmbed()
  .setTitle("Lista globalnych banów")
  .setDescription(globalbanList)
  .setFooter("Lista pokazuje ID globalnie zbanowanych osób.")
  .setColor("RANDOM");
  message.channel.send(embed);
}