 const about = (req, res) => {
  res.send("About Page");
}

 const home = (req, res) => {
  res.send("Home Page");
}
module.exports = {about, home}