exports.run = async (client, message, args, level) => {
  const Discord = require("discord.js");
  const db = require("quick.db");
  let ustaw = client.embed()
    .setColor("#ff0000")
    .setTitle("Ustawienia:")
    .addField(
      `Ustawienia:`,
      "```prefix <wartość>, logi <#kanał/disable>, zgłoszenia <#kanał/wyłącz>```",
      false
    )
    .setFooter("Przykład: a?ustaw logi #logi");

  let kanal = message.mentions.channels.first();

  if (!args) {
    return message.channel.send(ustaw);
  }
  if (args[0] === "prefix") {
    if (!args[1]) {
      return message.channel.send(ustaw);
    }
    db.set(`${message.guild.id}.prefix`, `${args[1]}`);
    let pustaw = client.embed()
      .setColor("00ff00")
      .setTitle("Ustawienia:")
      .addField(`Prefix:`, `Nowy prefix to: \`${args[1]}\``, false);
    return message.channel.send(pustaw);
  }
  if (args[0] === "logi") {
    if (!args[1]) {
      return message.channel.send(ustaw);
    }
    if (args[1] === "disable") {
      db.set(`${message.guild.id}.logi`, "wyłączone");
      let lwy = client.embed()
        .setTitle("Ustawienia:")
        .setColor("#00ff00")
        .addField("Logi:", "Pomyślnie wyłączono logi.", false);
      return message.channel.send(lwy);
    }
    if (!kanal) {
      return message.channel.send(ustaw);
    }
    db.set(`${message.guild.id}.logi`, `${kanal.id}`);
    let lka = new client.embed()
      .setColor("00ff00")
      .setTitle("Ustawienia:")
      .addField(
        "Kanał logów:",
        `Bot będzie zapisywał informacje o usuniętych i edytowanych wiadomościach na kanale ${kanal}[\`${kanal.id}\`]`,
        false
      );
    return message.channel.send(lka);
  }
  if (args[0] === "zgłoszenia") {
    if (args[1] === "wyłącz") {
      db.set(`${message.guild.id}.reportch`, "wyłączone");
      let zwy = new client.embed()
        .setTitle("Ustawienia:")
        .setColor("#00ff00")
        .addField("Zgłoszenia:", "Pomyślnie wyłączono.", false);
      return message.channel.send(zwy);
    }
    if (!kanal) {
      return message.channel.send(ustaw);
    }
    db.set(`${message.guild.id}.reportch`, kanal.id);
    let zka = client.embed()
      .setColor("00ff00")
      .setTitle("Ustawienia:")
      .addField(
        "Kanał zgłoszeń:",
        `Ustawiono zmienną na: ${kanal}[\`${kanal.id}\`]`,
        false
      );
    return message.channel.send(zka);
  }
  message.channel.send(ustaw);
};

exports.conf = {
  enabled: true,
  guildOnly: true,
  aliases: ["ustawienia", "conf", "config"],
  permLevel: "Administrator"
};

exports.help = {
  name: "ustaw",
  category: "Konfiguracyjne",
  description: "Skonfiguruj bota.",
  usage: "ustaw <zmienna> <wartość>"
};
