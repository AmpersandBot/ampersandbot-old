const config = {
  gprogramista: ["353067694565883915"],

  programista: ["309427040908476416"],

  supporter: ["309427040908476416", "353067694565883915"],

  permLevels: [
    { level: 0, name: "Użytkownik", check: () => true },

    {
      level: 2,
      name: "Moderator",
      check: message => {
        try {
          if (
            message.member.hasPermission("MANAGE_MESSAGES") ||
            message.member.hasPermission("MANAGE_ROLES") ||
            message.member.hasPermission("MANAGE_CHANNELS") ||
            message.member.hasPermission("KICK_MEMBERS")
          )
            return true;
        } catch (e) {
          return false;
        }
      }
    },

    {
      level: 3,
      name: "Administrator",
      check: message => {
        try {
          return message.member.hasPermission("ADMINISTRATOR");
        } catch (e) {
          return false;
        }
      }
    },
    {
      level: 4,
      name: "Właściciel serwera",
      check: message =>
        message.channel.type === "text"
          ? message.guild.owner.user.id === message.author.id
            ? true
            : false
          : false
    },
    {
      level: 8,
      name: "Supporter",
      check: message => config.supporter.includes(message.author.id)
    },
    {
      level: 9,
      name: "Programista",
      check: message => config.programista.includes(message.author.id)
    },
    {
      level: 10,
      name: "Główny programista",
      check: message => config.gprogramista.includes(message.author.id)
    }
  ]
};

module.exports = config;
