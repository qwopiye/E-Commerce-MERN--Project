

const catagoryRouter=require("express").Router()


const { handelcatagoryRegister,
     handegetcatagoryRegister, 
     handeUpdateCatagory, 
     handeDeleteCatagory } = require("../Controllers/catagoryController")
const { isLoggedIn } = require("../middleware/auth")

const { runValidator } = require("../validator")
const { catagoryRegistration } = require("../validator/catagoryAuth")




catagoryRouter.post("/",catagoryRegistration,
    runValidator,
    isLoggedIn,
    handelcatagoryRegister)
catagoryRouter.get("/",handegetcatagoryRegister)
catagoryRouter.put("/:slug",catagoryRegistration,
    runValidator
    ,isLoggedIn,
    handeUpdateCatagory)
catagoryRouter.delete("/:slug",
   
    isLoggedIn,
    handeDeleteCatagory)


module.exports=catagoryRouter;