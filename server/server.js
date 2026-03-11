require("dotenv").config();

const express = require("express");
const path = require("path");
const cors = require("cors");

const bookRoutes = require("./routes/books");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../client")));
app.use("/books", bookRoutes);

app.listen(process.env.LPORT || 3000, () => {
console.log("Server listening");
});