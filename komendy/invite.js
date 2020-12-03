const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  let inviteEmbed = new Discord.MessageEmbed()
    .setTitle("Zaproś bota")
    .setDescription(
      `Chciałbyś zaprosić bota na serwer? [Kliknij w ten link!](https://discordapp.com/oauth2/authorize?client_id=645314415578841101&scope=bot&permissions=1174598)`
    )
    .setColor("#00ff00");
  message.channel.send(inviteEmbed);
};
