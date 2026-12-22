const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const www_adres = path.join(__dirname, "www")

app.use(express.urlencoded({ extended: true }));

let loggedIn = false;

// Middleware 1: prosty logger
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
    <form method="POST" action="/login">
      <input name="user" placeholder="Login">
      <input name="pass" type="password" placeholder="Hasło">
      <button>Zaloguj</button>
    </form>
  `);
});

app.use((req, res, next) => {
  if (req.path === "/login" || loggedIn) {
    return next();
  }

  res.redirect("/login");
});

// Trasa główna – lista plików
app.get("/", (req, res) => {
  const files = fs.readdirSync(www_adres)
    .filter(f => f !== req.hidden);

  res.send(`
    <h1>Pliki w /www</h1>
    <ul>
      ${files.map(f => `<li><a href="/${f}" target="_blank">${f}</a></li>`).join("")}
    </ul>
  `);
});

// Serwowanie plików z /www
app.use(express.static(www_adres));

app.listen(3000, () => console.log("http://localhost:3000"));