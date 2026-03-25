const express = require('express');
const mongoose = require("mongoose");
const z = require('zod')
const { User, account } = require("../mongo")
const jwt = require('jsonwebtoken')
const JWT_SECRET = require("../config")
const authMiddleware = require("../middleware");
const { redis } = require('./redisClient');
const { resend } = require('./resend');

const DEFAULT = "onboarding@resend.dev"

function otpgen() {
    return Math.floor((100000 + (Math.random() * 900000)))
}

const signup = z.object({
    userEmail: z.string().email(),
    firstName: z.string(),
    lastName: z.string(),
    password: z.string()
})

const userRouter = express.Router();


userRouter.post("/signup", async function (req, res) {
    let body = req.body;
    if (!signup.safeParse(body).success) {
        return res.json({ 
             success:false,
             msg: "Invalid input" })
    };
    let user = await User.findOne({
        userEmail: body.userEmail
    })
    if (user) {
        return res.status(411).json({ 
            success:false,
            msg: "user already exist" })
    }
    let otp = otpgen();
    body.otp = otp;
    try {
        await resend.emails.send({
            from: DEFAULT,
            to: body.userEmail,
            subject: "Paytm verification code",
            text: "Otp for login is" + otp
        })
        await redis.setEx(body.userEmail, 300, JSON.stringify(body));
        console.log("Email Sent")
         return res.status(200).json({
            success: true,
            userEmail: body.userEmail
        })
    }
    catch (e) {
        res.status(500).json({
            error: e
        })
        console.error(e)
    }

})

userRouter.post("/otpverification", async function (req, res) {
    console.log("enter in sign up")
    try {
        let body = req.body;
        let redisData = await redis.get(body.userEmail);
        if(!redisData){
            return res.json({
                success:false,
                msg:"Expired otp  "
            })
        }
        let parsedData= JSON.parse(redisData);
        let otp = parsedData.otp;
        if (otp!=body.otp){
           return  res.json({
                success:false,
                msg:"Invalid otp"
            })
        }
        delete parsedData.otp;
        const dbUser = await User.create(parsedData);

        const token = jwt.sign({ userId: dbUser._id }, JWT_SECRET);
        console.log("before ")
        await account.create({ user: dbUser._id, balance: Math.random() * 10000 })
            .catch(e => console.log("Balance create failed", e));

        console.log(dbUser.firstName)
        return res.status(201).json({
            success:true,
            msg: "user crearted sucessfully",
            token: token,
            firstname: dbUser.firstName

        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            sucess:false,
             msg: "server error" });
    }
})

userRouter.post("/signin", async function (req, res) {
    try {

        let body = req.body;
        let sucess = await User.findOne({
            userEmail: body.userEmail,
            password: body.password
        });

        if (!sucess) {
            return res.status(400).json({
                msg: "user not found"
            })
        }
        let token = jwt.sign({
            userId: sucess._id
        }, JWT_SECRET)

        res.status(200).json({
            msg: "login Sucessfully",
            token: token,
            firstname: sucess.firstName
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({ msg: "server error" })
    }
})
let updatezod = z.object({
    userEmail: z.string().optional(),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    password: z.string().optional(),

})
userRouter.put("/update", authMiddleware, async function (req, res) {

    try {
        let body = req.body;
        let result = updatezod.safeParse(body)              //return object agr { sucess = true}codn shi ho if pass or false otherwise
        if (!result.success) {
            return res.status(411).json({
                msg: "pass is too small"


            })
        }

        const updatedUser = await User.findByIdAndUpdate({ _id: req.userId },              //diff from v //Without $set all feild other than given feild removed 
            { $set: { ...result.data } }, { new: true }                                  //  "..."  if not used then a body elment made all body info store in it

        )

        return res.status(200).json({
            msg: "sucessfully update",
            user: updatedUser.firstName

        })
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ msg: "server error" })
    }
})


userRouter.get("/bulk", authMiddleware, async function (req, res) {
    console.log("entering")
    try {
        let filter = req.query.filter || "";


        let result = await User.find({
            $or: [
                { firstName: { $regex: filter } },
                { lastName: { $regex: filter } }
            ]
        })

        res.status(200).json({
            users: result.map((e) => ({
                userEmail: e.userEmail,
                firstName: e.firstName,
                lastName: e.lastName,
                _id: e._id
            }))
        })
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ msg: "not able to fetch" })
    }
})






module.exports = userRouter;
