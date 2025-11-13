
const app=require('./app');
const mongoDatabase = require('./Config/db');
const { serverPort } = require('./sceret');


app.listen(serverPort,async()=>{
    console.log(`the server is Running at http://localhost:${serverPort}`)
    await mongoDatabase();
});