const express = require("express");
const fs = require("fs");


const app = express();


app.use(express.json());


app.use(express.static(__dirname));




// REGISTER

app.post("/system/register",(req,res)=>{


let users=[];


if(fs.existsSync("users.json")){

users = JSON.parse(
fs.readFileSync("users.json","utf8")
);

}



users.push({

username:req.body.username,

phone:req.body.phone,

password:req.body.password,

refCode:req.body.refCode,

date:new Date()

});



fs.writeFileSync(

"users.json",

JSON.stringify(users,null,2)

);



res.json({

status:"success",

message:"Account created successfully"

});


});







// LOGIN


app.post("/system/login",(req,res)=>{


const {phone,password}=req.body;



let users=[];



if(fs.existsSync("users.json")){


users = JSON.parse(
fs.readFileSync("users.json","utf8")
);


}




const user = users.find((u)=>{


return u.phone === phone && u.password === password;


});





if(user){


res.json({

status:"success",

message:"Login successful"

});


}

else{


res.json({

status:"error",

message:"Wrong mobile number or password"

});


}



});







app.listen(3000,()=>{


console.log(
"Server running http://localhost:3000"
);


});