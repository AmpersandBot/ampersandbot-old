const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let wUser = message.guild.member(message.mentions.users.first());
  let reason = args.join(" ").slice(22);
  if (!message.member.hasPermission("KICK_MEMBERS")) {
    let errorEmbed = new Discord.RichEmbed()
      .setTitle(":warning: Błąd")
      .setDescription(
        "Nie posiadasz wystarczających permisji do wywołania tej komendy."
      )
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    if (!wUser == `<@${message.author.id}>`) {
      if (reason === ``) {
        let warnEmbed = new Discord.RichEmbed()
          .setTitle(":white_check_mark: Pomyslnie ostrzeżono użytkownika")
          .addField(":question: Ostrżeżony użytkownik", wUser, true)
          .addField(":cop: Moderator", `<@${message.author.id}>`, true)
          .addField(
            ":notepad_spiral: Powód wstawienia ostrzeżenia",
            "Brak powodu",
            true
          )
          .setColor("#aaaa00");
        message.channel.send(warnEmbed);
      } else {
        let warnEmbed = new Discord.RichEmbed()
          .setTitle(":white_check_mark: Pomyslnie ostrzeżono użytkownika")
          .addField(":question: Ostrżeżony użytkownik", wUser, true)
          .addField(":cop: Moderator", `<@${message.author.id}>`, true)
          .addField(
            ":notepad_spiral: Powód wstawienia ostrzeżenia",
            reason,
            true
          )
          .setColor("#aaaa00");
        message.channel.send(warnEmbed);
      }
    } else {
      let embed = new Discord.RichEmbed()
      .setTitle("Komenda nie została poprawnie wykonana!")
      .setDescription("Zaraz chwila... czy ty chciałeś dodać sobie ostrzeżenie? Ja na to nie pozwolę!")
      .setColor("#ff0000");
      message.channel.send(embed);
    }
  }
};
