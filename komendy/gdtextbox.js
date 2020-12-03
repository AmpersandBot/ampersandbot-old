const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  let text = args.join(" ");
  let colors = [
    "blue",
    "brown",
    "purple",
    "aqua",
    "green",
    "grey",
    "orange",
    "pink",
    "red"
  ];

  if (!text[0]) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle("Generator pop-upów Geometry Dash")
      .setDescription("Wymagane argumenty do wywołania komendy: `tekst`")
      .setColor("#ff0000")
      .setFooter("AmpersandBot powered by ", config.autor)
      .setTimestamp();
    message.channel.send(errorEmbed);
  } else {
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    let textToSend = `https://gdcolon.com/tools/gdtextbox/img/${text}?color=${randomColor}&name=${message.author.username}&char=scratch`;
    let comment = new Discord.MessageEmbed()
      .setTitle("Generator pop-upów Geometry Dash")
      .setImage(textToSend)
      .setColor("RANDOM");
    message.channel.send(comment);
  }
};
