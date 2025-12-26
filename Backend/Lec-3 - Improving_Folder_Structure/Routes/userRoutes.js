const Router = require("express")
const {about, home} = require('../Controller/userController.js')

const userRoutes = Router();

userRoutes.get("/", home);
userRoutes.get("/about", about);
userRoutes.get("/signup", about);
userRoutes.get("/login", about);

module.exports = userRoutes
