const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use(express.json());
mongoose.connect("mongodb+srv://CoRe_936:SunGodNika@cluster0.rlefrid.mongodb.net/?appName=Cluster0")
    .then(() => console.log("DB Connected"))
    .catch(err => console.log("error"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));


const logger = require("./middleware/logger");
app.use(logger);


const bookRoutes = require("./routes/bookRoutes");
app.use("/", bookRoutes);
app.listen(3000, () => {
    console.log("Server is connected and is running at port 3000...");
});