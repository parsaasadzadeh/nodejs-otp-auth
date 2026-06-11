const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController")
const {protect} = require("../middlewares/authMidlleware")
router.post("/send-otp" , authController.sendOtp)
router.post("/verify-otp" , authController.verifyOtp)

router.get("/im" , protect)

module.exports =  router;