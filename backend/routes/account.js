const express = require('express')
const mongoose = require('mongoose');
const authMiddleware = require("../middleware")
const { User, account } = require("../mongo")

let accountRouter = express.Router();

accountRouter.get("/balance", authMiddleware, async function (req, res) {
    console.log("enter in balance")
    try {

        let user = await account.findOne({ user: req.userId });

        if (!user) {
            return res.status(404).json({ msg: "error" })
        }
        return res.status(200).json({ balance: user.balance })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            msg: "server error",
            error: err.message
        })
    }
})

accountRouter.post("/transfer", authMiddleware, async function (req, res) {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {

        let to1 = req.body.to;
        let amount = req.body.amount;

        let reciever1 = await User.findOne({ userName: to1 }).session(session);
        if (!reciever1) {
            return res.status(400).json({
                msg: "Invalid reciever"
            })
        }


        let reciever = await account.findOne({ user: reciever1._id }).session(session);
        if (!reciever) {
            return res.status(400).json({
                msg: "reciever account not found"
            })
        }
        let sender = await account.findOne({ user: req.userId }).session(session);
        if (sender.balance < amount) {
            return res.status(400).json({
                msg: "Insufficient Balance"
            })
        }
        await account.updateOne({ user: req.userId }, {
            $inc: { balance: -amount }
        }).session(session);
        await account.updateOne({ user: reciever.user }, {
            $inc: { balance: +amount }
        }).session(session);
        await session.commitTransaction();
        session.endSession();

        return res.status(200).json({
            msg: "Sucessfully tranferd"
        })

    }


    catch (err) {
        await session.abortTransaction();
        session.endSession();
        console.log(err)
        return res.status(404).json({
            msg: "server error",
            err: err.message
        })
    }
})

module.exports = accountRouter;