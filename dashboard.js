const express = require("express");
const app = express();
let d = __dirname;

app.get("/", function(req, res) {
  res.sendFile(d + "/panel/index.html");
});

app.use(function(req, res) {
  res.sendFile(d + "/panel/error.html");
});

app.listen(3000);