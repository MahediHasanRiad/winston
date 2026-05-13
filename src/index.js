import express from 'express'
import dotenv from 'dotenv'
import { logger } from './utils/logger.js'
import createError from 'http-errors'


const app = express()
dotenv.config({})


// middleware
app.use(express.urlencoded({extended: true}))
app.use(express.json())


// router
app.get('/', (req, res) => {
    const {name} = req.body
    if(!name){
        throw createError(400, 'name are required !!!')
    }


    return res.status(200).json({Data: name})
})


// global error handler
app.use((error, req, res, next) => {
    const errorObj = {
        message: error.message || 'something went wrong',
        status: error.status || 500
    }
    logger.error(JSON.stringify(errorObj))
    res.status(errorObj.status).json(errorObj)
})



app.listen(3000, () => {
    console.log('server is on...')
})