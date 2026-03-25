const express = require('express');
const userRouter = require('./user');
console.log("userRouter imported")
const accountRouter = require('./account');

const router = express.Router();
console.log("in index.js");


router.use("/user", (req, res, next) => {
    console.log(` User router hit: ${req.method} ${req.url}`);
next();}, userRouter)
router.use("/account", accountRouter)



module.exports = router;




