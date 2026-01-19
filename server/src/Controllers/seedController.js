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
// const User = require('../Models/userModel');
// const data = require('../data');

// const seedUser = async (req, res, next) => {
//   try {
//     await User.deleteMany({});
//     const users = await User.insertMany(data.users);
//     return res.status(200).json(users);
//   } catch (error) {
//     next(error);
//   }
// };

// module.exports = { seedUser };

const User = require("../Models/userModel");
const product=require('../Models/productModel')

const data = require("../data");

const seedUser = async (req, res, next) => {
  try {
    await User.deleteMany({});
    const users = await User.insertMany(data.users);
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};
// const seedProducts = async (req, res, next) => {
//   try {
//     await product.deleteMany({});
//     const products = await product.insertMany(data.product);
//     res.status(200).json({
//       messages:'the product is created Sucessfullly',
//       products
//     });
//   } catch (error) {
//     next(error);
//   }
//}
const seedProducts = async (req, res, next) => {
  try {
    if (!data.products || data.products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No product data found"
      });
    }

    await product.deleteMany({});
    const products = await product.insertMany(data.products);

    res.status(201).json({
      success: true,
      message: "Products created successfully",
      products
    });
  } catch (error) {
    next(error);
  }
};



module.exports = { seedUser,seedProducts };
