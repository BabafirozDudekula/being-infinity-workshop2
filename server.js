const express = require("express") 
const app=express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());    
 var users = [
    {
        "id":1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
      },
      {
        "id":2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
]
app.get("/api/users",function(req,res){
  if(users.length==0){
    res.status(200).json({
      "message" : "0 users found"
    })
  }
  res.status(200).json(users);
});


function findIndex(id)
{
    for(var i=0;i<users.length;i++)
    {
        if(users[i].id==id)
        {
            return i;
        }
    }
    return -1;
}

app.get("/api/users/:id",function(req,res){
    // :id used to make the dynamic search 
  var id  = Number(req.params.id);
  var index  = findIndex(id);
  if(index == -1)
  {
    res.status(400).json({"message":"User not founud"});
  }
  res.status(200).json(users[index]);
});


var newId=3;
app.post("/api/users",function(req,res){
  const newUser = {
    "id" : newId++,
    "name" : req.body.name,
    "gender" : req.body.gender,
    "image" : req.body.image
  }
  users.push(newUser);
  return res.status(201).json({
    "message" : "Users Created Succesfully",
    newUser
  })
})

 app.listen(port, function(){
    console.log("server is running on : http://localhost:" + port);
 })