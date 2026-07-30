const createError= require('http-errors')
const  mongoose  = require('mongoose');
const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')


const findWithId = require('../serves/findWithId');
const  sucessResponse  = require('./ResponseController');
const User = require('../Models/userModel');
const {  jwtActivatedToken, clienturl, jwtforgatePassword } = require('../sceret');
const {creatwebToken} = require('../helper/jsonwebtoken');
const { runValidator } = require('../validator');
const { userID, findUserId } = require('../serves/createUser');
const { updatePasswordById, forgatePasswordByEmail } = require('../serves/userServes');
const { forgatePassword } = require('../validator/auth');


//const emailNodeMailer = require('../helper/email');

const createUser= async(req,res,next)=>{
    try {
    const search=req.query.search||"";
    const page=Number(req.query.page) || 1;
    const limit=Number(req.query.limit)|| 2;
    const {users,pagination}= await userID(search,limit,page)
    return res.status(200).json({
      statusCode:200,
        message:'the user returned sucessfully',
        payload:{
          users:users,
          pagination:pagination
            
        }
    })
        
    } catch (error) {
        next(error)
        
    }
}


// const getUserById=async(req,res,next)=>{
//     try {
//         const id=req.params.id;
//        const user=await findWithId(User,id,options);
//        if(!user){ throw createError(404,"the user is not found")}
       
//         res.status(200).json({
//         message:"the user not found",
      
//        user,
//      })

        
//     } catch (error) {
//         if(error instanceof mongoose.Error)
//          {
//             next( createError(404,"the Invalid id"))
//             return
//          }
//         next(error)
        
//     }
// };
const getUserById = async (req, res, next) => {
    try {
       
        const id = req.params.id;

        const user = await findWithId(User, id, {});

        if (!user) {
            throw createError(404, "User not found");
        }

        res.status(200).json({
            message: "User found successfully",
            user,
        });

    } catch (error) {

        if (error instanceof mongoose.Error.CastError) {
            return next(createError(400, "Invalid user ID format"));
        }

        next(error);
    }
};

const DeleteUserById = async (req, res, next) => {
  try {
    const paitentId = req.params.id;

   
    const patient = await findWithId(User, paitentId);
    if (!patient) {
      throw createError(404, "patient not found");
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    
    });

  } catch (error) {
    if (error instanceof mongoose.Error) {
      next(createError(400, "Invalid user ID"));
      return;
    }
    next(error);
  }
};




// const ProcessRegister = async (req, res, next) => {
//   try {
//     const  name = req.body;
//     const email=req.body;
//     const password=req.body;
//     const phone=req.body;
//     const address=req.body;

//     const newUser={
//         name,
//         email,
//         password,
//         phone,
//         address
//     }
//the email chacek is exit or not
    //  const emailExit=await User.exists({email : email})
    // if(emailExit){
    //     throw createError(409,'the Email is already exit, please sing in')
    // }

    //create jwt

    // const token=creatwebToken(
    //     {name,email,password,phone,address},jwtActivatedToken,'10m'
    // )
   //
    // const emaildate={
    //     email,
    //     subject:'the emailAuthentication',
    //     html:`
    //       <h1> Hello ${name}</h1>
    //       <p> please click here to <a href=" ${clienturl}/api/user/activate/${token}">Activated your Account </a> </p>
    //     `
    // }



   //emailNodeMailer(emaildate)
 
    // res.json({
    //     //message:`the complete user ${email} Registration process ,please try agin later `,
    //    token
    // })

//     res.status(204).json({
//       success: true,
//       message: "User registered successfully",
//       payload:{newUser}
//     });
//   } catch (error) {
//     next(error);
//   }
// };
// const ProcessRegister = async (req, res, next) => {
//   try {
//     const { name, email, password, phone, address } = req.body;
//     const token=creatwebToken( { name, email, password, phone, address } ,jwtActivatedToken,'10m')
//     const newUser = {
//       name,
//       email,
//       password,
//       phone,
//       address
//     };
//     const userExist=new User.emit({email:email})
//     if(userExist){ throw createError(404,'the email is exist,please login')}

