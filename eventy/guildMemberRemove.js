const Discord = require("discord.js");
const db = require("quick.db");
const moment = require("moment");

exports.run = (client, member, channel, message, guild) => {
  
  try {
    let spr = db.fetch(member.guild.id + ".wyonoff");
    let sprch = db.fetch(member.guild.id + ".wych");
    let sprmsg = db.fetch(member.guild.id + ".wymsg");
    let created = moment(member.user.createdAt).format("LLLL")

    if (spr !== "off") {
      sprmsg = sprmsg
      .replace("{{tag}}", member.user.tag)
      .replace("{{id}}", `${member.user.id}`)
      .replace("{{mention}}", `<@${member.user.id}>`)
      .replace("{{nick}}", `<@${member.user.username}>`)
      .replace("{{created}}", `${created}`)
      .replace("{{membercount}}", `${member.guild.memberCount}`).catch(err);
      let embed = new Discord.RichEmbed()
        .setColor("#01c49d")
        .setDescription(`${sprmsg}`);
      client.channels.get(sprch).send(embed);
    }
  } catch (err) {
    console.log(err);
    return;
  }
};
