const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let ampersandCoinsBalance = message.mentions.users.first();
  if (!db.fetch(`${message.author.id}.ampersandCoins`)) await db.set(`${message.author.id}.ampersandCoins`, 0);
  
  if (!ampersandCoinsBalance) {
    let embed = new Discord.RichEmbed()
      .setTitle("Stan twojego konta")
      .setDescription(`Na koncie posiadasz ${db.get(`${message.author.id}.ampersandCoins`)} AmpersandCoins.`)
      .setColor("RANDOM");
    return message.channel.send(embed);
  } else {
    let embed = new Discord.RichEmbed()
      .setTitle("Stan konta innej osoby")
      .setDescription(`${ampersandCoinsBalance} na swoim koncie posiada ${db.get(`${ampersandCoinsBalance.id}.ampersandCoins`)} AmpersandCoins.`)
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
