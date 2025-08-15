const { error } = require('console');
const express= require('express');
const {Worker} = require('worker_threads');
const os = require('os');
console.log('Logical CPU count:', os.cpus().length);
const app = express();

const PORT=process.env.PORT || 3001;

app.get('/non-blocking',(req,res)=>{

    res.status(200).json({msg:"non bloking api/thread called"})
});

app.get('/blocking',(req,res)=>{
    const worker= new Worker('./worker-multithread.js')

    worker.on("message",(data)=>{
        res.status(200).json({data:`the counter value is ${data}`});
    })

    worker.on("error",(error)=>{
        res.status(404).json({data:`error is  ${error}`});
    })

    
});

app.listen(PORT,()=>{console.log(`app running on the port ${PORT}`)});