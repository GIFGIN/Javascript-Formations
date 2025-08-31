

let loggedIn = true;
let username ;

let password;


while(!loggedIn){
  username = window.prompt("enter the username");
  password = window.prompt("enter the password");
  
  if(username === "myUsername" && password === "myPassword"){
        loggedIn = true;
        console.log("you are logged in!");
  }else{
    console.log("invalid credentials! Please");
  }
}








/*while(!loggedIn){
    username = window.prompt("enter the username");
    password = window.prompt("enter the password");
    
    if(username === "myUsername" && password === "myPassword"){
          loggedIn = true;
          console.log("you are logged in!");
    }else{
      console.log("invalid credentials! Please");
    }
}
console.log(`invalid credentials! Please try again`);*/