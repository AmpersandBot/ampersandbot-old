const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  let imgsklep = Math.floor(Math.random() * 5 + 1);
  if (imgsklep == 1) {
    let mediaexpertEmbed = new Discord.MessageEmbed()
      .setTitle("Losowy sklep MediaExpert")
      .setImage(
        "https://cdn.discordapp.com/attachments/660855930006667274/661569028334026762/Stary_dom_w_Grabowie_Krasnowoli_-_Warszawa_Ursynow.png"
      )
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    message.channel.send(mediaexpertEmbed);
  }
  if (imgsklep == 2) {
    let mediaexpertEmbed = new Discord.MessageEmbed()
      .setTitle("Losowy sklep MediaExpert")
      .setImage(
        "https://cdn.discordapp.com/attachments/660855930006667274/661569901764542484/ciekawy_wawer_pl_Dom_Pielegniarek_05.png"
      )
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    message.channel.send(mediaexpertEmbed);
  }
  if (imgsklep == 3) {
    let mediaexpertEmbed = new Discord.MessageEmbed()
      .setTitle("Losowy sklep MediaExpert")
      .setImage(
        "https://cdn.discordapp.com/attachments/660855930006667274/661571956457340928/22692Kazimierz_.png"
      )
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    message.channel.send(mediaexpertEmbed);
  }
  if (imgsklep == 4) {
    let mediaexpertEmbed = new Discord.MessageEmbed()
      .setTitle("Losowy sklep MediaExpert")
      .setImage(
        "https://cdn.discordapp.com/attachments/660855930006667274/661570012292710400/unknown.png"
      )
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    message.channel.send(mediaexpertEmbed);
  }
  if (imgsklep == 5) {
    let mediaexpertEmbed = new Discord.MessageEmbed()
      .setTitle("Losowy sklep MediaExpert")
      .setImage(
        "https://cdn.discordapp.com/attachments/660855930006667274/661572361882959881/Marcinkowice-ul.png"
      )
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    message.channel.send(mediaexpertEmbed);
  }
};
