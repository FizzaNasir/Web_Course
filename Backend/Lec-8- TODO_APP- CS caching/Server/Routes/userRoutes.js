const { Router } = require("express");
const { authenticateUser } = require('../Controller/userController.js')

const userRoutes = Router();

userRoutes.post("/authenticateUser", authenticateUser);
// userRoutes.post("/verifyToken", verifyToken);

module.exports = userRoutes
