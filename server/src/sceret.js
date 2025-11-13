require("dotenv").config()

const serverPort=process.env.SERVER_PORT||3002
const mongdbUrl=process.env.MONGODB_URL||'mongodb://localhost:27017/ceommerceMean'

module.exports={serverPort,mongdbUrl}