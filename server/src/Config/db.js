const mongoose=require("mongoose")
const { mongdbUrl } = require("../sceret");
const logger = require("../Controllers/logsControlller");
const { log } = require("winston");


const mongoDatabase=async(option={})=>{
    try {
        await mongoose.connect(mongdbUrl,option);
        logger.log('info','mongodb database is Connection Sucessfully')
        mongoose.connection.on('error',(error)=>{
            logger.log('error',"the mongodb connecction error",error)
        })
        
    } catch (error) {
        logger.log('error',"can not the connet Db", error.toString());
        
    }
};

module.exports=mongoDatabase