const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let imgURL = args.join(" ");
  if (!imgURL) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":trash: Wygląda na to, że kosz jest pusty")
      .setDescription("Nie podałeś adresu URL obrazka.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    const url = client.afnote.image.trash({ face: message.author.avatarURL({size: 512, format: 'png'}), trash: imgURL });
    const att = new Discord.MessageAttachment(url);
    let embed = new Discord.MessageEmbed()
      .setImage(
        att
      )
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  }
};
