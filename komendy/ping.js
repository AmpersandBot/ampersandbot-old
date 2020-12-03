const Discord = require("discord.js");

exports.run = async(client, message, args) => {
  let pingEmbed = new Discord.MessageEmbed()
    .setTitle("Ping bota")
    .addField(`:ping_pong: Aktualny ping`, ("```" + Math.floor(client.ping) + " ms```"), true)
    .addField(`:timer: Historia pingów`, ("```" + client.pings + "```"), true)
    .setColor("RANDOM");
    message.channel.send(pingEmbed);
}