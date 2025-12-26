const express = require("express")
const {logger, auth} = require("./middlewares.js")
const userRoutes = require("./Routes/userRoutes.js")

const app = express()
app.use(logger); 

app.use("/api/users", userRoutes);

module.exports = app