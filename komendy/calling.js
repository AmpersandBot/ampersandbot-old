const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?calling <tekst>
  /*let text = args.join(" ");
  if (!text) {
    let embed = new Discord.RichEmbed()
      .setImage("https://api.alexflipnote.dev/calling?text=no%20siema,%20masz%20może%20AmpersandBota?%20tak,%20potrzebny%20mi%20jest")
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?calling <tekst> żeby wygenerować mema ze swoim tekstem"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    let text_toSend =
      "https://api.alexflipnote.dev/calling?text=" + args.join(" ");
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
