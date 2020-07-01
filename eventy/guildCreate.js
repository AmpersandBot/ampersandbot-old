let db = require("quick.db");
exports.run = async (client, guild) => {
  if (!db.fetch(`${guild.id}.prefix`)) await db.set(`${guild.id}.prefix`, "a?");
}