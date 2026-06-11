//!external module
require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser")
const cors = require("cors");
const mongoose = require("mongoose");
const helmet = require("helmet");

//utils
const otpLimiter = require("./utils/otpLimiter");

//import routes
const authRouter = require("./routes/authRouter")

const app = express();

//midlewares
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors({ origin: ["localhost:3000", "https://yuorwebsite.com"], optionsSuccessStatus: 200 }))
app.use(helmet());




//routes
app.use("/api/auth/send-otp" , otpLimiter)
app.use("/api/auth",authRouter);


//connect database
mongoose.connect(process.env.DATABASE).then(() => {
    console.log("connected databse")
}).catch(err => {
    console.log(err)
})

//run server
const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`server run PORT : ${PORT} `))