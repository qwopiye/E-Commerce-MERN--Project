
const app=require('./app');
const mongoDatabase = require('./Config/db');
const logger = require('./Controllers/logsControlller');
const { serverPort } = require('./sceret');


app.listen(serverPort,async()=>{
    logger.log('info',`the server is Running at http://localhost:${serverPort}`)
    await mongoDatabase();
});