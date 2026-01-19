const createError= require('http-errors')
const  slugify  = require('slugify');
const product=require('../Models/productModel')



const findWithId = require('../serves/findWithId');
const { products } = require('../data');


const productRegister = async (req, res, next) => {
  try {
  
    const { name, description, prices, quantity, shipping, catagory } = req.body;
    console.log(req.body);

    // if (!name || ! prices || !catagory) {
    //   throw createError(400, "Name, prices and category are required");
    // }

    const productExist = await product.exists({ name });
    if (productExist) {
      throw createError(409, "Product already exists");
    }

    const newProducts = await product.create({
      name,
      slug: slugify(name),
      description,
      prices,
      quantity,
      shipping,
      catagory
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      payload: newProducts
    });

  } catch (error) {
    next(error);
  }
};
 
const getAllProducts = async (req, res, next) => {
  try {
    const search=req.query.search||"";
    const page=parseInt(req.query.page)||1;
    const limit=parseInt(req.query.limit)||5;

     const searchRegExp= new RegExp(".*" + search + ".*", 'i')

    const filtter={
      
        $or:[
            {name:{$regex : searchRegExp}},
            // {email:{$regex : searchRegExp}},
            // {phone:{$regex : searchRegExp}}
        ],
    }
    
    const products=await product.find(filtter)

    res.status(201).json({
      success: true,
      message: "product create successfully",
      payload:products
    });

  } catch (error) {
    next(error);
  }
};
 
const getSingleProducts = async (req, res, next) => {
  try {
     const {slug}=req.params;

    const onrProducts=await product.find({slug})

    res.status(201).json({
      success: true,
      message: "product create successfully",
      payload:onrProducts
    });

  } catch (error) {
    next(error);
  }
};
const updateProduct = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const cleanSlug = slug.trim(); // remove extra spaces
    const updateOptions = { new: true, runValidators: true, context: 'query' };

    const updates = {};
    const updateFill = ['name', 'description', 'prices', 'quantity', 'shipping', 'category']; // correct spelling

    for (let key in req.body) {
      if (updateFill.includes(key)) {
        // sanitize values
        updates[key] = typeof req.body[key] === "string" ? req.body[key].trim().replace(/"/g, "") : req.body[key];
      }
    }

    const updatedProduct = await product.findOneAndUpdate(
      { slug: cleanSlug },
      updates,
      updateOptions
    );

    if (!updatedProduct) {
      throw createError(404, "Invalid product");
    }

    res.json({
      message: "Product updated successfully",
      updatedProduct
    });

  } catch (error) {
    next(error);
  }
};


const deleteSingleProducts = async (req, res, next) => {
  try {
    console.log("PARAMS:", req.params);  // 🔥
    const { slug } = req.params;
    console.log("SLUG:", slug);          // 🔥

    const oneProducts = await product.findOneAndDelete({ slug });

    if (!oneProducts) {
      throw createError(404, "The product does not delete");
    }

    res.status(200).json({
      success: true,
      message: "product delete successfully",
    });

  } catch (error) {
    next(error);
  }
};

module.exports={productRegister,getAllProducts,getSingleProducts,deleteSingleProducts,updateProduct}