const Discord = require("discord.js");
const fetch = require('node-fetch');

exports.run = async (client, message, args) => {
  let imgURL = args.join(" ");
  if (!imgURL) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":trash: Wygląda na to, że kosz jest pusty")
      .setDescription("Nie podałeś adresu URL obrazka.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    const x = await fetch(`https://api.alexflipnote.dev/trash?face=${message.author.avatarURL({format: 'png'})}&trash=${imgURL}`, {
        headers: {
          'Authorization': process.env.alex_flipnote_token 
        }
    });
    const buff = await x.buffer();
    const att = new Discord.MessageAttachment(buff, 'trash.png');
    message.channel.send(att);
  }
};
