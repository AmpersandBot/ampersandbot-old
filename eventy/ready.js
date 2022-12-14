let db = require("quick.db");
let { wersja } = require("../config.json");
let statuses = [
    `Domyślny prefix to a? - skonfiguruj swój własny prefix komendą a?setprefix`,
    `Chcesz zaprosić bota? Wpisz a?invite!`,
    `Wersja ${wersja}`,
    `Odwiedź naszą stronę: ampersandbot.xyz`,
    'nowa wersja w trakcie: https://discord.gg/ggvm5GKbev'
];
exports.run = (client, guild, members) => {
  client.guilds.cache.forEach(async g => {
    if (!db.fetch(`${g.id}.prefix`)) await db.set(`${g.id}.prefix`, "a?");
  });
  statuses.push(`na ${client.guilds.cache.size} serwerach`, `w której obsługuję ${client.users.cache.size} użytkowników`);
  console.log("Online!");
  setInterval(() => {
    client.user.setActivity(statuses[Math.floor(Math.random() * statuses.length)]);
  }, 10000);
  client.statcord.autopost();
};
