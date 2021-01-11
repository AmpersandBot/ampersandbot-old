const Discord = require("discord.js");
const db = require("quick.db");
const talkedRecently = new Set();

exports.run = async (client, message, args) => {
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoins`))
    await db.set(`${message.guild.id}.${message.author.id}.ampersandCoins`, 0);
  let salary = Math.floor(Math.random() * 500) + 50;
  let workStrings = [
    `Pracujesz jako kasjer w Biedronce, zarabiasz ${salary}`,
    `Kosisz trawę sąsiadowi, twój zarobek wynosi ${salary}`,
    `Tworzysz grafiki. Dzięki temu stałeś/aś się popularny/a, zarabiając ${salary}`,
    `Naprawiłeś kilka komputerów. Twój zysk wynosi ${salary}`,
    `Testujesz nowe egzemplarze samochodów. Zarabiasz ${salary}`
    
  ];
  let finalWorkString =
    workStrings[Math.floor(Math.random() * workStrings.length)];
  if (talkedRecently.has(message.author.id)) {
    return message.channel.send(
      `Musisz poczekać! Pracę możesz podejmować co **1 godzinę.**`
    );
  } else {
    talkedRecently.add(message.author.id);
    setTimeout(() => {
      // Removes the user from the set after a minute
      talkedRecently.delete(message.author.id);
    }, 3600000);
    db.add(`${message.guild.id}.${message.author.id}.ampersandCoins`, salary);
    let embed = new Discord.MessageEmbed()
      .setTitle("Praca")
      .setDescription(finalWorkString + " AmpersandCoins")
      .setColor("RANDOM");
    return message.channel.send(embed);
  }
};
