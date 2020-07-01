const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?captcha <tekst>
  let text = args.join(" ");
  if (!text) {
    let embed = new Discord.RichEmbed()
      .setImage(
        "https://api.alexflipnote.dev/captcha?text=Nie%20jestem%20robotem"
      )
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?captcha <tekst> żeby wygenerować captchę ze swoim tekstem"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    let text_toSend =
      "https://api.alexflipnote.dev/captcha?text=" + args.join(" ");
    let embed = new Discord.RichEmbed()
      .setImage(text_toSend.replace(/ /g, "%20"))
      .setFooter("Powered by api.alexflipnote.dev")
      .setTimestamp();
    message.channel.send(embed);
  }
};
