const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let item = args.join(" ");
  if (item) {
    let howgayEmbed = new Discord.MessageEmbed()
      .setTitle(":rainbow_flag: Wynik testu")
      .setDescription(
        `${item} jest gejem w ${Math.floor(Math.random() * 100 + 1)}%`
      )
      .setColor("RANDOM");
    message.channel.send(howgayEmbed);
  }
  if (!item) {
    let infoEmbed = new Discord.MessageEmbed()
      .setTitle(":information_source: Prawidłowe użycie komendy")
      .setDescription(
        "**Użycie komendy:** a?howgay <przedmiot>\n**Przykład:** a?howgay test"
      )
      .setColor("#000fff");
    message.channel.send(infoEmbed);
  }
};
