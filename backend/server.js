const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
dotenv.config();


require("./config/database")
const event = require("./api/calender")
const auth = require("./api/authentication")


const app = express();
app.use(cors());
app.use(bodyParser.json());


const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Node.js Backend is Running!");
});
app.use("/event",event);
app.use("/auth",auth);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
