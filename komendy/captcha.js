const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?captcha <tekst>
  let text = args.join(" ");
  if (!text) {
    const url = client.afnote.image.captcha({ text: 'Nie jestem robotem' });
    let embed = new Discord.MessageEmbed()
      .setImage(
        url
      )
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?captcha <tekst> żeby wygenerować captchę ze swoim tekstem"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    const url = client.afnote.image.captcha({ text: args.join(' ') });
    let embed = new Discord.MessageEmbed()
      .setImage(url)
      .setFooter("Powered by api.alexflipnote.dev")
      .setTimestamp();
    message.channel.send(embed);
  }
};
