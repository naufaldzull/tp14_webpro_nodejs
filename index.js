const express = require("express");
require("dotenv").config();

const app = express();
const filmRoutes = require("./src/routes/filmRoutes");

app.use(express.json());


app.use("/films", filmRoutes);

app.get("/", (req, res) => {
  res.send("API Film jalan");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
