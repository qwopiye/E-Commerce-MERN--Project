const { Schema, model } = require("mongoose");

//productName , description,prices, slod,shipping,
// const productSchema = new Schema({
//   name: {
//     type: String,
//     required: [true, "product name is required"],
//     trim: true,
//     unique:true,
//     minlength: [3, " catagory Name must be at least 3 characters"],
//   },
//   slug:{
//      type: String,
//     required: [true, "product slug is required"],
//     lowercase:true,
//     unique:true,
//     minlength: [3, " Slug Name must be at least 3 characters"]
    

//   },
//     description:{
//       type: String,
//     required: [true, "product description is required"],
//     trim:true,
//     minlength: [3, " product Description must be at least 3 characters"],
//     //maxlength: [200, " product Description must be at least 3 characters"]
    

//   },
//     prices:{
//      type: Number,
//     required: [true, "product prices is required"],
//     trim:true,
//     minlength: [3, " product prices must be at least 3 characters"],
//     validate:{
//         validator:(v)=> v>0
//          },
//     messages: (props)=>`${props} is not a valid ,the prices must be geater then 0`
    
//    },
//      quantity:{
//      type: Number,
//     //required: [true, "product quentity is required"],
//     trim:true,
//     minlength: [2, " product quentity must be at least 3 characters"],
//     validate:{
//         validator:(v)=> v>0
//          },
//     messages: (props)=>`${props} is not a valid ,the quentity must be geater then 0`
    
//    },
//      sold:{
//      type: Number,
//     required: [true, "quentity sold is required"],
//     trim:true,
//     default: 0,
//     minlength: [3, " quentity sold must be at least 3 characters"],
//     validate:{
//         validator:(v)=> v>0
//          },
//     messages: (props)=>`${props} is not a valid ,the quentity sold must be geater then 0`
    
//    },
//      shipping:{
//      type: Number,
   
//     trim:true,
//     default:0
  
//    },
//    images:{
//     type:Buffer,
//     contentType:String,
//     require:(true,"the images is requried")
    
//    },
//    catagory:{
//     type:Schema.Types.ObjectId,
//     ref:'catagory',
//     require:true  
//    }
// }, { timestamps: true });

const productSchema = new Schema({
  name: {
    type: String,
    //required: [true, "product name is required"],
    trim: true,
    unique: true,
    minlength: 3
  },

  slug: {
    type: String,
    //required: [true, "product slug is required"],
    lowercase: true,
    unique: true
  },

  description: {
    type: String,
   // required: [true, "product description is required"],
    trim: true,
    minlength: 3
  },

  prices: {
    type: Number,
    //required: [true, "product prices is required"],
    min: 1
  },

  quantity: {
    type: Number,
    min: 0
  },

  sold: {
    type: Number,
    default: 0,
    min: 0
  },

  shipping: {
    type: Number,
    default: 0
  },

  catagory: {
    type: Schema.Types.ObjectId,
    ref: "catagory",
    // required: true
  }
},{ timestamps:true });


const product = model("product", productSchema);

module.exports = product;
