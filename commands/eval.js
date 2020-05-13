const Discord = require("discord.js");

exports.run = async (client, message, args, level) => {
  let cToken = new RegExp(client.token, "g");

  if (!args[0]) {
    let emb = client.embed()
      .setTitle("Eval")
      .addField("Kod wejściowy:", `\`\`\`js\nBrak danych.\`\`\``)
      .addField("Rezultat:", `\`\`\`js\nBrak danych.\`\`\``);

    return message.channel.send(emb);
  }
  const clean = text => {
    if (typeof text === "string")
      return text
        .replace(/`/g, "`" + String.fromCharCode(8203))
        .replace(/@/g, "@" + String.fromCharCode(8203))
        .replace(cToken, "Brak tokenu.");
    else return text;
  };
  try {
    const code = args.join(" ");
    let evaled = eval(code);

    if (typeof evaled !== "string") evaled = require("util").inspect(evaled);

    let emb = client.embed()
      .setTitle("Eval")
      .setColor("#00ff00")
      .addField("Kod wejściowy:", `\`\`\`js\n${code}\`\`\``)
      .addField("Rezultat:", `\`\`\`js\n${clean(evaled)}\`\`\``);

    return message.channel.send(emb);
  } catch (err) {
    message.channel.send(`\`ERROR\` \`\`\`xl\n${clean(err)}\n\`\`\``);
  }
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: [],
  permLevel: "Programista"
};

exports.help = {
  name: "eval",
  category: "Deweloperskie",
  description: "Przetestuj kod w JS.",
  usage: "eval <kod>"
};
