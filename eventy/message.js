const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async (client, message) => {
  let prefix = db.fetch(`${message.guild.id}.prefix`);
  if (message.author.bot) return;

  if (message.content.startsWith(prefix)) {
    let globalbanembed = new Discord.RichEmbed()
      .setTitle("Nie możesz wywołać tej komendy!")
      .setDescription(
        "Zostałeś globalnie zbanowany z używania AmpersandBota. Skontaktuj się z deweloperami, gdybyś chciał się odwołać."
      )
      .setFooter("Chcesz się odwołać? Napisz do dewelopera bota.")
      .setColor("RED");
    if (message.author.id == `236840553474555904`)
      return message.channel.send(globalbanembed);
    
    let messageArray = message.content.split(" ");
    let cmd = messageArray[0];
    let args = messageArray.slice(1);

    if (message.content.startsWith(`<@645314415578841101>`))
      return message.channel.send("Widzę, że ktoś mnie potrzebował. Mój prefix na tym serwerze to `" + prefix + "`.")

    let commandfile = client.commands.get(cmd.slice(prefix.length));
    if (!commandfile) return;
    commandfile.run(client, message, args);
  }

  // filtr zaproszeń na serwery Discord
  if (message.content.includes("https://discord.gg/")) {
    if (
      !db.fetch(`${message.guild.id}.antyreklama.isEnabled`) ||
      db.fetch(`${message.guild.id}.antyreklama.isEnabled`) == "disabled"
    )
      return;
    if (message.channel.id == db.get(`${message.guild.id}.exceptionChannels`))
      return;
    if (message.member.hasPermission("ADMINISTRATOR")) return;
    
    message.delete();
    let embed = new Discord.RichEmbed()
      .setDescription(
        `<@${message.author.id}>, nie możesz się tutaj reklamować!`
      )
      .setColor("RED");
    return message.channel.send(embed);
  }
};
