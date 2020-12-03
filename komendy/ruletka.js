const Discord = require("discord.js");
const db = require("quick.db");
const talkedRecently = new Set();

exports.run = async(client, message, args) => {
  // jeżeli użytkownik uruchamia po raz pierwszy komendę
  if (!db.fetch(`${message.author.id}.ampersandCoins`)) await db.set(`${message.author.id}.ampersandCoins`, 0);
  
  // zdefiniowanie zmiennej do stawki, wygranej, balansu konta oraz losowej szansy wygranej
  let bet = args[0];
  let reward = bet * 2;
  let accountBalance = db.get(`${message.author.id}.ampersandCoins`);
  let winningChance = Math.floor(Math.random() * 100) + 1;
  
  // jeżeli nie podano stawki
  if (!bet) return message.channel.send("Nie podałeś stawki do gry w ruletkę. Nie można rozpocząć gry.")
  
  // jeżeli stawka to nie liczba
  if (isNaN(bet)) return message.channel.send("Podana stawka nie jest liczbą. Nie można rozpocząć gry.");
  
  // jeżeli stawka jest mniejsza niż balans konta
  if (bet > accountBalance) return message.channel.send("Podana stawka przekracza Twój balans konta. Nie można rozpocząć gry.");
  
  // jeżeli wszystko się zgadza
  if (winningChance => 50) {
    db.subtract(accountBalance, bet)
    db.add(accountBalance, reward);
    let embed = new Discord.MessageEmbed()
    .setTitle("Wygrywasz w ruletkę!")
    .addField(":euro: Obstawiona kwota", `${bet} AmpersandCoins`, true)
    .addField(":moneybag: Nagroda", `${reward} AmpersandCoins`, true)
    .setColor("GREEN")
    message.channel.send(embed)
  } else {
    let embed = new Discord.MessageEmbed()
    db.subtract(accountBalance, bet)
    .setTitle("Przegrywasz!")
    .setDescription("Cała twoja stawka przepadła.")
    .addField(":euro: Obstawiona kwota", `${bet} AmpersandCoins`, true)
    .setColor("RED")
    message.channel.send(embed)
  }
}