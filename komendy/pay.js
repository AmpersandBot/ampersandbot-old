const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
  let ampersandCoinsReceiver = message.mentions.users.first().id; // wzmianka
  let paidAmpersandCoins = args[1]; // liczba AmpersandCoins
  
  // jeżeli nie ma ID użytkownika
  if (!ampersandCoinsReceiver) return message.channel.send("Musisz podać ID użytkownika (lub go oznaczyć), któremu chcesz przekazać AmpersandCoins.");
  
  // jeżeli nie podano liczby AmpersandCoins do przelania
  if (!paidAmpersandCoins) return message.channel.send("Nie podałeś liczby AmpersandCoins do przekazania.");

  // jeżeli argument <liczba monet> jest mniejsza niż 0
  if (paidAmpersandCoins < 0) return message.channel.send("Chyba nie chcesz nikogo okraść, prawda?")
  
  // jeżeli argument <liczba monet> nie jest liczbą
  if (isNaN(paidAmpersandCoins)) return message.channel.send("Argument `<liczba AmpersandCoins>` nie jest liczbą.");
  
  // jeżeli liczba monet do przekazania jest większa niż balans konta
  if (paidAmpersandCoins > db.get(`${message.guild.id}.${message.author.id}.ampersandCoins`)) return message.channel.send("Liczba monet do przekazania innej osobie jest większa niż Twój balans konta.")
  
  // jeżeli wszystko się zgadza
  db.subtract(`${message.guild.id}.${message.author.id}.ampersandCoins`, paidAmpersandCoins);
  db.add(`${message.guild.id}.${ampersandCoinsReceiver}.ampersandCoins`, paidAmpersandCoins);
  let embed = new Discord.MessageEmbed()
  .setTitle("Przekazywanie pieniędzy")
  .setDescription(`Przekazujesz użytkownikowi <@${ampersandCoinsReceiver}> ${paidAmpersandCoins} AmpersandCoins`)
  .setColor("GREEN");
  message.channel.send(embed);
}
