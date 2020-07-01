const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let imgURL = args.join(" ");
  if (!imgURL) {
    let embed = new Discord.RichEmbed()
      .setImage(
        `https://api.alexflipnote.dev/amiajoke?image=${message.author.avatarURL}`
      )
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  } else {
    let embed = new Discord.RichEmbed()
      .setImage(`https://api.alexflipnote.dev/amiajoke?image=${imgURL}`)
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  }
};
