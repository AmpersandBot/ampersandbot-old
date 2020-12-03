const Discord = require("discord.js");
const morsify = require("morsify");

exports.run = async (client, message, args) => {
  if (args[0] == "zakoduj") {
    let textToEncode = args.slice(1).join(" ");
    if (textToEncode) {
      try {
        let encodedText = morsify.encode(textToEncode, {priority: 4});
        let embed = new Discord.MessageEmbed()
          .setTitle("Zakodowany tekst w języku Morse'a")
          .setDescription("```" + encodedText + "```")
          .setColor("GREEN")
          .setFooter("Wywołane przez " + message.author.username, message.author.avatarURL);
        return message.channel.send(embed);
      } catch (err) {
        let embed = new Discord.MessageEmbed()
          .setTitle("Wiadomość do zakodowania jest za długa.")
          .setDescription(
            "Nie może być dłuższa niż 1024 znaki (na tyle maksymalnie pozwalają limity Discorda)."
          )
          .setColor("RED");
        message.channel.send(embed);
      }
    } else {
      let embed = new Discord.MessageEmbed()
        .setTitle("Nie podałeś tekstu do zakodowania")
        .setDescription("Ciekawe, jak mam zakodować... nic.")
        .setColor("RED");
      return message.channel.send(embed);
    }
  }
  if (args[0] == "odkoduj") {
    let textToDecode = args.slice(1).join(" ");
    let decodedText = morsify.decode(textToDecode);
    if (textToDecode) {
      try {
        let embed = new Discord.MessageEmbed()
          .setTitle("Odkodowany tekst w języku Morse'a")
          .setDescription("```" + decodedText + "```")
          .setColor("GREEN")
          .setFooter("Wywołane przez " + message.author.username, message.author.avatarURL);
        return message.channel.send(embed);
      } catch (err) {
        let embed = new Discord.MessageEmbed()
          .setTitle("Wiadomość do odkodowania jest za długa.")
          .setDescription(
            "Nie może być dłuższa niż 1024 znaki (na tyle maksymalnie pozwalają limity Discorda)."
          )
          .setColor("RED");
        message.channel.send(embed);
      }
    } else {
      let embed = new Discord.MessageEmbed()
        .setTitle("Nie podałeś tekstu do odkodowania.")
        .setDescription("Ciekawe, jak mam odkodować... nic.")
        .setColor("RED");
      return message.channel.send(embed);
    }
  }
  if (args[0] != "zakoduj" || "odkoduj" || args[0].length > 1024) {
    let embed = new Discord.MessageEmbed()
      .setTitle(":warning: Argument jest nieprawidłowy")
      .setDescription(
        "**Przykładowe użycie komendy:** `a?morse <zakoduj/odkoduj> <tekst>`"
      )
      .setColor("RED");
    return message.channel.send(embed);
  }
};
