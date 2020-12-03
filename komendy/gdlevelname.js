const Discord = require("discord.js");
const config = require("../config.json")

exports.run = async(client, message, args) => {
  let names = [
    "Rainbow Boomer Check",
    "Better Destroyer",
    "The Classic Coding",
    "Small Bounce",
    "Solars Abyss",
    "Dog Voids",
    "Compound Reaper",
    "Cute Regretter",
    "Spike Weird",
    "Magical Boost",
    "Lucid Troll",
    "Blizzars Judge",
    "Spirits Retro",
    "Cheesy Monsters",
    "Kiss Beater",
    "Sakupen Park",
    "Dream Emergency",
    "Wild Layout Vortex"
  ]
  let name = names[Math.floor(Math.random() * names.length)]
  let embed = new Discord.MessageEmbed()
  .setTitle("Generator losowych nazw poziomów Geometry Dash")
  .setDescription("Wylosowana nazwa: ", name)
  .setColor("RANDOM");
  message.channel.send(embed);
}