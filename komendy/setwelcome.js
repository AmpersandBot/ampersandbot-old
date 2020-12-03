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
      .setTitle("Konfiguracja powitań")
      .addField("Przykładowe użycia komendy", "- `a?setwelcome enable/disable` \n- `a?setwelcome channel <ID kanału>` \n- `a?setwelcome message <twoja wiadomość>`")
      .addField("Dostępne flagi dla `a?setwelcome message <twoja wiadomość>`", "{{tag}} - sprawdza tag użytkownika \n{{id}} - sprawdza ID użytkownika \n{{mention}} - oznacza użytkownika \n{{nick}} - sprawdza nazwę użytkownika\n{{created}} - sprawdź godzinę i datę założenia konta\n{{membercount}} - uzyskuje informacje o liczbie członków na serwerze")
      .setColor("#FF0000");
    return message.channel.send(error);
  }
  if (args[0] === "enable") {
    db.set(`${message.guild.id}.weonoff`, "on");
    let weon = new Discord.MessageEmbed()
      .setTitle("Konfiguracja powitań")
      .setDescription(`Pomyślnie włączono wiadomości o wejściu nowego członka na serwer`)
      .setColor("#00FF00");
    return message.channel.send(weon);
  }
  if (args[0] === "disable") {
    db.set(message.guild.id + ".weonoff", "off");
    let weoff = new Discord.MessageEmbed()
      .setTitle("Konfiguracja powitań")
      .setDescription("Pomyślnie wyłączono wiadomości o wejściu nowego członka na serwer")
      .setColor("#00FF00");
    return message.channel.send(weoff);
  }
  if (args[0] === "channel") {
    db.set(message.guild.id + ".wech", args[1]);
    let wech = new Discord.MessageEmbed()
      .setTitle("Konfiguracja powitań")
      .setDescription(
        "Pomyślnie ustawiono kanał wiadomości o wejściu nowego członka na <#" + args[1] + ">"
      )
      .setColor("#00FF00");
    return message.channel.send(wech);
  }
  if (args[0] === "message") {
    let msg = args.slice(1).join(" ");
    db.set(message.guild.id + ".wemsg", msg);
    let wemsg = new Discord.MessageEmbed()
      .setTitle("Konfiguracja powitań")
      .setDescription(
        "Od teraz bot będzie wysyłać następującą wiadomość, gdy członek dołączy na serwer: `" + msg + "`"
      )
      .setFooter("Wszystkie tagi zamieszczone w pomocy komendy zostaną zastąpione odpowiednimi wartościami.")
      .setColor("#00FF00");
    return message.channel.send(wemsg);
  }
  */
};
