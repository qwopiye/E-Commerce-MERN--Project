const { creatwebToken } = require("../helper/jsonwebtoken");
const User = require("../Models/userModel");
const bcrypt=require ("bcryptjs");
const { jwtforgatePassword } = require("../sceret");



const updatePasswordById=async (userId,oldPassword, newPassword, confirmPassword)=>{
    try {
        const user = await findWithId(User, userId);
      const passwordMatch=await bcrypt.compare(oldPassword,user.password)
    
      if(!passwordMatch){throw createError(401,"old password did not match")}
        if (!oldPassword || !newPassword || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords did not match"
      });
    }
        
    } catch (error) {
        
    }
}

const forgatePasswordByEmail=async(email)=>{
   try {
    const userData=await User.findOne({email:email})
    if(!userData){
      throw createError(404,'the user is Ivalid ,please the sing in the email')
    }
    const token=creatwebToken(
      {email},
      jwtforgatePassword,
      '10m'
    )
   return token;

    
   } catch (error) {
    throw error;
    
   }
}

module.exports={updatePasswordById,forgatePasswordByEmail}