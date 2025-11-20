const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
require('dotenv').config();
const app = express();

// --- CONNECT TO MY MongoDB ATLAS
mongoose.connect("process.env.DBURL")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// 
const Quote = mongoose.model("Quote", {
  text: String,
  author: String,
  createdAt: { type: Date, default: Date.now }
});

// --- MIDDLEWARE ---
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));



app.get("/", async (req, res) => {
  const quotes = await Quote.find().sort({ createdAt: -1 }); 
  res.render("index", { quotes });
});


app.get("/add", (req, res) => {
  res.render("add");
});

// Handle form submit
app.post("/add", async (req, res) => {
  const { text, author } = req.body;

  await Quote.create({
    text,
    author
  });

  res.redirect("/");
});


app.get("/clear", async (req, res) => {
  await Quote.deleteMany({});
  res.redirect("/");
});


app.listen(3000, () => console.log("Server running at http://localhost:3000"));