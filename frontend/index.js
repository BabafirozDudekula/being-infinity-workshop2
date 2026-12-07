const users=[{
    "name":"john doe",
    "image":"john.png",
    "gender":"Male"},{
     "name":"jane doe",
    "image":"jane.png",
    "gender":"female"
}]
var curid=0;
function toggleUser(){
    if(curid==0) curid=1;
    else curid=0;
    const userName=document.getElementById("user-name");
    userName.innerText=users[curid].name;
    const userIamge=document.getElementById("user-image");
    userIamge.src=users[curid].image;
    const userGender=document.getElementById("user-gender");
    userGender.innerText=users[curid].gender;

}
function randomUser(){
    // https://randomuser.me/api
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        // console.log(data);
        const userGender=document.getElementById("user-gender");
        userGender.innerText=data.results[0].gender;
        const userName=document.getElementById("user-name");
        userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        const userImage=document.getElementById("user-image");
        userImage.src=data.results[0].picture.medium;
    })
    
}