const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async(client, message, args) => {
  let infoEmbed = new Discord.MessageEmbed()
      .setTitle(":wave: Czesc! Jestem AmpersandBot.")
      .addField(
        "Kim jestem?",
        `Jestem botem stworzonym przez deweloperów: ${config.autor}, ${config.pomocnicy}. Miło Cię widzieć!`
      )
      .addField(
        "Parę słów o mnie",
        "Powstałem 16 listopada 2019 roku. Początkowo miałem być botem moderacyjnym, lecz okazało się że i też dostałem komendy 4fun."
      )
      .addField(
        "Ważne linki",
        "**Wesprzyj rozwój bota:** [kliknij tutaj](https://tipanddonation.com/SlaVistaPL)\n**Wsparcie AmpersandBota:** [kliknij tutaj](https://discord.gg/Sb4f9jq)"
      )
      .setColor("#000fff");
    message.channel.send(infoEmbed);
}