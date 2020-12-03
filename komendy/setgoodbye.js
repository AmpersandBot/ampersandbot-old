const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  let embed = new Discord.MessageEmbed()
  .setTitle(":warning: Komenda wyłączona tymczasowo.")
  .setDescription("Przepraszamy za usterki spowodowane powitaniami i pożegnaniami. Do czasu naprawienia błędu komendy pozwalające na ustawienie powitań i pożegnań pozostaną wyłączone.")
  .setColor("RED");
  message.channel.send(embed);
  /*
  if (!message.member.hasPermission("MANAGE_GUILD")) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do zarządzania serwerem.")
      .setColor("#ff0000");
    return message.channel.send(errorEmbed);
  }
  if (!args[0]) {
       let error = new Discord.MessageEmbed()
      .setTitle("Konfiguracja pożegnań")
      .addField("Przykładowe użycia komendy", "- `a?setgoodbye enable/disable` \n- `a?setgoodbye channel <ID kanału>` \n- `a?setgoodbye message <twoja wiadomość>`")
      .addField("Dostępne flagi dla `a?setgoodbye message <twoja wiadomość>`", "{{tag}} - sprawdza tag użytkownika \n{{id}} - sprawdza ID użytkownika \n{{mention}} - oznacza użytkownika \n{{nick}} - sprawdza nazwę użytkownika\n{{created}} - sprawdź godzinę i datę założenia konta\n{{membercount}} - uzyskuje informacje o liczbie członków na serwerze")
      .setColor("#FF0000");
    return message.channel.send(error);
  }
  if (args[0] === "enable") {
    db.set(`${message.guild.id}.wyonoff`, "on");
    let wyon = new Discord.MessageEmbed()
      .setTitle("Konfiguracja pożegnań")
      .setDescription(`Pomyślnie włączono wiadomości o wyjściu członka z serwera`)
      .setColor("#00FF00");
    return message.channel.send(wyon);
  }
  if (args[0] === "disable") {
    db.set(message.guild.id + ".wyonoff", "off");
    let wyoff = new Discord.MessageEmbed()
      .setTitle("Konfiguracja pożegnań")
      .setDescription("Pomyślnie wyłączono wiadomości o wyjściu członka z serwera")
      .setColor("#00FF00");
    return message.channel.send(wyoff);
  }
  if (args[0] === "channel") {
    db.set(message.guild.id + ".wych", args[1]);
    let wych = new Discord.MessageEmbed()
      .setTitle("Konfiguracja pożegnań")
      .setDescription(
        "Pomyślnie ustawiono kanał wiadomości o wyjściu członka z serwera na kanał <#" + args[1] + ">"
      )
      .setColor("#00FF00");
    return message.channel.send(wych);
  }
  if (args[0] === "message") {
    let msg = args.slice(1).join(" ");
    db.set(message.guild.id + ".wymsg", msg);
    let wymsg = new Discord.MessageEmbed()
      .setTitle("Konfiguracja pożegnań")
      .setDescription(
        "Od teraz bot będzie żegnał odchodzących członków następującą wiadomością: `" + msg + "`"
      )
      .setFooter("Wszystkie tagi zamieszczone w pomocy komendy zostaną zastąpione odpowiednimi wartościami.")
      .setColor("#00FF00");
    return message.channel.send(wymsg);
  }
  */
};
