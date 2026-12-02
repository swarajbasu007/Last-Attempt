//console.log("hey bro");
// now write script in .json package, start index.js
// now installing express
//express is web framework
//
require('dotenv').config() // NOW PROCESS.ENV HAS all the value from .env
const express = require('express');
const app = express(); // creates an express application, a top level function
const port = 3000;
// app . se bohot kuch kar sakte he, / is homeroute

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/twitter',(req,res)=>{
res.send("hitesh.com")
});
app.get('/login',(req,res)=>{
    res.send('<h1>Please Login karo</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});

// code sandbox sab environ ment dedega, github code spaces sab de denge\\\\\\\\\\stack blitz sab node js js environment de deta he

