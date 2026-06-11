const User = require("../models/User");
const jwt =  require("jsonwebtoken");



const protect = async (req,res,next)=>{
    try {
        let token = req.headers.authorization;
        if(token && token.startsWith('Bearer')){
            token = token.split(' ')[1];
            const decoded  = jwt.verify(token , process.env.JWT_SECRET);
            req.user = await User.findById(decoded.userId).select("-otp");

            if(!req.body){
                return res.status(401).json({message : "کاربر یافت نشد "})
                
            }
            next()    
        }
        else{
            res.status(401).json({message : "شما وارد حساب کاربری نشده اید "})
        }
    } catch (error) {
        res.status(401).json({message : "توکن معتبر نیست "})
    }
}

const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    res.status(403).json({ message: "دسترسی غیرمجاز! این بخش فقط برای مدیران است." });
  }
};


module.exports = {protect , isAdmin};