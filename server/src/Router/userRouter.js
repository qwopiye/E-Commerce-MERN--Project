

const userRouter=require("express").Router()

const {
    createUser, 
    DeleteUserById, 
    getUserById, 
    ProcessRegister,
    updateUserById,

    updatePassword,
    forgatePasswords,
    resetPasswords} = require("../Controllers/userController")
const { isLoggedIn } = require("../middleware/auth")
const { runValidator } = require("../validator")
const { validateUserRegistration, forgatePassword, validateresetPasswords } = require("../validator/auth")




userRouter.post("/register",validateUserRegistration,runValidator,ProcessRegister)
userRouter.get("/", createUser)
userRouter.get("/:id",isLoggedIn,getUserById)
userRouter.delete("/:id", isLoggedIn, DeleteUserById)
userRouter.put("/password/:id", isLoggedIn, updatePassword)
userRouter.post("/forgate-password",forgatePassword, runValidator, forgatePasswords);
userRouter.put("/reset-password",validateresetPasswords, runValidator, resetPasswords)
userRouter.put("/:id", isLoggedIn, updateUserById)


module.exports=userRouter;