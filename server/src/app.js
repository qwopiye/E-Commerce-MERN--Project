const express=require("express")

const morgan=require("morgan")
const createError= require('http-errors')
const latelimit=require('express-rate-limit')
const bodyParser=require("body-parser")
const cokieParser=require('cookie-parser');



const userRouter = require("./Router/userRouter")
const seedRouter = require("./Router/seedRouter")
const { errorResponse } = require("./Controllers/ResponseController")
const authRouter = require("./Router/authRouter")
const catagoryRouter = require("./Router/catagoryRoute")
const productRouter = require("./Router/productRoute")



const app=express()
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


const limitlates=latelimit({
    windowMs: 1 * 60 * 1000,
    max: 5,
    message:'too many the Request please try agin later'
})
app.use(cokieParser())
app.use(limitlates)
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/api/user",userRouter)
app.use("/api/auth",authRouter)
app.use("/api/seed",seedRouter)
app.use("/api/catagories",catagoryRouter)
app.use("/api/products",productRouter)



app.use((req,res,next)=>{
   createError(404,"route not fount")
    next()
})
app.use((err,req,res,next)=>{
//    return res.status(err.status || 500).json({
//     sucess: false,
//     message:err.message

//    });
   return errorResponse(res,{
    statuCode:err.status,
    message:err.message
   });
   
});

module.exports=app