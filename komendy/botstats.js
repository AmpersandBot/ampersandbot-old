const Discord = require("discord.js");
const config = require("../config.json")
const RAMusage = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);
const percentMemory = (RAMusage / 4096);

exports.run = async(client, message, args) => {
    // do uptime
    let msUptime = client.uptime;
    let sekundy = Math.floor(msUptime / 1000);
    let minuty = Math.floor(sekundy / 60);
    let godziny = Math.floor(sekundy / 3600);
    let dni = Math.floor(sekundy / 86400);
    const aa = godziny*60
    const min = minuty - aa
    const bb = minuty*60
    const sek = sekundy - bb
    const cc = dni*24
    const d = dni - cc

    // do wysłania
    let stats = new Discord.MessageEmbed()
      .setTitle("Statystyki bota")
      .addField("Wersja AmpersandBota", `${config.wersja}`, true)
      .addField("Wersja discord.js", `${Discord.version}`, true)
      .addField("Uptime bota", (`${d}d ${godziny}h ${min}m ${sek}s`), true)
      .addField("Użycie RAMu", `${RAMusage} MB / 4096 MB (${(percentMemory * 100).toFixed(2)}% użycia)`, true)
      .addField("Ping", `${Math.floor(client.ws.ping)} milisekund`, true)
      .addField("Liczba kanałów", client.channels.cache.size.toLocaleString(), true)
      .addField("Liczba unikatowych użytkowników", client.users.cache.size.toLocaleString(), true)
      .addField("Liczba serwerów na których jest bot", client.guilds.cache.size.toLocaleString(), true)
      .setFooter("Chciałbyś dodać bota na serwer? Wpisz a?invite!")
      .setTimestamp();
    message.channel.send(stats);
}
