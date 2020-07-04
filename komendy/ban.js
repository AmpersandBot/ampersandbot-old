const Discord = require("discord.js");
const db = require("quick.db");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("BAN_MEMBERS")) {
    let errorEmbed = new Discord.RichEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do banowania członków.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    const reason = args.join(" ").slice(21);
    const user = message.mentions.users.first();
    if (user) {
      const member = message.guild.member(user);
      if (member) {
        if (!args[0] == `<@${message.author.id}>`) {
          member
            .ban(reason)
            .then(() => {
            let modlogChannel = db.get(`${message.guild.id}.modlogChannel`)
            if (!modlogChannel) { 
              let banEmbed = new Discord.RichEmbed()
                .setTitle(":white_check_mark: Pomyślnie zbanowano członka!")
                .addField("Zbanowana osoba", member, true)
                .addField("Moderator", `<@${message.author.id}>`, true)
                .addField("Powód", reason, true)
                .setColor("#00cc00")
                .setFooter(`AmpersandBot powered by ${config.autor}`)
                .setTimestamp();
              message.channel.send(banEmbed);
            } else {
              let banEmbed = new Discord.RichEmbed()
                .setTitle(":white_check_mark: Osoba została zbanowana")
                .addField("Zbanowana osoba", member, true)
                .addField("Moderator", `<@${message.author.id}>`, true)
                .addField("Powód", reason, true)
                .setColor("#00cc00")
                .setFooter(`AmpersandBot powered by ${config.autor}`)
                .setTimestamp();
              client.channels.get(modlogChannel).send(embed);
              message.channel.send(`${member} został zbanowany pomyślnie. Pełne logi z wykonanej akcji administracyjnej znajdują się na kanale <#${modlogChannel}>.`)
            }
            })
            .catch(err => {
              let errorEmbed = new Discord.RichEmbed()
                .setTitle(":warning: Błąd")
                .setDescription(
                  "Nie byłem w stanie zbanować członka. Możliwe, że nie posiadam permisji do banowania członków, lub ustawiłeś niżej moją rolę w hierarchii."
                )
                .setColor("#ff0000")
                .setImage(
                  "https://cdn.discordapp.com/attachments/627873170577293342/661562269632823297/unknown.png"
                )
                .setFooter("AmpersandBot powered by SlaVistaPL#3791")
                .setTimestamp();
              message.channel.send(errorEmbed);
              console.error(err);
            });
        } else {
          let embed = new Discord.RichEmbed()
            .setTitle("Nie możesz zbanować samego siebie.")
            .setDescription(
              "Zbanowałeś samego siebie... czekaj, przecież tak nie wolno!"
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
          "**Użycie komendy:** a?ban <@zaczepka> [powód]\n**Przykład:** a?ban @osoba powód"
        )
        .setColor("#000fff");
      message.channel.send(errorEmbed);
    }
  }
};
