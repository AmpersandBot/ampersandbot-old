const Discord = require("discord.js");
const config = require("../config.json");

exports.run = async (client, message, args) => {
  let randomAnswer = Math.floor(Math.random() * 13 + 1);
  let question = args.join(" ");
  let answers = [
    "Tak szczerze, to nie wiem.",
    "Nie licz na to.",
    "Istnieje duże prawdopodobieństwo, że twoje przewidzenia się spełnią.",
    "Dlaczego się mnie o to pytasz?",
    "Może zapytaj się kogoś innego.",
    "Zdecydowanie tak.",
    "Zdecydowanie nie.",
    "Może tak, może nie.",
    "Odpowiedź to *Missing registries: minecraft:dataserializers*",
    "Tak.",
    "Nie.",
    "**Czy chcesz kupić tą odpowiedź za 0.99$?**",
    "Zastanów się i zadaj pytanie raz jeszcze.",
    "Lepiej Tobie tego teraz nie mówić.",
    "Zapytaj się Władimira Putina.",
    "Jeszcze jak!",
    "A można, jak najbardziej.",
    "Na to pytanie nie jestem w stanie udzielić odpowiedzi."
  ];

  // instrukcje if, dalsza konfiguracja
  if (question.length < 1) {
    let embed = new Discord.RichEmbed()
      .setTitle(":warning: Wystąpił błąd")
      .setDescription(`Nie zadałeś pytania kuli 8.`)
      .setColor("#ff0000");
    return message.channel.send(embed);
  } else {
    if (!question.endsWith("?")) {
      let embed = new Discord.RichEmbed()
      .setTitle(":warning: Wystąpił błąd")
      .setDescription("Pytania muszą kończyć się znakiem zapytania.")
      .setColor("#ff0000");
      return message.channel.send(embed);
    } else {
    // odpowiedź bota
    let finalAnswer = answers[Math.floor(Math.random() * answers.length)];
    let embed = new Discord.RichEmbed()
      .setTitle(":8ball: Odpowiedź kuli 8")
      .setDescription(finalAnswer)
      .setColor("RANDOM")
      .setFooter(`AmpersandBot powered by ${config.autor}`);
    return message.channel.send(embed);
  }
  }
};
