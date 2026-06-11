const User = require("../models/User");
const jwt = require("jsonwebtoken");


const generateOtp = () => Math.floor(10000 + Math.random() * 90000).toString();

exports.sendOtp = async (req, res) => {
    try {
        const { phoneNumber } = req.body;
        if (!phoneNumber) return res.status(400).json({ message: "شماره موبایل الزامی است " });

        const otpCode = generateOtp();
        const otpExpires = new Date(Date.now() + 2 * 60 * 1000);


        const user = await User.findOneAndUpdate(
            { phoneNumber },
            { otp: { code: otpCode, expiresAt: otpExpires } },
            { upsert: true, new: true }
        )



        console.log(`otp number : ${phoneNumber} code : ${otpCode} `);
        res.status(200).json({ message: "کد با موفقیت ارسال شد " })
    } catch (error) {
        res.status(500).json({ message: "خطای سرور", error: error.message })
    }
}



exports.verifyOtp = async (req,res)=>{
    try {
        const {phoneNumber , code} = req.body;

        if(!phoneNumber || !code){
           return res.status(400).json({message : "اطلاعات ناقص است "});
        }
    
        const user = await User.findOne({phoneNumber});

        if(!user || !user.otp || !user.otp.code){
            return res.status(404).json({message : "کدی برای این شماره موبایل ارسال نشده "})
        }

        if(!user.otp.expiresAt || new Date() > user.otp.expiresAt){
           return res.status(400).json({message : "کد تایید منقضا شده است "})
        }


        if(user.otp.code !== String(code).trim()){
            return res.status(400).json({message : "کد تایید اشتباه است "})
        }

        user.otp = undefined ;
        await user.save();

        const token = jwt.sign(
            {userId : user._id , role : user.role},
            process.env.JWT_SECRET , 
            {expiresIn : "30d"}
        )

        res.status(200).json({
            message:"خوش امدید" ,
            token,
            user : {
                fullName : user.fullName , 
                phoneNumber : user.phoneNumber , 
                isProfileComplete: !!user.fullName
            }
        })
    } catch (error) {
          console.error(error);
    res.status(500).json({ message: "خطای سرور", error: error.message });
    }
}