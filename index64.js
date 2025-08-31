// eventListener = Listen for specific events to create interactive web page
//                 events:  keydown, keyup
//                 document.addEventListener(event, callback);

const myBox = document.getElementById('myBox');


document.addEventListener("keydown", event => {
  myBox.textContent = "bonjour";
  myBox.style.backgroundColor= "yellow";
});

document.addEventListener("keyup", event => {
 
});