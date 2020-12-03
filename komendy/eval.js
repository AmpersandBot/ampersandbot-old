const Discord = require("discord.js");

exports.run = async (client, message) => {

 const args = message.content.split(" ").slice(1);
  let evalUsers = [
    "353067694565883915",
    "309427040908476416"
  ];
  let cToken = new RegExp(client.token, "g"); //zostawić 'g'

  let nEmbed = new Discord.MessageEmbed()
    .setTitle("<:error:707169621719121960> Brak uprawnień!")
    .setDescription(
      "Wygląda na to, że dostęp do tej komendy mają jedynie deweloperzy AmpersandBota."
    )
    .setImage("https://media1.tenor.com/images/8d51c113a483135f75c20efe848ef7cf/tenor.gif?itemid=11197925")
    .setColor("#ff0000");
  if (!evalUsers.includes(message.author.id))
    return message.channel.send(nEmbed);
  if (!args[0]) {
    let emb = new Discord.MessageEmbed()
      .setTitle("<:info:707169621635104839> Eval")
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

    let emb = new Discord.MessageEmbed()
      .setTitle("<:info:707168503077273630> Eval")
      .setColor("#00ff00")
      .addField("Kod wejściowy:", `\`\`\`js\n${code}\`\`\``)
      .addField("Rezultat:", `\`\`\`js\n${clean(evaled)}\`\`\``);

    return message.channel.send(emb);
  } catch (err) {
    message.channel.send(`<:error:707169621719121960> Wystąpił błąd podczas kompilowania kodu.\`\`\`xl\n${clean(err)}\n\`\`\``);
  }
};
