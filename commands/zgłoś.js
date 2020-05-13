exports.run = async (client, message, args, level) => {
  const Discord = require("discord.js");
  const db = require("quick.db");
  try {
    let osoba =
      message.mentions.members.first() || message.guild.members.get(args[0]);

    let kanal = db.fetch(`${message.guild.id}.reportch`);
    let powod = args.slice(1).join(" ") || "Brak powodu";

    if (!osoba) {
      return message.reply("zapomniałeś o osobie.");
    }

    const embed = client.embed()
      .setColor("#ff0000")
      .setTimestamp()
      .setFooter(message.guild.name, message.guild.iconURL)
      .setAuthor("Zgłoszenie", osoba.user.displayAvatarURL)
      .setDescription(
        `**- Zgłaszany:** ${osoba} (${osoba.user.id})\n**- Zgłasza:** ${message.member}\n**- Zgłasza na:** ${message.channel}\n**- Powód:** ${powod}`
      );
    message.react("✅");
    return client.channels.get(kanal).send(embed);
  } catch (err) {
    if (db.fetch(`${message.guild.id}.reportch`) === "wyłączone")
      return message.channel.send(
        "System zgłoszeń na tym serwerze jest wyłączony."
      );
  }
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["report"],
  permLevel: "Użytkownik"
};

exports.help = {
  name: "zgłoś",
  category: "Narzędzia",
  description: "Zgłoś podejrzaną osobę.",
  usage: "zgłoś <@osoba/id> <powód>"
};
