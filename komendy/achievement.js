const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?calling <tekst>
  /*let text = args.join(" ");
  if (!text) {
    let embed = new Discord.RichEmbed()
      .setImage(
        "https://api.alexflipnote.dev/achievement?text=Uzywanie%20AmpersandBota"
      )
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?achievement <tekst> żeby wygenerować osiągnięcie w Minecrafcie"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    let text_toSend =
      "https://api.alexflipnote.dev/achievement?text=" + args.join(" ");
    let embed = new Discord.RichEmbed()
      .setImage(text_toSend.replace(/ /g, "%20"))
      .setFooter("Powered by api.alexflipnote.dev and " + config.autor)
      .setTimestamp();
    message.channel.send(embed);
  }*/
  const emb = new Discord.MessageEmbed()
  .setTitle('Komenda chwilowo wyłączona || 🛑')
  .setDescription('Komendy z kategorii \`Zdjęcia\` zostały chwilowo wyłączone przez deweloperów.\nPowód: Interfejs API uległ zmianie i potrzebuje klucza. Próbujemy go uzyskać jak najszybciej.')
  .setColor('RED')
  return message.reply(emb);
};
