const Discord = require("discord.js");
const cowsay = require("cowsay");

exports.run = async (client, message, args) => {
  let cowsaymsg = args.join(" ");
  if (!cowsaymsg) {
    let infoEmbed = new Discord.MessageEmbed()
      .setTitle(":information_source: Prawidłowe użycie komendy")
      .setDescription(
        "**Użycie komendy:** a?cowsay <tekst>\n**Przykład:** a?cowsay Jestem krową!"
      )
      .setColor("#0000ff");
    message.channel.send(infoEmbed);
  } else {
    message.channel.send(
      "```" + `${cowsay.say({ text: cowsaymsg, e: "oO", T: "U" })}` + "```"
    );
  }
};
