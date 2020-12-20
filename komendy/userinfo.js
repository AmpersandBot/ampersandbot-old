const Discord = require("discord.js");
let moment = require("moment");

exports.run = async (client, message, args) => {
  let user =
    client.users.cache.find(x => x.id === args.join(" ")) ||
    client.users.cache.find(x => x.username === args.join(" ")) ||
    message.mentions.users.first() ||
    message.author;
  moment.locale("pl");
  let created = moment(user.createdAt).format("LLLL");
  let joined = moment(user.joinedAt).format("LLLL");
  let isBot = user.bot;
  isBot ? (isBot = "Tak") : (isBot = "Nie");
  let userembed = new Discord.MessageEmbed()
    .setTitle(`${user.username} - informacje`)
    .setColor("RANDOM")
    .setThumbnail(user.avatarURL)
    .addField(`ID użytkownika`, user.id)
    .addField(`Jest botem?`, isBot)
    .addField(`Nazwa użytkownika z tagiem`, user.tag)
    .addField(`Konto utworzono`, created)
    .addField(`Dołączono na serwer`, joined)
    .setFooter(`Wywołane przez ${message.author.tag}`);
  message.channel.send(userembed);
};
