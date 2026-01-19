


const { Schema, model } = require("mongoose");


const catagorySchema = new Schema({
  name: {
    type: String,
    required: [true, "catagory is required"],
    trim: true,
    unique:true,
    minlength: [3, " catagory Name must be at least 3 characters"],
  },
  slug:{
     type: String,
    required: [true, "Slug is required"],
    lowercase:true,
    unique:true,
    minlength: [3, " Slug Name must be at least 3 characters"]
    

  }

}, { timestamps: true });

const catagory = model("catagory", catagorySchema);

module.exports = catagory;
