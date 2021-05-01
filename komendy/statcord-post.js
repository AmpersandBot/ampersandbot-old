const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  if (message.author.id !== '309427040908476416' || message.author.id !== '353067694565883915') return message.channel.send('Komenda dostępna tylko dla właścicieli bota!');
  client.statcord.post();
  message.channel.send('Pomyślnie wysłano statystyki!');
};
