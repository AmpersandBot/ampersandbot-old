const Discord = require("discord.js");
const db = require("quick.db");
const talkedRecently = new Set();

exports.run = async (client, message, args) => {
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoins`))
    await db.set(`${message.guild.id}.${message.author.id}.ampersandCoins`, 0);
  let salary = Math.floor(Math.random() * 100) + 10;
  let workStrings = [
    `Grabisz liście. Zarabiasz ${salary}`,
    `Urządzasz wyprzedaż garażową, zarobek wynosi ${salary}`,
    `Przewozisz ludzi swoim samochodem (używając Bolta), zarabiając ${salary}`,
    `Udostępniłeś film na YouTube, otrzymałeś kilkadziesiąt wyświetleń oraz datek od widza w wysokości ${salary}`,
    `Walczysz z ostrym cieniem mgły i otrzymujesz ${salary}`
  ];
  let finalWorkString =
    workStrings[Math.floor(Math.random() * workStrings.length)];
  if (talkedRecently.has(message.author.id)) {
    return message.channel.send(
      `Musisz poczekać! Dorabiać możesz co **1 godzinę.**`
    );
  } else {
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 3600000);
    db.add(`${message.guild.id}.${message.author.id}.ampersandCoins`, salary);
    let embed = new Discord.MessageEmbed()
      .setTitle("Dorabianie")
      .setDescription(finalWorkString + " AmpersandCoins")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
