const Discord = require("discord.js");
const fetch = require('node-fetch');

exports.run = async (client, message, args) => {
  /*if (!args[0]) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":trash: Wygląda na to, że kosz jest pusty")
      .setDescription("Nie podałeś adresu URL obrazka.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    const x = await fetch(`https://api.alexflipnote.dev/trash?face=${message.author.avatarURL({format: 'png'})}&trash=${args[0]}`, { 
      headers: { 
        'Authorization': process.env.alex_flipnote_token 
      }
    });
    const buf = await x.buffer();
    message.channel.send(new Discord.MessageAttachment(buf, 'trash.png'));
  }*/
  const emb = new Discord.MessageEmbed()
  .setTitle("❌ Błąd!")
  .setDescription("Komenda `trash` została czasowo wyłączona. \nPowód: Problemy z API. Wymagane przepisanie komendy na nowszą wersję bota.")
  .setColor("RED")
  message.channel.send(emb);
};
