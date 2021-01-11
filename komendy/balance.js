const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let ampersandCoinsBalance = message.mentions.users.first();
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoins`)) await db.set(`${message.guild.id}.${message.author.id}.ampersandCoins`, 0);
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`)) await db.set(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`, 0);
  
  if (!ampersandCoinsBalance) {
    let embed = new Discord.MessageEmbed()
      .setTitle("Stan twojego konta na tym serwerze")
      .addField(`Na koncie posiadasz`, `${db.get(`${message.guild.id}.${message.author.id}.ampersandCoins`)} AmpersandCoins`, true)
      .addField(`W banku posiadasz`, `${db.get(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`)} AmpersandCoins`, true)
      .addField(`Wartość konta`, `${db.get(`${message.guild.id}.${message.author.id}.ampersandCoins`) + db.get(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`)} AmpersandCoins`, true)
      .setColor("RANDOM");
    return message.channel.send(embed);
  } else {
    let embed = new Discord.MessageEmbed()
      .setTitle("Stan konta innej osoby na tym serwerze")
      .setDescription(`Sprawdzasz stan konta osoby ${ampersandCoinsBalance}.`)
      .addField(`Na koncie posiada`, `${db.get(`${message.guild.id}.${ampersandCoinsBalance.id}.ampersandCoins`)} AmpersandCoins`)
      .addField(`W banku posiada`, `${db.get(`${message.guild.id}.${ampersandCoinsBalance.id}.ampersandCoinsBank`)} AmpersandCoins`)
      .addField(`Wartość konta`, `${db.get(`${message.guild.id}.${ampersandCoinsBalance.id}.ampersandCoins`) + db.get(`${message.guild.id}.${ampersandCoinsBalance.id}.ampersandCoinsBank`)} AmpersandCoins`)
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
