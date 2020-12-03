const Discord = require("discord.js");
const Jimp = require("jimp");

exports.run = async (client, message, args) => {
  let imgURL = args.join();
  if (imgURL) {
    let image = await Jimp.read(imgURL);
    await image.greyscale();
    image.getBuffer(Jimp.MIME_PNG, (err, buffer) => {
      message.channel.send({ file: buffer });
    });
  }
  if (!imgURL) {
    let infoEmbed = new Discord.MessageEmbed()
      .setTitle(":information_source: Prawidłowe użycie komendy")
      .setDescription(
        "**Użycie komendy:** a?greyscale <URL obrazka>\n**Przykład:** a?greyscale https://cdn.discordapp.com/attachments/638037410906898445/661984938551148568/OIP.png"
      )
      .setColor("#000fff");
    message.channel.send(infoEmbed);
  }
};
