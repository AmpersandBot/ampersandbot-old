const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("MANAGE_GUILD")) {
    let embed = new Discord.MessageEmbed()
        .setTitle(":no_entry: Brak permisji!")
        .setDescription(
          "Nie posiadasz wystarczających permisji do wywołania komendy. Potrzebujesz uprawnienia **Zarządzanie serwerem**."
        )
        .setColor("RED");
      return message.channel.send(embed);
  } else {
    if (!args) {
      let embed = new Discord.MessageEmbed()
        .setTitle("Nie podałeś żadnego argumentu.")
        .setDescription(
          "Dostępne argumenty:\n- `a?modlog setChannel <ID kanału>` - ustaw kanał, gdzie AmpersandBot będzie informować o akcjach administracyjnych\n- `a?modlog reset` - wyłącz logowanie akcji administracyjnych"
        )
        .setColor("RED");
      return message.channel.send(embed);
    }
    if (args[0] == "setChannel") {
      let modlogChannel = args[1];
      db.set(`${message.guild.id}.modlogChannel`, modlogChannel);
      let embed = new Discord.MessageEmbed()
        .setTitle("Ustawiono kanał do logowania akcji administracyjnych")
        .setDescription(
          `Od teraz AmpersandBot będzie logować akcje administracyjne na kanale <#${modlogChannel}>.`
        )
        .setColor("GREEN");
      return message.channel.send(embed);
    }
    if (args[0] == "reset") {
      db.delete(`${message.guild.id}.modlogChannel`);
      let embed = new Discord.MessageEmbed()
        .setTitle("Ustawienia zostały zresetowane")
        .setDescription(
          `AmpersandBot już nie będzie logować akcji administracyjnych na wyznaczonym kanale.`
        )
        .setColor("GREEN");
      return message.channel.send(embed);
    }
    if (!args[0] == "setChannel" || "reset") {
      let embed = new Discord.MessageEmbed()
        .setTitle("Argument jest nieprawidłowy.")
        .setDescription(
          "Dostępne argumenty:\n- `a?modlog setChannel <ID kanału>` - ustaw kanał, gdzie AmpersandBot będzie informować o akcjach administracyjnych\n- `a?modlog reset` - wyłącz logowanie akcji administracyjnych"
        )
        .setColor("RED");
      return message.channel.send(embed);
    }
  }
};
