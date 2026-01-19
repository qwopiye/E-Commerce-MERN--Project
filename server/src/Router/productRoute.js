

const productRouter=require("express").Router()


const { productRegister, getAllProducts, getSingleProducts, deleteSingleProducts, updateProduct } = require("../Controllers/productController")
const { isLoggedIn } = require("../middleware/auth")
const { runValidator } = require("../validator")





productRouter.post("/",isLoggedIn,runValidator,productRegister);
productRouter.get("/",isLoggedIn,runValidator,getAllProducts);
productRouter.get("/:slug",isLoggedIn,runValidator,getSingleProducts);
productRouter.delete("/:slug",isLoggedIn,runValidator,deleteSingleProducts);
productRouter.put("/:slug",isLoggedIn,runValidator,updateProduct);



module.exports=productRouter;