

const authRouter=require("express").Router()


const { handleLogin, handleLoginOut } = require("../Controllers/authController");
const { isLoggedIn, isLoggedOut } = require("../middleware/auth");
const { runValidator } = require("../validator")

authRouter.post("/login",isLoggedOut, handleLogin)
authRouter.post("/logout", isLoggedIn,handleLoginOut)







module.exports=authRouter;