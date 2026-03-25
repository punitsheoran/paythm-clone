const mongoose = require('mongoose');


mongoose.connect("mongodb+srv://chetan:fnEwiuiQupgtp3o2@cluster0.igf7y.mongodb.net/chetan").then(() => console.log("MongoDB Connected"));

const mySchema = new mongoose.Schema({
    userEmail: String,
    password: String,
    firstName: String,
    lastName: String
})

const accountschema =new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId, ref: 'User'
    },
    balance:Number
})


const User = new mongoose.model("User", mySchema);
const account= new mongoose.model("account",accountschema)


module.exports={ User,account};