let db = require("quick.db");
let { wersja } = require("../config.json");
exports.run = (client, guild, members) => {
  client.guilds.cache.forEach(async g => {
    if (!db.fetch(`${g.id}.prefix`)) await db.set(`${g.id}.prefix`, "a?");
  });

  console.log("Online!");
  var statuses = [
    `Domyślny prefix to a? - skonfiguruj swój własny prefix komendą a?setprefix`,
    `na ${client.guilds.cache.size} serwerach`,
    `w której obsługuję ${client.users.cache.size} użytkowników`,
    `Chcesz zaprosić bota? Wpisz a?invite!`,
    `Wersja ${wersja}`,
    `Odwiedź naszą stronę: ampersandbot.pl`
  ];
  setInterval(() => {
    let status = statuses[Math.floor(Math.random() * statuses.length)];
    client.user.setActivity(status);
  }, 10000);
  client.statcord.autopost();
};
