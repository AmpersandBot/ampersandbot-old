exports.run = (client, message, args, level) => {
  const Discord = require("discord.js");
  if (!args[0]) {
    const myCommands = message.guild
      ? client.commands.filter(
          cmd => client.levelCache[cmd.conf.permLevel] <= level
        )
      : client.commands.filter(
          cmd =>
            client.levelCache[cmd.conf.permLevel] <= level &&
            cmd.conf.guildOnly !== true
        );

    const commandNames = myCommands.keyArray();
    const longest = commandNames.reduce(
      (long, str) => Math.max(long, str.length),
      0
    );
    const sorted = myCommands
      .array()
      .sort((p, c) =>
        p.help.category > c.help.category
          ? 1
          : p.help.name > c.help.name && p.help.category === c.help.category
          ? 1
          : -1
      );
    let command = args[0];
    let bicon =
      "https://images-ext-2.discordapp.net/external/MNIgDvJ8LVUIIgfsodyvPnoM87TL7Dgihz3HY7Nf9UI/https/upload.wikimedia.org/wikipedia/commons/thumb/1/11/Blue_question_mark_icon.svg/2000px-Blue_question_mark_icon.svg.png?width=427&height=427";
    let cmds = {};
    let categories = [];
    sorted.forEach(c => {
      if (c.help.category) {
        const x = c.help.category.trim();
        if (!cmds[c.help.category]) {
          cmds[c.help.category] = [];
          categories.push(c.help.category);
        }
        cmds[c.help.category].push(
          c.conf.enabled ? `${c.help.name}` : `${c.help.name} (wyłączona)`
        );
      } else {
        var helpcmd =
          client.commands.get(args[0]) ||
          client.commands.get(client.aliases.get(args[0]));
        if (!cmds[`Inne`]) {
          cmds[`Inne`] = [];
          categories.push(`Inne`);
        }
        cmds[`Inne`].push(`${c.help.name}`);
      }
    });
    var helpcmd =
      client.commands.get(args[0]) ||
      client.commands.get(client.aliases.get(args[0]));
    var embed = client.embed()
      .setTitle("Komendy:")
      .setColor("RANDOM");

    categories.forEach(category => {
      embed.addField(
        `${category} (${cmds[category].length}):`,
        `\`\`\`${cmds[category].join(`, `)}\`\`\`` || "_Brak_"
      );
    });

    message.channel.send(embed);
  } else if (args[0]) {
    let command = args[0];
    if (
      client.commands.get(command) ||
      client.commands.get(client.aliases.get(command))
    ) {
      command =
        client.commands.get(command) ||
        client.commands.get(client.aliases.get(command));
      if (level < client.levelCache[command.conf.permLevel]) return;
      let emb = new client.embed()
        .setTitle(`Komenda: ${command.help.name.toProperCase()}`)
        .setColor("RANDOM")
        .addField("Opis:", `**${command.help.description}**`)
        .addField(
          "Aliasy:",
          `**${command.conf.aliases.join("**, **") || "Brak aliasów."}**`
        )
        .addField("Wymagane uprawnienie:", `**${command.conf.permLevel}**`)
        .addField("Włączona?", `**${command.conf.enabled ? "Tak" : "Nie"}**`)
        .addField("Serwerowa?", `**${command.conf.guildOnly ? "Tak" : "Nie"}**`)
        .addField("Kategoria:", `**${command.help.category}**`)
        .addField("Użycie:", `**${command.help.usage}**`)
        .setFooter(`Argumenty: <> są wymagane; () są opcjonalne.`);
      message.channel.send(emb);
    } else {
      message.channel.send(
        `Nie znalazłem informacji o komendzie \`${command}\`. Może taka komenda nie istnieje?`
      );
    }
  }
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ["h", "halp", "cmds", "help", "komendy"],
  permLevel: "Użytkownik"
};

exports.help = {
  name: "pomoc",
  category: "Systemowe",
  description: "Pokazuje komendy, których możesz użyć.",
  usage: "pomoc (komenda)"
};
