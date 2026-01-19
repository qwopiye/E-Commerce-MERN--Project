const slugify = require('slugify');
const catagory = require('../Models/catagoryModel');
const { catagoryServers ,handeUpdatecatagory, catagoryDeleteServers} = require('../serves/createCatagory');


const handelcatagoryRegister = async (req, res, next) => {
  try {
     const { name } = req.body;
 
    const newCatagory=await catagoryServers(name);
    res.status(201).json({
      success: true,
      message: "catagoryregistered successfully",
      newCatagory
     
    });

  } catch (error) {
    next(error);
  }
};
const handegetcatagoryRegister = async (req, res, next) => {
  try {
    
 
    const newCatagory=await catagoryServers()
    res.status(201).json({
      success: true,
      message: " get catagory successfully",
      newCatagory
     
    });

  } catch (error) {
    next(error);
  }
};

// const handelUpdateCatagory = async (req, res, next) => {
//   try {
//      const { name } = req.body;
//      const {slug}=req.params;

//      const updatesCatagory=await handelUpdateCatagory(name,slug);
//      if(!updatesCatagory){
//         throw createHttpError(404,"the catagory did not found")
         
//      }
 
    
//     res.status(201).json({
//       success: true,
//       message: "catagory update successfully",
//       updatesCatagory
     
//     });

//   } catch (error) {
//     throw error ;
//   }
// };
const handeUpdateCatagory = async (req, res, next) => {
  try {
    const { name } = req.body;
    const { slug } = req.params;

   

    const updatedCatagory = await handeUpdatecatagory(name, slug);

    if (!updatedCatagory) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      updatedCatagory
    });

  } catch (error) {
    next(error);
  }
};
const handeDeleteCatagory = async (req, res, next) => {
  try {
 
    const { slug } = req.params;

   

    const results = await catagoryDeleteServers( slug);

    if (!results) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Category delete successfully",
    
    });

  } catch (error) {
    next(error);
  }
};

module.exports={handelcatagoryRegister,handegetcatagoryRegister,handeUpdateCatagory,handeDeleteCatagory}