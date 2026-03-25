const JWT_SECRET  = require("./config")
const jwt = require("jsonwebtoken")


authMiddleware = (req, res, next) => {
  console.log("enter in midleware")
  let authtoken = req.headers["authorization"]
  if (!authtoken || !authtoken.startsWith('Bearer ')) {
    return res.status(403).json({
      msg: "Token not found "
    })
  }
  try {
    let token = authtoken.split(" ")[1];
    let tokenVerify = jwt.verify(token, JWT_SECRET);

    req.userId = tokenVerify.userId;
    next();

  }
  catch (err) {
    return res.status(403).json({
      msg: "verification failed",
      error: err.message

    })
  }

}
module.exports = authMiddleware