const Discord = require("discord.js");

exports.run = async(client, message, args) => {
  let urladdress = args[0];
  if (!urladdress) {
    let embed = new Discord.MessageEmbed()
    .setImage(`https://api.patryqhyper.pl/v1/image/emboss?url=${message.author.avatarURL}`)
    .setFooter(`Powered by api.patryqhyper.pl`)
    .setTimestamp();
    message.channel.send(embed);
  } else {
    let embed = new Discord.MessageEmbed()
    .setImage(`https://api.patryqhyper.pl/v1/image/emboss?url=${urladdress}`)
    .setFooter(`Powered by api.patryqhyper.pl`)
    .setTimestamp();
    message.channel.send(embed);
  }
}