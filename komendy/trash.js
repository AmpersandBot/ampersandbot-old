const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  /*let imgURL = args.join(" ");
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
  }*/
  const emb = new Discord.MessageEmbed()
  .setTitle('Komenda chwilowo wyłączona || 🛑')
  .setDescription('Komendy z kategorii \`Zdjęcia\` zostały chwilowo wyłączone przez deweloperów.\nPowód: Interfejs API uległ zmianie i potrzebuje klucza. Próbujemy go uzyskać jak najszybciej.')
  .setColor('RED')
  return message.reply(emb);
};
