const{ body}=require('express-validator');



const catagoryRegistration =[
    body('name')
    .trim()
    .notEmpty()
    .withMessage("Catagory is Requried")
    .isLength({min: 3})
    .withMessage("the catagory name have be 3 character"),
    
  
]
module.exports= {catagoryRegistration}

