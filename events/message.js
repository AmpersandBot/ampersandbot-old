module.exports = async (client, message) => {
  const Discord = require("discord.js");
  if (message.author.bot) return;
  let prefix;
  message.guild
    ? (prefix = client.db.fetch(`${message.guild.id}.prefix`))
    : (prefix = "a?");

  if (message.content === "<@682977063086587906>") {
    let pbot = client
      .embed()
      .setTitle("Zostałem pingowany!")
      .addField(`Prefix:`, prefix, false)
      .addField(`Pomoc:`, prefix + "pomoc", false);
    message.channel.send(pbot);
  }
  
  if (message.content.indexOf(prefix) !== 0) return;

  const args = message.content
    .slice(prefix.length)
    .trim()
    .split(/ +/g);
  const command = args.shift().toLowerCase();
  const level = client.permlevel(message);
  if (message.guild && !message.member)
    await message.guild.fetchMember(message.author);
  const cmd =
    client.commands.get(command) ||
    client.commands.get(client.aliases.get(command));
  if (!cmd) return;
  if (cmd && cmd.conf.guildOnly && !message.guild) {
    let emb = new client.embed()
      .setTitle(":x: Komenda serwerowa")
      .setDescription(
        `Komendę \`${cmd.help.name}\` możesz użyć tylko na serwerze.`
      )
      .setColor("#FF0000");
    return message.channel.send(emb);
  }
  if (level < client.levelCache[cmd.conf.permLevel]) {
    let emb = new client.embed()
      .setTitle(":no_entry: Brak dostępu!")
      .setDescription(
        `Komenda \`${cmd.help.name}\` wymaga uprawnienia \`${
          client.levelCache[cmd.conf.permLevel]
        } - ${cmd.conf.permLevel}\`\nTy posiadasz: \`${level} - ${
          client.config.permLevels.find(l => l.level === level).name
        }\``
      )
      .setColor("#FF0000");
    return message.channel.send(emb);
  }
  message.author.permLevel = level;
  console.log(
    `[${client.config.permLevels.find(l => l.level === level).name}] ${
      message.author.tag
    } użył komendy ${cmd.help.name}`
  );
  cmd.run(client, message, args, level, prefix);
};
