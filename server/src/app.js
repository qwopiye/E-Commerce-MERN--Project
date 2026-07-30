const express=require("express")

const morgan=require("morgan")
const createError= require('http-errors')
const latelimit=require('express-rate-limit')
const bodyParser=require("body-parser")
const cokieParser=require('cookie-parser');
const cors = require("cors");



const userRouter = require("./Router/userRouter")
const seedRouter = require("./Router/seedRouter")
const { errorResponse } = require("./Controllers/ResponseController")
const authRouter = require("./Router/authRouter")
const catagoryRouter = require("./Router/catagoryRoute")
const productRouter = require("./Router/productRoute")
const paymentRouter = require("./Router/paymentRouter")



const app=express()
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

const limitlates=latelimit({
    windowMs: 1 * 60 * 1000,
    max: 100,
    message:'too many the Request please try agin later'
})
app.use(cokieParser())
app.use("/api/auth", limitlates)
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use("/api/user",userRouter)
app.use("/api/auth",authRouter)
app.use("/api/seed",seedRouter)
app.use("/api/catagories",catagoryRouter)
app.use("/api/products",productRouter)
app.use("/api/payment",paymentRouter)



app.use((req, res, next) => {
   next(createError(404, "Route not found"));
});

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