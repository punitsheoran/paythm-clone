const express = require("express");
const cors = require('cors')
const port = 3000;

const app = express();
app.use(cors());
app.use(express.json());

const router = require('./routes/index')
app.use("/api/v1",router)


app.listen(port,function(){
    console.log("started server")
});

