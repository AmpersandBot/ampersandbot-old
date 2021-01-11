const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoins`)) await db.set(`${message.guild.id}.${message.author.id}.ampersandCoins`, 0);
  if (!db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`)) await db.set(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`, 0);

  if (args[0] < 0) return message.channel.send("Nie możesz wypłacać ujemnej liczby AmpersandCoins. I tak musiałbyś zwrócić dług.")
  
  if (!args[0]) return message.channel.send("Do prawidłowego wywołania komendy brakuje argumentu `<liczba AmpersandCoins>`.")
  
  if (isNaN(args[0])) return message.channel.send("Podany argument nie jest liczbą. Upewnij się, że argument `<liczba AmpersandCoins>` jest prawidłowy.")
  
  if (db.fetch(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`) < args[0]) return message.channel.send(`Balans konta bankowego jest niższy, niż liczba AmpersandCoins którą chcesz wypłacić na swoje główne konto.\nW banku posiadasz ${db.get(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`)} AmpersandCoins.`)
 
  db.add(`${message.guild.id}.${message.author.id}.ampersandCoins`, args[0]);
  db.subtract(`${message.guild.id}.${message.author.id}.ampersandCoinsBank`, args[0]);
  let embed = new Discord.MessageEmbed()
  .setTitle("Pomyślnie dokonano wypłaty!")
  .setDescription(`Z banku wypłacono ${args[0]} AmpersandCoins.`)
  .setColor("GREEN");
  return message.channel.send(embed);
}
