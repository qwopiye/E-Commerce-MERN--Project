

const userRouter=require("express").Router()

const {createUser, getUser, DeleteUser} = require("../Controllers/userController")




userRouter.get("/",createUser)
userRouter.get("/:id", getUser)
userRouter.delete("/:id", DeleteUser)







module.exports=userRouter;