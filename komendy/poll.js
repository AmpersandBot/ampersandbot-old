const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  if (!message.member.hasPermission("MANAGE_MESSAGES")) {
    let noPermsEmbed = new Discord.MessageEmbed()
    .setTitle(":no_entry: Brak dostępu!")
    .setDescription("Wymagane permisje do wywołania komendy: `Zarządzanie wiadomościami`")
    .setColor("#ff0000");
    message.channel.send(noPermsEmbed);
  } else {
    let ankietaText = args.join(" ");
    if (!ankietaText) {
      let error = new Discord.MessageEmbed()
        .setTitle("Wystąpił błąd")
        .setDescription("Nie podałeś treści ankiety.")
        .setColor("#ff0000");
      message.channel.send(error);
    } else {
      message.delete();
      let poll = new Discord.MessageEmbed()
        .setTitle("Ankieta!")
        .setDescription(ankietaText)
        .setFooter(
          "Ankietę wygenerowano w " +
            Math.floor(client.ping) +
            " ms. Autor ankiety: " +
            message.author.username
        )
        .setColor("RANDOM");
      message.channel
        .send(poll)
        .then(function(message) {
          message.react("👍");
          message.react("👎");
        })
        .catch(err => {
          let error = new Discord.MessageEmbed()
            .setTitle("Wystąpił błąd")
            .setDescription(
              "Prawdopodobnie nie mam permisji do ukończenia tej komendy."
            )
            .setColor("#ff0000");
          message.channel.send(error);
        });
    }
  }
};
