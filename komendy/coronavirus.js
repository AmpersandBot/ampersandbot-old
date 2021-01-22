const request = require("request");
const Discord = require("discord.js");
exports.run = (client, message, args) => {
  try {
    if (!args[0]) {
      request(`https://disease.sh/v3/covid-19/all`, (error, response, body) => {
        let json = JSON.parse(body);
        let confirmed = json.cases;
        let deaths = json.deaths;
        let recovered = json.recovered;
        let tests = json.tests;
        let testsAverage = tests / confirmed;
        let todayConfirmed = json.todayCases;
        let todayDeaths = json.todayDeaths;

        /*let unix_timestamp = json.updated;
        var date = new Date(unix_timestamp * 1000);
        var hours = date.getHours() + 5;
        var minutes = "0" + date.getMinutes();
        var seconds = "0" + date.getSeconds();
        var ods = hours + ":" + minutes.substr(-2) + ":" + seconds.substr(-2);*/

        const tekstemb = new Discord.MessageEmbed()
          .setColor("RANDOM")
          .setTitle("Globalne statystyki COVID-19:")
          .addField("Przeprowadzonych testów:", tests + ` (średnio ${testsAverage.toFixed(1)} na jeden przypadek)`, true)
          .addField("Potwierdzone przypadki:", confirmed + " (" + `${confirmed - recovered - deaths} aktywnych przypadków)`, true)
          .addField("Potwierdzone przypadki w dniu dzisiejszym:", todayConfirmed, true)
          .addField("Potwierdzone zgony:", deaths, true)
          .addField("Potwierdzone zgony w dniu dzisiejszym:", todayDeaths, true)
          .addField("Wyleczonych:", recovered, true)
          .setFooter("Oficjalne dane o koronawirusie")
          .setTimestamp();
        message.channel.send(tekstemb);
        return;
      });
    }
    if (args[0]) {
      request(`https://disease.sh/v3/covid-19/countries/${args[0]}`, (error, response, body) => {
        let json = JSON.parse(body);
        let confirmed = json.cases;
        let deaths = json.deaths;
        let recovered = json.recovered;
        let tests = json.tests;
        let testsAverage = tests / confirmed;
        let todayConfirmed = json.todayCases;
        let todayDeaths = json.todayDeaths;

        let embedError = new Discord.MessageEmbed()
        .setTitle("Wystąpił błąd!")
        .setDescription(`\`${args[0]}\` nie jest prawidłową nazwą kraju, albo nie została zapisana w języku angielskim, albo po stronie API wystąpił nieoczekiwany błąd.`)
        .setColor("RED");
        
        if (tests == undefined) return message.channel.send(embedError);
        let tekemb = new Discord.MessageEmbed()
          .setColor("RANDOM")
          .setTitle("Statystyki COVID-19 dla " + args[0] + ":")
          .addField("Przeprowadzonych testów:", tests + ` (średnio ${testsAverage.toFixed(1)} na jeden przypadek)`, true)
          .addField("Potwierdzone przypadki:", confirmed + " (" + `${confirmed - recovered - deaths} aktywnych przypadków)`, true)
          .addField("Potwierdzone przypadki w dniu dzisiejszym:", todayConfirmed, true)
          .addField("Potwierdzone zgony:", deaths, true)
          .addField("Potwierdzone zgony w dniu dzisiejszym:", todayDeaths, true)
          .addField("Wyleczonych:", recovered, true)
          .setFooter("Oficjalne dane o koronawirusie", json.flag)
          .setTimestamp();
        message.channel.send(tekemb);
      });
    }
  } catch (err) {
    const txtemb = new Discord.MessageEmbed()
      .setColor("RANDOM")
      .setTitle("Wystąpił nieoczekiwany błąd.")
      .setDescription("```" + err + "```")
    return message.channel.send(txtemb);
  }
};
