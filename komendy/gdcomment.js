const Discord = require("discord.js");
const config = require("../config.json")

exports.run = async (client, message, args) => {
  let text = args.join(" ");
  let likesInt = Math.floor(Math.random() * 99999 + 1);
  let daysInt = Math.floor(Math.random() * 365 + 1);
  
  if (text.length < 1) {
    let errorEmbed = new Discord.MessageEmbed()
    .setTitle("Generator komentarzy Geometry Dash")
    .setDescription("Wymagane argumenty do wywołania komendy: `tekst`")
    .setColor("#ff0000")
    .setFooter("AmpersandBot powered by ", config.autor)
    .setTimestamp()
    message.channel.send(errorEmbed);
  } else {
    let textToSend = (`https://gdcolon.com/tools/gdcomment/img/${text.replace(/ /g, "%20")}?name=${message.author.username}&likes=${likesInt}&color=green&mod=elder&days=${daysInt}-day&uhd`)
    let comment = new Discord.MessageEmbed()
    .setTitle("Generator komentarzy Geometry Dash")
    .setImage(textToSend)
    .setColor("RANDOM");
    message.channel.send(comment);
  }
};
