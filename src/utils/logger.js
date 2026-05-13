import { createLogger, format, transports } from 'winston';
import 'winston-daily-rotate-file'


const { combine, timestamp, label, prettyPrint, json } = format;

// file show / save location
const infoTransport = new transports.Console({ // print in console
  level: "info",
  format: combine(label({label: 'info-part'}), json(), timestamp())
})

const errorTransport = new transports.Console({
  level: "error",
  format: combine(label({label: 'error-part'}), json(), timestamp())
})

// setup in file { show log in file }
const infoTransportFile = new transports.File({
  level: 'info',
  filename: 'logs/info.log',
  format: combine(label({label: 'info-label'}, json(), timestamp()))
})

const errorTransportFile = new transports.File({
  level: 'error',
  filename: 'logs/error.log',
  format: combine(label({label: 'error-label'}, json(), timestamp()))
})


// setup in file { show log in file by Date + size + expired }
const errorTransportFile2 = new transports.DailyRotateFile({
  level: 'error',
  filename: 'logs/error-section-%DATE%.log',  // date wise create file
  datePattern: 'YYYY-MM-DD-HH',
  zippedArchive: true,
  maxSize: '20m',
  maxFiles: '15d'
})




// create logger file
export const logger = createLogger({
  level: 'error',

  // where to save
  transports: [
    infoTransport,      // log in console
    errorTransport,
    infoTransportFile,       // log in file
    // errorTransportFile,
    errorTransportFile2
  ],
});