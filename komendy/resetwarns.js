const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
    let wUser = message.guild.member(message.mentions.users.first().id);
    let warnCount = db.get(`${wUser}.warns`);
    
    if (!args[0]) return message.channel.send("Do prawidłowego wywołania komendy brakuje następującego argumentu: `<@zaczepka>`");
    
    if (warnCount < 1) return message.channel.send("Nie możesz zresetować ostrzeżeń użytkownikowi nieposiadających ich.")
    
    	db.subtract(`${wUser}.warns`, warnCount)
        message.bulkDelete(2);
        let s_embed = new Discord.MessageEmbed()
        .setTitle("Ostrzeżenia zostały zresetowane")
        .setDescription(`Zresetowano wszystkie ostrzeżenia oznaczonego użytkownika.`)
        .setColor("#ffff00")
        message.channel.send(s_embed);
}
