const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let imgURL = args.join(" ");
  if (!imgURL) {
    const url = client.afnote.image.amiajoke({ image: message.author.avatarURL({format: 'png', size: 512}) });
    let embed = new Discord.MessageEmbed()
      .setImage(
        url
      )
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  } else {
    const url = client.afnote.image.amiajoke({ image: imgURL });
    let embed = new Discord.MessageEmbed()
      .setImage(url)
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  }
};
