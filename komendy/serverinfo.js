const Discord = require("discord.js");
const moment = require("moment");

exports.run = async(client, message, args) => {
  // konfiguracja embeda
    let sicon = message.guild.avatarURL;
    moment.locale("pl");
    if (message.guild.afkChannelID == null) {
      message.guild.afkChannelID = "Brak kanału AFK";
    }

    let infoEmbed = new Discord.MessageEmbed()
      .setTitle(message.guild.name + ` - informacje`)
      .addField("Stworzony dnia ", moment(message.guild.createdAt).format("LLLL"))
      .addField("Dołączyłeś na ten serwer ", moment(message.guild.joinedAt).format("LLLL"))
      .addField("Liczba członków ", message.guild.memberCount)
      .addField("ID kanału AFK (Away From Keyboard) ", message.guild.afkChannelID)
      .addField("ID serwera ", message.guild.id)
      .addField("Ilość emoji na serwerze", message.guild.emojis.map(e => e.name).length)
      .setFooter("Wywołane przez " + message.author.tag)
      .setColor("RANDOM");
    message.channel.send(infoEmbed);
}