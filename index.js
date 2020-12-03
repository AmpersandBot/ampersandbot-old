const Discord = require("discord.js");
const express = require("express");
const app = express();
const client = new Discord.Client();
const db = require("quick.db");
const fs = require("fs");
const AlexFlipnote = require('alexflipnote.js');
const wersja = require("./config.json");
require('dotenv').config();

// dashboard
app.use(express.static("public"));

// https://expressjs.com/en/starter/basic-routing.html
app.get("/", (request, response) => {
  response.sendFile(__dirname + "/views/index.html");
});

app.get("/functions", (request, response) => {
  response.sendFile(__dirname + "/views/functions.html");
});

app.get("/premium", (request, response) => {
  response.sendFile(__dirname + "/views/premium.html");
});

app.get("/invite", (request, response) => {
  response.redirect("https://discordapp.com/oauth2/authorize?client_id=645314415578841101&scope=bot&permissions=1174598")
});

app.get("*", (request, response) => {
  response.sendFile(__dirname + "/views/error.html");
});

// listen for requests :)
const listener = app.listen(process.env.PORT, () => {
  console.log("Your app is listening on port " + listener.address().port);
});


// handler komend
client.commands = new Discord.Collection();
client.aliases = new Discord.Collection();
client.events = new Discord.Collection();
client.afnote = new AlexFlipnote(process.env.alex_flipnote_token);

fs.readdir("./komendy/", (err, files) => {
  if (err) return console.log(err);
  files.forEach(file => {
    if (!file.endsWith(".js")) return;
    let props = require(`./komendy/${file}`);
    console.log("Załadowano komende: " + file);
    let commandName = file.split(".")[0];
    client.commands.set(commandName, props);
  });
});

//handler eventów
fs.readdir("./eventy/", (err, files) => {
  if (err) console.log(err);
  files.forEach(file => {
    let eventFunc = require(`./eventy/${file}`);
    console.log("Załadowano eventa: " + file);
    let eventName = file.split(".")[0];
    client.on(eventName, (...args) => eventFunc.run(client, ...args));
  });
});

client.login(process.env.token);
