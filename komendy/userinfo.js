const Discord = require("discord.js");
let moment = require("moment");

exports.run = async (client, message, args) => {
  let user =
    client.users.cache.find(x => x.id === args.join(" ")) ||
    client.users.cache.find(x => x.username === args.join(" ")) ||
    message.mentions.users.first() ||
    message.author;
  moment.locale("pl");
  let status = user.presence.status
    if (status == "online") status = "<:online:697478310107807764> Dostępny"
    if (status == "idle") status = "<:idle:697478397143810119> Zaraz wracam"
    if (status == "dnd") status = "<:dnd:697478438810026165> Nie przeszkadzać"
    if (status == "offline") status = "<:offline:697478501959467088> Niedostępny"
  let isBot = user.bot;
  isBot ? (isBot = "Jeszcze jak!") : (isBot = "Otóż nie tym razem...");
  let userembed = new Discord.MessageEmbed()
    .setAuthor(`${user.username} - informacje`, 'https://cdn.discordapp.com/emojis/796103855171043390.png?v=1')
    .setThumbnail(user.avatarURL({dynamic: true}))
    .addField('Konto utworzono', `${moment(user.createdAt).format("LLLL")} (${moment(user.createdAt).fromNow()})`, true)
    .addField('Dołączono na serwer', `${moment(user.joinedAt).format("LLLL")} (${moment(user.joinedAt).fromNow()})`, true)
    .addField('ID użytkownika', user.id, true)
    .addField('Nazwa użytkownika z tagiem', user.tag, true)
    .addField('Jest botem?', isBot, true)
    .addField('Status użytkownika', status, true)
    .addField('Link do awataru użytkownika', `[Kliknij tutaj](${user.avatarURL({dynamic: true})})`, true)
    .setColor('RANDOM')
  message.channel.send(userembed);
};
