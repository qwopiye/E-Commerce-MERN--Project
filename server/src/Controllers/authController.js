const createError= require('http-errors')

const User = require('../Models/userModel');
const bcrypt = require("bcryptjs");

const  sucessResponse  = require('./ResponseController');
const { creatwebToken } = require('../helper/jsonwebtoken');

const { jwtAcessKye } = require('../sceret');

const handleLogin=async(req,res,next)=>{
    try {
        const{ email,password}=req.body;

        const user=await User.findOne({email});

        if(!user){throw createError(404,"User does Not exit ,please registration agine")};

        const passwordMatch=await bcrypt.compare(password,user.password)

       if(!passwordMatch){throw createError(401,"Email/password did not match")}

       if(user.isBanned){throw createError(401,"User is Banned, please contract to Authroity")}

        const accesstoken=creatwebToken(
         {_id:user._id},jwtAcessKye,'10m');
         res.cookie('access_token',accesstoken,{
            maxAge:1*60*1000,
            httpOnly: true,
            sameSite: 'none',
            secure: true

         });

         
        const refreshtoken=creatwebToken(
         {_id:user._id},jwtAcessKye,'10m');
         res.cookie('refresh_token',refreshtoken,{
            maxAge:1*24*60*60*1000,
            httpOnly: true,
            sameSite: 'none',
            secure: true

         })


     res.status(202).json({
       message:" User Logined in sucessfully ",
       user,
    
    });
        
    } catch (error) {
        next(error);
        
    }
}

const handleLoginOut = async (req, res, next) => {
    try {

    
        res.clearCookie('access_token');

        res.status(202).json({
            message: "User logged out successfully",
        });

    } catch (error) {
        next(error);
    }
};

module.exports={handleLogin,handleLoginOut}