const express = require("express");
const app = express();
const services = require("./json/service.json");
const registerRoutes = require("./routes/index.js");

const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

registerRoutes(app, services);

app.listen(PORT, () => {
  console.log(`Listening to port: ${PORT}`);
});
