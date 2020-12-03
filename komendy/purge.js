const db = require("quick.db");
const Discord = require("discord.js");

exports.run = async (client, message, args) => {
  // przykładowe użycie: a?purge <liczba wiadomosci do usunięcia>

  // konfiguracja komendy
  if (!message.member.hasPermission("MANAGE_MESSAGES")) {
    let errorEmbed = new Discord.MessageEmbed()
      .setTitle(":no_entry: Brak permisji!")
      .setDescription("Nie posiadasz permisji do zarządzania wiadomosciami.")
      .setColor("#ff0000");
    message.channel.send(errorEmbed);
  } else {
    let messagesCount = args.join(" ");
    if (!messagesCount) {
      let errorEmbed = new Discord.MessageEmbed()
        .setTitle(":warning: Błąd")
        .setDescription("Nie podałeś liczby wiadomości do wyczyszczenia.")
        .setColor("#ff0000");
      message.channel.send(errorEmbed);
    } else {
      if (isNaN(messagesCount)) {
        let errorEmbed = new Discord.MessageEmbed()
          .setTitle(":warning: Błąd")
          .setDescription(`Podany argument (${messagesCount}) nie jest liczbą.`)
          .setColor("#ff0000");
        message.channel.send(errorEmbed);
      } else {
        message.channel
          .fetchMessages({ limit: messagesCount })
          .then(messages => {
            message.channel.bulkDelete(messages);
            // dajemy znać użytkownikowi, że wiadomosci zostały pomyslnie usunięte
            let successEmbed = new Discord.MessageEmbed()
              .setTitle(":white_check_mark: Pomyslnie usunięto wiadomosci!")
              .setDescription(
                `Usunięto ${messagesCount} wiadomosci (w tym komendę).`
              )
              .setColor("#00ff00");
            message.channel.send(successEmbed).then(message => {
              message.delete(5000);
            });
            console.log(`Usunięto ${messagesCount} wiadomosci wraz z komendą.`);
          })
          .catch(err => {
            // wystąpił błąd - bot nie ma permisji do zarządzania wiadomosciami lub są starsze niż 2 tygodnie
            let errorEmbed = new Discord.MessageEmbed()
              .setTitle(":warning: Błąd")
              .setDescription(
                `Wystąpił błąd podczas usuwania ${messagesCount} wiadomosci. Prawdopodobnie nie posiadam permisji do zarządzania wiadomosciami lub są starsze niż 2 tygodnie.`
              )
              .setColor("#ff0000")
              .setImage(
                "https://cdn.discordapp.com/attachments/627873170577293342/662217686176104469/unknown.png"
              );
            message.channel.send(errorEmbed);
          });
      }
    }
  }
};
