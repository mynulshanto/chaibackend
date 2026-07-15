require('dotenv').config();
const express=require("express");
const app=express();



app.get('/',(req,res)=>{
res.end("Hey shanto do not quit");

})
app.listen(process.env.PORT,()=>{

  console.log("hi");
});