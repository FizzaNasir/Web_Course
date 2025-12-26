
function auth(req, res, next) {
  const token = req.headers["authentication"]

  if (token === "fizza123") {
    next(); 
  } else {
    res.status(403).send("Access Denied");
  }
}

function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); 
}

module.exports = {logger, auth}