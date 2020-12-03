const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?facts <tekst>
  /*let text = args.join(" ");
  if (!text) {
    let embed = new Discord.RichEmbed()
      .setImage("https://api.alexflipnote.dev/facts?text=Fakty")
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?facts <tekst> żeby wygenerować wirtualną książkę z faktami"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    let text_toSend =
      "https://api.alexflipnote.dev/facts?text=" + args.join(" ");
    let embed = new Discord.RichEmbed()
      .setImage(text_toSend.replace(/ /g, "%20"))
      .setFooter("Powered by api.alexflipnote.dev")
      .setTimestamp();
    message.channel.send(embed);
  }*/
  const emb = new Discord.MessageEmbed()
  .setTitle('Komenda chwilowo wyłączona || 🛑')
  .setDescription('Komendy z kategorii \`Zdjęcia\` zostały chwilowo wyłączone przez deweloperów.\nPowód: Interfejs API uległ zmianie i potrzebuje klucza. Próbujemy go uzyskać jak najszybciej.')
  .setColor('RED')
  return message.reply(emb);
};
