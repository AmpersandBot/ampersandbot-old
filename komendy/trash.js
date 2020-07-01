const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let imgURL = args.join(" ");
  if (!imgURL) {
    let errorEmbed = new Discord.RichEmbed()
      .setTitle(":trash: Wygląda na to, że kosz jest pusty")
      .setDescription("Nie podałeś adresu URL obrazka.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    let embed = new Discord.RichEmbed()
      .setImage(
        `https://api.alexflipnote.dev/trash?face=${message.author.avatarURL}&trash=${imgURL}`
      )
      .setFooter(`Powered by api.alexflipnote.dev`);
    message.channel.send(embed);
  }
};
