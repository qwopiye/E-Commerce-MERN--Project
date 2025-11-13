// const User=require('../Models/userModel')
// const data=require('../data')


// const seedUser= async (req,res,next)=>{
//     try {
//         //delete existing user
//       await User.deleteMany({});
//       //insert new user
//       const users= await User.insertMany(data.users)

//       return res.status(200).json(users)
        
//     } catch (error) {
//         next(error)
        
//     }
// }

// module.exports={seedUser}
const User = require('../Models/userModel');
const data = require('../data');

const seedUser = async (req, res, next) => {
  try {
    await User.deleteMany({});
    const users = await User.insertMany(data.users);
    return res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

module.exports = { seedUser };

