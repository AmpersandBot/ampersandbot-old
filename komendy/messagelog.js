const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("MANAGE_GUILD")) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do zarządzania serwerem.")
      .setColor("#ff0000");
    return message.channel.send(errorEmbed);
  }
  if (!args) {
    let error = new Discord.MessageEmbed()
      .setTitle("Konfiguracja logów wiadomości")
      .setDescription(
        "Proszę podać następujące informacje: `ID kanału z logami`\nJeżeli zamierzasz wyłączyć funkcję logów wiadomości, wpisz `a?messagelog reset`"
      )
      .setColor("#FF0000");
    return message.channel.send(error);
  }
  if (args[0] === "reset") {
    db.set(`${message.guild.id}.logi`, "wyłączono");
    let emb = new Discord.MessageEmbed()
      .setTitle("Pomyślnie wyłączono logi wiadomości")
      .setDescription("Od teraz AmpersandBot nie będzie wysyłał logów o usuniętych bądź edytowanych wiadomościach.")
      .setColor("#00ff00");
    return message.channel.send(emb);
  }
  db.set(`${message.guild.id}.logi`, args[0]);
  let emb = new Discord.MessageEmbed()
    .setTitle("Konfiguracja logów wiadomości")
    .setDescription(`Pomyślnie ustawiono logi wiadomości na kanale o ID \`${args[0]}\``)
    .setColor("#00FF00");
  message.channel.send(emb);
};
