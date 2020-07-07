const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let ampersandCoinsBalance = message.mentions.users.first();
  if (!db.fetch(`${message.author.id}.ampersandCoins`)) await db.set(`${message.author.id}.ampersandCoins`, 0);
  if (!db.fetch(`${message.author.id}.ampersandCoinsBank`)) await db.set(`${message.author.id}.ampersandCoinsBank`, 0);
  if (!db.fetch(`${ampersandCoinsBalance.id}.ampersandCoins`)) await db.set(`${ampersandCoinsBalance.id}.ampersandCoins`, 0);
  if (!db.fetch(`${ampersandCoinsBalance.id}.ampersandCoinsBank`)) await db.set(`${ampersandCoinsBalance.id}.ampersandCoinsBank`, 0);
  
  if (!ampersandCoinsBalance) {
    let embed = new Discord.RichEmbed()
      .setTitle("Stan twojego konta")
      .addField(`Na koncie posiadasz`, `${db.get(`${message.author.id}.ampersandCoins`)} AmpersandCoins`, true)
      .addField(`W banku posiadasz`, `${db.get(`${message.author.id}.ampersandCoinsBank`)} AmpersandCoins`, true)
      .addField(`Wartość konta`, `${db.get(`${message.author.id}.ampersandCoins`) + db.get(`${message.author.id}.ampersandCoinsBank`)} AmpersandCoins`, true)
      .setColor("RANDOM");
    return message.channel.send(embed);
  } else {
    let embed = new Discord.RichEmbed()
      .setTitle("Stan konta innej osoby")
      .setDescription(`Sprawdzasz stan konta osoby ${ampersandCoinsBalance}.`)
      .addField(`Na koncie posiada`, `${db.get(`${ampersandCoinsBalance.id}.ampersandCoins`)} AmpersandCoins`)
      .addField(`W banku posiada`, `${db.get(`${ampersandCoinsBalance.id}.ampersandCoinsBank`)} AmpersandCoins`)
      .addField(`Wartość konta`, `${db.get(`${ampersandCoinsBalance.id}.ampersandCoins`) + db.get(`${ampersandCoinsBalance.id}.ampersandCoinsBank`)} AmpersandCoins`)
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