//     res.status(201).json({
//       success: true,
//       message: "User registered successfully",
//       payload: token
//     });

//   } catch (error) {
//     next(error);
//   }
// };
const ProcessRegister = async (req, res, next) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists"
      });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      phone,
      address
    });

    const token = creatwebToken(
      { id: user._id, email: user.email },
      jwtActivatedToken,
      "10m"
    );

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token
    });

  } catch (error) {
    next(error);
  }
};


// const updateUserById= async(req,res,next)=>{
//    try {
//     const userId=req.params.id;
//     const updatOptions={new:true, runValidator,Context:'query'};
//     const upDates={};

//     // if(req.body.name){
//     //   upDates.name=req.body.name
//     // }
//     //  if(req.body.password){
//     //   upDates.password=req.body.password
//     // }
//     //  if(req.body.phone){
//     //   upDates.phone=req.body.phone
//     // }
//     //  if(req.body.address){
//     //   options.address=req.body.address
//     // }
//     for(let key in req.body){
//       if(['name','password','phone','address'].includes(key)){
//         upDates[key]=req.body[key];
//       }
//     }
//     const upDateUsers=await User.findByIdAndUpdate(userId,upDates,updatOptions);
//     if(!upDateUsers){
//       throw createError(404,"Invalid User");
//     }

//     res.json({
//       message:"the user is Updates",
//       upDateUsers
//     })
  
//    } catch (error) {
//     next(error)
    
//    }

// }

const updateUserById = async (req, res, next) => {
  try {
    console.log(req.user)
    const userId = req.params.id;
    const updateOptions = { new: true, runValidators: true, context: 'query' };
    const updates = {};

    for (let key in req.body) {
      if (["name", "password", "phone", "address"].includes(key)) {
        updates[key] = req.body[key];
      }
      else if (["email"].includes(key)) {
        throw createError(404,"Email Cannot be Updated")
      }
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updates, updateOptions);

    if (!updatedUser) {
      throw createError(404, "Invalid User");
    }

    res.json({
      message: "User updated successfully",
      updatedUser
    });

  } catch (error) {
    if(error instanceof mongoose.Error.CastError){
      throw createError(400,'invalid user')
    }
    next(error);
  }
};

// const updatesPassword=(req,res,next)=>{
//   try {
//     const { oldPassword, newPassword, confirmPassword } = req.body;
//     const userId=req.params.id;

//     return res.status(200).json({
//       status:200,
//       message:"the password is Updates",
//        user
//     })
    
//   } catch (error) {
//     next(error);

    
//   }
// }

const updatePassword = async (req, res, next) => {
  try {
    const {email, oldPassword, newPassword, confirmPassword } = req.body;
    const userId = req.params.id;
    const user=await updatePasswordById(userId,email,oldPassword, newPassword, confirmPassword) 

    res.status(200).json({
      success: true,
      message: "Password updated successfully",
      user
    });

  } catch (error) {
    next(error);
  }
};
const forgatePasswords=async(req,res,next)=>{
  try {
    const {email} = req.body;
    const token=await forgatePasswordByEmail(email);

    res.status(200).json({
      success: true,
      message: "forgate password successfully",
      token
    
    });

  } catch (error) {
    next(error);
  }
};

const resetPasswords=async(req,res,next)=>{
  try {
    const {token,password}=req.body;
    const decoded = jwt.verify(token, jwtforgatePassword);
    if(!decoded){
      throw createError(404,"the Expried token")
    }

    const filter={email:decoded.email}
    const update={password:password};
    const option={new:true}
    const updatesUser=await User.findByIdAndUpdate(
      filter,
      update,
      option
    );
    if(!updatesUser){
      throw createError(404,"the password reset Fail")
    }
   

    res.status(200).json({
      success: true,
      message: " reset password successfully",
    
    
    });

  } catch (error) {
    next(error);
  }
};



module.exports={createUser,getUserById,DeleteUserById,ProcessRegister,updateUserById,updatePassword,forgatePasswords,resetPasswords}