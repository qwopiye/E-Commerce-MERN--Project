const slugify = require('slugify');
const catagory = require('../Models/catagoryModel');

const catagoryServers = async (name) => {


    
     
     const newCatagory=await catagory.create({
        name:name,
        slug:slugify(name)
     })
     return newCatagory;

};

const getcatagoryServers = async () => {

     return  await catagory.find({}).select('name slug').lean()

};




const handeUpdatecatagory = async (name, slug) => {
  try {
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required"
      });
    }
    const filter = { slug };
    const updates = {
      name,
      slug: slugify(name, { lower: true })
    };
    const option = { new: true };

    const catagoryUpdates = await catagory.findOneAndUpdate(
      filter,
      updates,
      option
    );

    return catagoryUpdates;

  } catch (error) {
    throw error;
  }
};

const catagoryDeleteServers = async (slug) => {

   const result= await catagory.findOneAndDelete({slug})

   return result;

};




module.exports={catagoryServers,getcatagoryServers,handeUpdatecatagory,catagoryDeleteServers}