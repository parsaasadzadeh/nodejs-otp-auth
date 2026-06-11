const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  fullName: { type: String, default: "" },
  email: { type: String, default: "" },
  profileImage: { type: String, default: "" },
   avatar: { type: String, default: "" },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER' },
  otp: {
    code: String,
    expiresAt: Date
  }
}, { timestamps: true });
 
module.exports = mongoose.model('User', userSchema);