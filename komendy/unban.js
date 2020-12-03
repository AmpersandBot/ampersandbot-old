const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("BAN_MEMBERS")) {
    let embed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Nie posiadasz wymaganych permisji!")
      .setDescription(
        "Wymagane permisje do uruchomienia komendy: `Banowanie członków`"
      )
      .setColor("RED");
    return message.channel.send(embed);
  } else {
    let unbanID = args.slice(0).join(" ");
    let reason = args.slice(1).join(" ");
    let embed = new Discord.MessageEmbed()
    .setTitle("Nie mogłem wykonać akcji odbanowania.")
    .setDescription("Podaj ID osoby, którą zamierzasz odbanować.")
    .setColor("RED");
    if (!unbanID) return message.channel.sendwe(embed);
    message.guild.unban(unbanID).then(message => {
      if (!reason) {
        let embed = new Discord.MessageEmbed()
          .setTitle(":white_check_mark: Pomyślnie odbanowano użytkownika!")
          .addField(":bust_in_silhouette: Odbanowana osoba", `<@${unbanID}>`)
          .addField(":cop: Moderator", `<@${message.author.id}>`)
          .addField(":pager: Powód", "Brak powodu");
         return message.channel.send(embed);
      } else {
        let embed = new Discord.MessageEmbed()
          .setTitle(":white_check_mark: Pomyślnie odbanowano użytkownika!")
          .addField(":bust_in_silhouette: Odbanowana osoba", `<@${unbanID}>`)
          .addField(":cop: Moderator", `<@${message.author.id}>`)
          .addField(":pager: Powód", reason);
        return message.channel.send(embed);
      }
    });
  }
};
