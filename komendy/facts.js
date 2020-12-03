const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?facts <tekst>
  let text = args.join(" ");
  if (!text) {
    const url = client.afnote.image.facts({ text: 'AmpersandBot jest najlepszym botem' });
    let embed = new Discord.MessageEmbed()
      .setImage(url)
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?facts <tekst> żeby wygenerować wirtualną książkę z faktami"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    const url = client.afnote.image.facts({ text: args.join(' ') });
    let embed = new Discord.MessageEmbed()
      .setImage(url)
      .setFooter("Powered by api.alexflipnote.dev")
      .setTimestamp();
    message.channel.send(embed);
  }
};
