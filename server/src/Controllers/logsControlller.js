const {createLogger,format,transports} = require('winston');

const logger = createLogger({
  level: 'info',
  format:format.combine(format.timestamp({format:'YYYY-MM-DD HH: mm:ss'}), format.json()),
//   defaultMeta: { service: 'user-service' },
//   transports: [  new transports.Console({
//     format: format.combine(format.colorize(),format.simple())
//   })],
transports:[
    new transports.File({
        filename: 'src/Logs/info.log',
        label:'info'
    }),
     new transports.File({
        filename: 'src/Logs/error.log',
        label:'error'
    })
]


});

module.exports=logger