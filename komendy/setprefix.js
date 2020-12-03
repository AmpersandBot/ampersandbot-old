const Discord = require("discord.js");
const db = require("quick.db");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("MANAGE_GUILD")) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do zarządzania serwerem.")
      .setColor("#ff0000");
    return message.channel.send(errorEmbed);
  }
  if (!args[0]) {
    let error = new Discord.MessageEmbed()
      .setTitle("Konfiguracja prefixu")
      .setDescription("Proszę podać następujące informacje: `prefix`")
      .setColor("#FF0000");
    return message.channel.send(error);
  }
  db.set(`${message.guild.id}.prefix`, args[0]);
  let emb = new Discord.MessageEmbed()
    .setTitle("Konfiguracja prefixu")
    .setDescription(`Pomyślnie ustawiono prefix na \`${args[0]}\``)
    .setFooter(`AmpersandBot powered by ${config.autor}`)
    .setColor("#00FF00");
  message.channel.send(emb);
};
