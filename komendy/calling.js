const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?calling <tekst>
  let text = args.join(" ");
  if (!text) {
    let embed = new Discord.MessaegEmbed()
      .setImage(await client.afnote.image.calling('no siema, masz może AmpersandBota? tak, potrzebny mi jest'))
      .setFooter(
        "Powered by api.alexflipnote.dev | Protip: wpisz a?calling <tekst> żeby wygenerować mema ze swoim tekstem"
      )
      .setTimestamp();
    message.channel.send(embed);
  } else {
    let text_toSend =
      "https://api.alexflipnote.dev/calling?text=" + args.join(" ");
    let embed = new Discord.MessageEmbed()
      .setImage(await client.afnote.image.calling(args.join(" ")))
      .setFooter("Powered by api.alexflipnote.dev")
      .setTimestamp();
    message.channel.send(embed);
  }
};
