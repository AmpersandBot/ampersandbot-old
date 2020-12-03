const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let roleName = message.guild.roles.find(x => x.name === args.join(" ")) || message.guild.roles.find(x => x.id === args.join(" "))
  let embed = new Discord.MessageEmbed()
    .setDescription(
      `Rolę o nazwie ${roleName} posiada **${roleName.members.size}** osób.`
    )
    .setColor("#00ff00");
  message.channel.send(embed);
  if (!roleName) {
    let embed = new Discord.MessageEmbed()
      .setDescription(
        "Nie podałeś ID lub nazwy roli do sprawdzenia."
      )
      .setColor("#ff0000");
    message.channel.send(embed);
  }
};
