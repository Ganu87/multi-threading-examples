const express= require('express');

const app = express();

const PORT=process.env.PORT || 3001;

app.get('/non-blocking',(req,res)=>{

    res.status(200).json({msg:"non bloking api/thread called"})
});

app.get('/blocking',(req,res)=>{
    let counter=0;
    for (let index = 0; index < 20_000_000_000; index++) {
        counter++;
        
    }
    res.status(200).json({msg:`counter is ${counter}`});
});

app.listen(PORT,()=>{console.log(`app running on the port ${PORT}`)});