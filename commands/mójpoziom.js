exports.run = async (client, message, args, level) => {
  const Discord = require("discord.js");
  const levelnazwa = client.config.permLevels.find(l => l.level === level).name;
  let pinf = client.embed()
    .setColor("RANDOM")
    .setTitle("Poziom użytkownika " + message.author.username)
    .addField(`Poziom:`, level, false)
    .addField(`Nazwa poziomu:`, levelnazwa, false);
  message.channel.send(pinf);
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["mójlevel", "mojlvl", "mojlevel", "mojpoziom", "mójlvl", "level", "poziom"],
  permLevel: "Użytkownik"
};

exports.help = {
  name: "mójpoziom",
  category: "Informacyjne",
  description: "Zobacz swój poziom.",
  usage: "mójpoziom"
};
