// const { seedUser } = require("../Controllers/seedController");

// const seedRouter=require("express").Router();


// seedRouter.get("/users",seedUser)



// module.exports=seedRouter
const express = require("express");
const { seedUser, seedProducts } = require("../Controllers/seedController");

const seedRouter = express.Router();

seedRouter.get("/users", seedUser);
seedRouter.get("/products", seedProducts);

module.exports = seedRouter;
