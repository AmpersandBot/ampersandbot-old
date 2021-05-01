const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  if (!['353067694565883915', '309427040908476416'].includes(message.author.id)) return message.channel.send('Komenda dostępna tylko dla właścicieli bota!');
  client.statcord.post();
  message.channel.send('Pomyślnie wysłano statystyki!');
};
