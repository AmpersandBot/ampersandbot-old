const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async(client, message, args) => {
  let embed = new Discord.MessageEmbed()
  .setTitle("Losowa baza do zdjęcia profilowego")
  .setImage(`https://i.picsum.photos/id/${Math.floor(Math.random() * 999) + 100}/512/512.jpg`)
  .setFooter(`AmpersandBot powered by ${config.autor} | API: https://picsum.photos`)
  .setColor("RANDOM");
  message.channel.send(embed);
}
