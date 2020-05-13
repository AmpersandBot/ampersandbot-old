module.exports = async (client) => {
  console.log("Gotowy");
  
  client.user.setActivity(`Domyślny prefix to a? - skonfiguruj swój własny prefix komendą a?setprefix`);
  var statuses = [
    `Domyślny prefix to a? - skonfiguruj swój własny prefix komendą a?setprefix`,
    `na ${client.guilds.cache.size} serwerach`,
    `w której obsługuję ${client.users.cache.size} użytkowników`,
    `Chcesz zaprosić bota? Wpisz a?invite!`
  ];
  await setInterval(async function() {
    let status = statuses[Math.floor(Math.random() * statuses.length)];
    await client.user.setActivity(status);
  }, 10000);
  
  require("../dashboard.js");
  client.guilds.cache.forEach(async g => {
    if (!client.db.fetch(`${g.id}.prefix`)) await client.db.set(`${g.id}.prefix`, "a?");
  });
};