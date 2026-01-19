const createHttpError = require('http-errors')
const User=require('../Models/userModel')

const userID= async(search,limit,page)=>{
    
   try {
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
    if(!users) throw createHttpError(404,"user not Found");
   
       return{
        message:" this is home page created by Sohan ",
       users,
       pagination : {
        totalPage : Math.ceil(count / limit),
        currentPage: page,
        prevePage: page-1 > 0 ? page-1 : null,
        nextPage: page+1 <=  Math.ceil(count/ limit) ? page+1: null 

       }

       }
    
   } catch (error) {
     throw(error)
   }
}
const findUserId=async (IdleDeadline,options)=>{
    try {
        
    } catch (error) {
        throw error
        
    }
}

module.exports={userID,findUserId}
