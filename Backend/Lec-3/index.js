const express = require("express")
// import express from 'express'
const app = express()

function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}

app.use(logger); 

app.get("/", (req, res) => {
  res.send("Home Page");
});

app.get("/about", (req, res) => {
  res.send("About Page");
});


function auth(req, res, next) {
  const token = req.headers["authentication"]

  if (token === "fizza123") {
    console.log("Access granted")
    next(); 
  } else {
    res.status(403).send("Access Denied");
  }
}


app.get("/secret-page", auth, (req, res)=>{
  res.send("protected page")
})

//**************** */ Serving static files ***************

app.use(express.static("public"))   //could be any folder name : e.g assets or staticfiles and so on
//access any file inside public folder like this: GET http://localhost:3000/imageName.png 
// requests them like:

// GET /logo.png
// GET /styles.css
// GET /script.js

 app.listen(3000, ()=>{
    console.log("server is running ...")
})