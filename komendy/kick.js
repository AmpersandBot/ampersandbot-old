const Discord = require("discord.js");
const db = require("quick.db");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("KICK_MEMBERS")) {
    let errorEmbed = new Discord.RichEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do wyrzucania członków.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    const reason = args.join(" ").slice(22);
    const user = message.mentions.users.first();
    if (user) {
      const member = message.guild.member(user);
      if (member) {
        if (!args[0] == `<@${message.author.id}>`) {
          member
            .kick(reason)
            .then(() => {
            let modlogChannel = db.get(`${message.guild.id}.modlogChannel`)
            if (!modlogChannel) { 
              let kickEmbed = new Discord.RichEmbed()
                .setTitle(":white_check_mark: Pomyślnie wyrzucono członka!")
                .addField("Wyrzucona osoba", member, true)
                .addField("Moderator", `<@${message.author.id}>`, true)
                .addField("Powód", reason)
                .setColor("#00cc00")
                .setFooter(`AmpersandBot powered by ${config.autor}`)
                .setTimestamp();
              message.channel.send(kickEmbed);
            } else {
              let kickEmbed = new Discord.RichEmbed()
                .setTitle(":white_check_mark: Osoba została wyrzucona")
                .addField("Wyrzucona osoba", member, true)
                .addField("Moderator", `<@${message.author.id}>`, true)
                .addField("Powód", reason)
                .setColor("#00cc00")
                .setFooter(`AmpersandBot powered by ${config.autor}`)
                .setTimestamp();
              client.channels.get(modlogChannel).send(kickEmbed);
            }
            })
            .catch(err => {
              let errorEmbed = new Discord.RichEmbed()
                .setTitle(":warning: Błąd")
                .setDescription(
                  "Nie byłem w stanie wyrzucić członka z serwera. Możliwe, że nie posiadam permisji do wyrzucania członków, lub ustawiłeś niżej moją rolę w hierarchii."
                )
                .setColor("#ff0000")
                .setImage(
                  "https://cdn.discordapp.com/attachments/627873170577293342/661552368101359677/unknown.png"
                )
                .setFooter(`AmpersandBot powered by ${config.autor}`)
                .setTimestamp();
              message.channel.send(errorEmbed);
              console.error(err);
            });
        } else {
          let embed = new Discord.RichEmbed()
            .setTitle("Nie możesz wyrzucić samego siebie!")
            .setDescription(
              "Wyrzuciłeś samego siebie z serwera... czekaj, tak nie można!"
            )
            .setColor("#ff0000");
          message.channel.send(embed);
        }
      } else {
        let errorEmbed = new Discord.RichEmbed()
          .setTitle(":warning: Błąd")
          .setDescription("Tej osoby nie ma na serwerze.")
          .setColor("#ff0000");
        message.channel.send(errorEmbed);
      }
    } else {
      let errorEmbed = new Discord.RichEmbed()
        .setTitle(":information_source: Prawidłowe użycie komendy")
        .setDescription(
          "**Użycie komendy:** a?kick <@zaczepka> [powód]\n**Przykład:** a?kick @osoba powód"
        )
        .setColor("#000fff");
      message.channel.send(errorEmbed);
    }
  }
};
