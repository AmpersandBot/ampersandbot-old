const Discord = require("discord.js");

exports.run = async(client, message, args) => {
  let embed = new Discord.MessageEmbed()
  .setTitle("Wpłać donejta na rozwój bota")
  .setDescription(`Spodobał się tobie AmpersandBot na tyle, że chciałbyś wesprzeć rozwój bota? [Wpłać donejta już teraz!](https://tipply.pl/u/SlaVistaPL) \nMożesz również wesprzeć nas przez oddanie głosu na [DBLiście!](https://dblista.pl/bots/645314415578841101)`)
  .setColor("#ffff00");
  message.channel.send(embed);
}