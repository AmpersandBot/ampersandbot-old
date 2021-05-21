const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message) => {
  let prefix = db.fetch(`${message.guild.id}.prefix`) || 'a?';
  if (message.author.bot) return;
  
  const mentionMatch = new RegExp(`^<@!?${client.user.id}> ?$`);
  if (message.content.match(mentionMatch)) {
    let embed = new Discord.MessageEmbed()
      .setTitle("<:mentionicon:740883044629610546> Oznaczyłeś(-aś) mnie!")
      .setDescription(
        `Mój prefix na tym serwerze to \`${prefix}\`. Mój domyślny prefix to \`a?\`.`
      )
      .setColor("BLURPLE")
      .setFooter(`Wywołano przez ${message.author.tag}`)
      .setTimestamp();
    return message.channel.send(embed);
  }

  if (message.content.startsWith(prefix)) {
    let globalbanembed = new Discord.MessageEmbed()
      .setTitle("Nie możesz wywołać tej komendy!")
      .setDescription("Zostałeś globalnie zbanowany z używania AmpersandBota. Skontaktuj się z deweloperami, gdybyś chciał się odwołać.")
      .setFooter("Chcesz się odwołać? Napisz do dewelopera bota.")
      .setColor("RED");
    if (message.author.id == `236840553474555904`)
      return message.channel.send(globalbanembed);
    
    let messageArray = message.content.split(" ");
    let cmd = messageArray[0];
    let args = messageArray.slice(1);

    let commandfile = client.commands.get(cmd.slice(prefix.length));
    if (!commandfile) return;
    commandfile.run(client, message, args);
    client.statcord.postCommand(cmd, message.author.id);
  }

  // filtr zaproszeń na serwery Discord
  if (message.content.includes("https://discord.gg/")) {
    if (!db.fetch(`${message.guild.id}.antyreklama.isEnabled`) || db.fetch(`${message.guild.id}.antyreklama.isEnabled`) == "disabled") return;
    if (message.channel.id == db.get(`${message.guild.id}.exceptionChannels`)) return;
    
    message.delete();
    let embed = new Discord.MessageEmbed()
      .setDescription(`<@${message.author.id}>, nie możesz się tutaj reklamować!`)
      .setColor("RED");
    return message.channel.send(embed);
  }
};
