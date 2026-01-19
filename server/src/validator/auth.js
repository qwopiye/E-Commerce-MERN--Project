const{ body}=require('express-validator');

//registration validator

const validateUserRegistration =[
    body('name')
    .trim()
    .notEmpty()
    .withMessage("name is Requried")
    .isLength({min: 3, max: 31})
    .withMessage("the name have be 3-31 character"),
    body('email')
    .trim()
    .notEmpty()
    .withMessage("email is Requried")
    .isEmail()
    .withMessage("the name have be 3-31 character"),
   body('password')
  .trim()
  .notEmpty()
  .withMessage("Password is required")
  .isLength({ min: 6 })
  .withMessage("Password must be at least 6 characters")
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
  .withMessage(
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),

    body('phone')
    .trim()
    .notEmpty()
    .withMessage("phone is Requried")
    .isLength({min: 11})
    .withMessage("the phone have be 11 character"),
     body('address')
    .trim()
    .notEmpty()
    .withMessage("address is Requried")
    .isLength({min: 3})
    .withMessage("the address have be 3 character"),
]
const forgatePassword=[
     body('email')
    .trim()
    .notEmpty()
    .withMessage("email is Requried")
    .isEmail()
    .withMessage("the name have be 3-31 character"),

]
const validateresetPasswords=[
     body('token')
    .trim()
    .notEmpty()
    .withMessage("token is Requried"),
 

   body('password')
  .trim()
  .notEmpty()
  .withMessage("Password is required")
  .isLength({ min: 6 })
  .withMessage("Password must be at least 6 characters")
  .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/)
  .withMessage(
    "Password must contain at least one uppercase letter, one lowercase letter, and one number"
  )

    
]

module.exports={validateUserRegistration,forgatePassword,validateresetPasswords}