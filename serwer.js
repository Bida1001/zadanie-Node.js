const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const www_adres = path.join(__dirname, "www");

app.use(express.urlencoded({ extended: true }));
app.use(express.static(www_adres));

let loggedIn = false;

app.use((req, res, next) => {
  req.hidden = "css";
  next();
});

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.post("/login", (req, res) => {
  if (req.body.user === "admin" && req.body.pass === "admin") {
    loggedIn = true;
    return res.redirect("/");
  }

  res.send("Błędne dane!");
});

app.get("/login", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <link rel="stylesheet" href="/css/style.css">
      <title>Moje pliki - login</title>
    </head>
    <body>
      <form method="POST" action="/login">
        <input name="user" placeholder="Login">
        <input name="pass" type="password" placeholder="Hasło">
        <button>Zaloguj</button>
      </form>
    </body>
    </html>
  `);
});

app.use((req, res, next) => {
  if (req.path === "/login" || loggedIn) {
    return next();
  }

  res.redirect("/login");
});

app.get("/", (req, res) => {
  const files = fs.readdirSync(www_adres).filter((f) => f !== req.hidden);

  res.send(`
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <link rel="stylesheet" href="/css/style.css">
      <title>Moje pliki</title>
    </head>
    <body>
      <h1>Pliki w /www</h1>
      <ul>
        ${files.map((f) => `<li><a href="/${f}" target="_blank">${f}</a></li>`).join("")}
      </ul>
    </body>
    </html>
    
  `);
});

app.use(express.static(www_adres));

app.listen(3000, () => console.log("http://localhost:3000"));
