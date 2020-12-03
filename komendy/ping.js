const Discord = require("discord.js");

exports.run = async(client, message, args) => {
  let pingEmbed = new Discord.MessageEmbed()
    .setTitle("Ping bota")
    .addField(`:ping_pong: Aktualny ping`, ("```" + Math.floor(client.ws.ping) + " ms```"), true);
    .setColor("RANDOM");
    message.channel.send(pingEmbed);
}
