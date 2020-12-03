const request = require("request");
const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  if (args[0]) {
    let link = `https://danepubliczne.imgw.pl/api/data/synop/station/${args[0].toLowerCase()}`
    request(link.replace(/ł /g, "\u0142"),
      function(error, response, body) {
        let json = JSON.parse(body);
        let stacja = json.stacja;
        let datapomiaru = json.data_pomiaru;
        let temperatura = json.temperatura;
        let wilgotnosc = json.wilgotnosc_wzgledna;
        let cisnienie = json.cisnienie;
        
        let embed = new Discord.MessageEmbed()
        .setTitle("Pogoda dla wybranego miasta")
        .setDescription("Dane są pobierane z serwerów IMGW. Wybrane miasto: " + args[0])
        .addField("Stacja pomiarowa", stacja, true)
        .addField("Data pomiaru", datapomiaru, true)
        .addField("Temperatura", (temperatura + " stopni Celsjusza"), true)
        .addField("Wilgotność powietrza", (wilgotnosc + "%"), true)
        .addField("Ciśnienie", (cisnienie + " hPa"), true)
        .setColor("RANDOM");
        message.channel.send(embed);
      }
    );
  } else {
    let embed = new Discord.MessageEmbed()
    .setTitle("Nie podałeś miasta, dla którego mam sprawdzić pogodę!")
    .setDescription("Poprawne użycie: `a?pogoda <miasto>`")
    .setColor("RED");
    message.channel.send(embed);
  }
};
