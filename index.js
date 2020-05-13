let Discord = require("discord.js");
let klaw = require("klaw");
const { promisify } = require("util");
let path = require("path");
let db = require("quick.db");
let client = new Discord.Client();

client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
client.config = require("./config.js");
client.embed = Discord.MessageEmbed;
client.readdir = promisify(require("fs").readdir);
client.db = db;
require("./functions.js")(client);

(async () => {
  const cmdFiles = await client.readdir("./commands/");
  console.log(`Ładowanie ${cmdFiles.length} komend`);
  klaw("./commands").on("data", item => {
    const cmdFile = path.parse(item.path);
    if (!cmdFile.ext || cmdFile.ext !== ".js") return;
    const response = client.loadCommand(`${cmdFile.name}${cmdFile.ext}`);
    if (response) console.log(response);
  });
  const evtFiles = await client.readdir("./events/");
  console.log(`Ładowanie ${evtFiles.length} eventów`);
  klaw("./events").on("data", item => {
    const evtFile = path.parse(item.path);
    if (!evtFile.ext || evtFile.ext !== ".js") return;
    const event = require(`./events/${evtFile.name}${evtFile.ext}`);
    client.on(evtFile.name, event.bind(null, client));
  });

  client.levelCache = {};
  for (let i = 0; i < client.config.permLevels.length; i++) {
    const thisLevel = client.config.permLevels[i];
    client.levelCache[thisLevel.name] = thisLevel.level;
  }
  client.login(process.env.TOKEN);
})();
