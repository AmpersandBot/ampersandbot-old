const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  if (message.member.hasPermission("MANAGE_MESSAGES")) {
  let toSend = args.join(" ");
  let embed = new Discord.MessageEmbed()
    .setTitle(`${message.author.username} chciał powiedzieć, że:`)
    .setDescription(toSend)
    .setColor("RANDOM");
  message.delete();
  message.channel.send(embed);
  } else {
    let embed = new Discord.MessageEmbed()
    .setTitle(":no_entry: Nie posiadasz wymaganych permisji!")
    .setDescription("Musisz mieć permisję do **zarządzania wiadomościami**, żeby wywołać komendę.")
    .setColor("RED");
    message.channel.send(embed);
  }
};
