const createError= require('http-errors')

const User = require('../Models/userModel');

const  sucessResponse  = require('./ResponseController');
const  mongoose  = require('mongoose');
const findWithId = require('../serves/findWithId');
const { options } = require('../app');

const createUser= async(req,res,next)=>{
    try {
    const search=req.query.search||"";
    const page=Number(req.query.page) || 1;
    const limit=Number(req.query.limit)|| 2;

    const searchRegExp= new RegExp(".*" + search + ".*", 'i')

    const filtter={
        isAdmin: {$ne: true},
        $or:[
            {name:{$regex : searchRegExp}},
            {email:{$regex : searchRegExp}},
            {phone:{$regex : searchRegExp}}
        ],
    }
    
    const options={password: 0}

    const users= await User.find(filtter,options)
    .limit(limit)
    .skip((page-1) * limit);

    const count=await User.find(filtter).countDocuments();
    if(!users) throw createError(404,"user not Found");
    res.status(200).json({
       message:" this is home page created by Sohan ",
       users,
       pagination : {
        totalPage : Math.ceil(count / limit),
        currentPage: page,
        prevePage: page-1 > 0 ? page-1 : null,
        nextPage: page+1 <=  Math.ceil(count/ limit) ? page+1: null 

       }
       
     
    });
    return sucessResponse(res,{
        statuCode:200,
        message:'the user returned sucessfully',
        payload:{
            
        }
    })

        
    } catch (error) {
        next(error)
        
    }
}

const getUser=async(req,res,next)=>{
    try {
        const id=req.params.id;
       const user=await findWithId(id);
       if(!user){ throw createError(404,"the user is not found")}
       
        res.status(200).json({
        message:"the user not found",
      
       user,
     })

        
    } catch (error) {
        if(error instanceof mongoose.Error)
         {
            next( createError(404,"the Invalid id"))
            return
         }
        next(error)
        
    }
};

const DeleteUser=async(req,res,next)=>{
    try {
        const id=req.params.id;
        const options={password:0};
       const user=await findWithId(id);
       if(!user){ throw createError(404,"the user is not found")}

       const userDelete=await User.findOneAndDelete(id,options)
       
        res.status(200).json({
        message:"the user not found",
      
       userDelete,
     })

        
    } catch (error) {
        if(error instanceof mongoose.Error)
         {
            next( createError(404,"the Invalid id"))
            return
         }
        next(error)
        
    }
}

module.exports={createUser,getUser,DeleteUser}