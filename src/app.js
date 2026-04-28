const config = require('./config');
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: config.cors.origin,
    credentials: config.cors.credentials,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}))


// Parsing middlewares

app.use(express.json({limit: '10mb' }));
app.use(express.urlencoded({ extended: true ,limit: '10mb'}));


app.use("/",()=>{
    res.json({
        sucess:true
    })
})

export default app;