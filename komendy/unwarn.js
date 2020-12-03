const Discord = require("discord.js");
const db = require("quick.db");

exports.run = async(client, message, args) => {
    let wUser = message.guild.member(message.mentions.users.first().id);
    let reason = args.join(" ").slice(22);
    if (!db.fetch(`${wUser}.warns`)) await db.set(`${wUser}.warns`, 0);
    if (db.fetch(`${wUser}.warns`) < 1) return message.channel.send("Nie możesz usunąć ostrzeżenia osobie, która ich nie ma.");
    
    if (!message.member.hasPermission("KICK_MEMBERS")) return message.channel.send("Nie posiadasz wymaganych permisji do wywołania komendy.");

    db.subtract(`${wUser}.warns`, 1);
    if (reason == ``) {
    let embed = new Discord.MessageEmbed()
    .setTitle("Ostrzeżenie zostało usunięte")
    .addField(":bust_in_silhouette: Usunięto ostrzeżenie osobie", `<@${wUser}>`, true)
    .addField(":cop: Moderator", `<@${message.author.id}>`, true)
    .addField(":notepad_spiral: Powód", `Brak powodu`)
    .setColor("#00ff00")
    .setFooter(`Osoba posiada teraz ${db.get(`${wUser}.warns`)} ostrzeżeń.`);
    message.channel.send(embed);
    } else {
    let embed = new Discord.MessageEmbed()
    .setTitle("Ostrzeżenie zostało usunięte")
    .addField(":bust_in_silhouette: Usunięto ostrzeżenie osobie", `<@${wUser}>`, true)
    .addField(":cop: Moderator", `<@${message.author.id}>`, true)
    .addField(":notepad_spiral: Powód", `${reason}`)
    .setColor("#00ff00")
    .setFooter(`Osoba posiada teraz ${db.get(`${wUser}.warns`)} ostrzeżeń.`);
    message.channel.send(embed);
    }
}
