const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let developerPermsID = ["353067694565883915", "309427040908476416"];
  let nEmbed = new Discord.MessageEmbed()
    .setTitle("<:error:707167053693321236> Brak uprawnień!")
    .setDescription(
      "Wygląda na to, że dostęp do tej komendy mają jedynie deweloperzy AmpersandBota."
    )
    .setColor("#ff0000");
  if (!developerPermsID.includes(message.author.id))
    return message.channel.send(nEmbed);

  let argsEmbed = new Discord.MessageEmbed()
    .setTitle("<:error:707167053693321236> Nie podałeś ID osoby.")
    .setDescription(
      "Nie możesz zbanować globalnie, jeżeli nie podałeś ID osoby!"
    )
    .setColor("RED");
  if (!args[0]) return message.channel.send(argsEmbed);
  db.push(`globalBans.idBans`, args[0]);
  let successEmbed = new Discord.MessageEmbed()
    .setTitle("<:info:707168503077273630> Globalnie zbanowano podaną osobę!")
    .setDescription(
      `Zbanowałeś globalnie osobę o ID ${args[0]} (<@${args[0]}>).`
    )
    .setColor("GREEN");
  message.channel.send(successEmbed);
};
