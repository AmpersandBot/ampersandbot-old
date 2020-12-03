const Discord = require("discord.js");
const db = require("quick.db");
const channelantiadSet = new Set();

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("MANAGE_GUILD")) {
    let embed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Brak dostępu!")
      .setDescription("Wymagane permisje do wywołania komendy: Zarządzanie serwerem")
      .setColor("#ff0000");
    return message.channel.send(embed);
  } else {
    if (!args[0]) {
      let embed = new Discord.MessageEmbed()
        .setTitle("Nie podałeś żadnego argumentu.")
        .setDescription("Dostępne argumenty: \n- `a?antyreklama <enable/disable>` - włącza/wyłącza antyreklamę\n- `a?antyreklama addExceptionChannel <ID kanału>` - dodaje kanał na listę wyjątków (czyli na tych, na których można się reklamować) \n- `a?antyreklama exceptionChannels` - pokazuje ID kanałów, na których filtrowanie zaproszeń jest wyłączone")
        .setColor("RED");
      message.channel.send(embed);
    }
    if (args[0] == "enable") {
      db.set(`${message.guild.id}.antyreklama.isEnabled`, "enabled");
      let embed = new Discord.MessageEmbed()
        .setTitle("Włączono antyreklamę.")
        .setDescription("Od teraz AmpersandBot będzie blokować reklamy zawierające link zaproszeniowy na serwer Discord.")
        .setColor("GREEN");
      message.channel.send(embed);
    }
    if (args[0] == "disable") {
      db.set(`${message.guild.id}.antyreklama.isEnabled`, "disabled");
      let embed = new Discord.MessageEmbed()
        .setTitle("Wyłączono antyreklamę.")
        .setDescription("AmpersandBot nie będzie blokować reklam zawierających link zaproszeniowy na serwer Discord.")
        .setColor("GREEN");
      message.channel.send(embed);
    }
    if (args[0] == "addExceptionChannel") {
      if (!args[1]) {
        let embed = new Discord.MessageEmbed()
          .setTitle("Nie podałeś wymaganego argumentu.")
          .setDescription("Wymagany argument do dodania kanału na listę wyjątków: `ID kanału`")
          .setColor("RED");
        message.channel.send(embed);
      } else {
        channelantiadSet.add(args[1]);
        db.set(`${message.guild.id}.exceptionChannels`, channelantiadSet);
        let embed = new Discord.MessageEmbed()
          .setTitle("Dodano kanał na listę wyjątków.")
          .setDescription(`Dodany kanał na listę wyjątków to <#${args[1]}> (na liście będzie się wyświetlać ID kanału).`)
          .setColor("GREEN");
        message.channel.send(embed);
      }
    }
    if (args[0] == "exceptionChannels") {
      let channels = db.get(`${message.guild.id}.exceptionChannels`);
      let nexceptembed = new Discord.MessageEmbed()
        .setTitle("Lista kanałów, na których można się reklamować")
        .setDescription("Na liście nie ma żadnych kanałów.")
        .setFooter("Lista wyświetla ID dodanych kanałów.")
        .setTimestamp()
        .setColor("GREEN");
      if (channels == undefined) return message.channel.send(nexceptembed);
      let embed = new Discord.MessageEmbed()
        .setTitle("Lista kanałów, na których można się reklamować")
        .setDescription(channels)
        .setFooter("Lista wyświetla ID dodanych kanałów.")
        .setTimestamp()
        .setColor("GREEN");
      message.channel.send(embed);
    }
    if (args[0] == "deleteExceptionChannel") {
      if (!args[1]) {
        let embed = new Discord.MessageEmbed()
          .setTitle("Nie podałeś wymaganego argumentu.")
          .setDescription("Wymagany argument do usunięcia kanału z listy wyjątków: `ID kanału`")
          .setColor("RED");
        message.channel.send(embed);
      } else {
        channelantiadSet.delete(args[1]);
        db.set(`${message.guild.id}.exceptionChannels`, channelantiadSet);
        let embed = new Discord.MessageEmbed()
          .setTitle("Usunięto kanał z listy wyjątków.")
          .setDescription(`Usunięty kanał z listy wyjątków to <#${args[1]}>. Od teraz bot będzie blokować tutaj reklamy.`)
          .setColor("GREEN");
        message.channel.send(embed);
      }
    }
  }
};
