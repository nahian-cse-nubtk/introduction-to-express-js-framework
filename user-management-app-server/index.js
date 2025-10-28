const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("server is avilable");
})

const users =[
    { id: 1, name: "Shaikh Al Nahian",email: "sheikhalnahian@gmail.com"},
    {id: 2, name: "Khalid Hasan", email: "khalid.hasan@gmail.com"},
    {id: 3, name: "Dipankar Paul", email: "dipankar.paul@gmail.com"}
]

app.get('/users',(req,res)=>{
    res.send(users);
})

app.post('/users',(req,res)=>{
    //console.log("post method is called",req.body);
    const newUser=req.body;
    newUser.id = users.length+1;
    users.push(newUser);
    res.send(users);
})



const port = process.env.PORT||3000;
app.listen(port,()=>{
    console.log(`The port is running at ${port}`);
})
