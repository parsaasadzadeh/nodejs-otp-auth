const rateLimt = require("express-rate-limit");

const otpLimiter = rateLimt({
    windowMs : 50 * 60 * 1000 ,
    max : 3 , 
    message : {message : "تعداد درخاست بیشتر از حد مجاز لطفا بعد 5 دقیقه دباره تلاش کنید"}    
})

module.exports = otpLimiter;