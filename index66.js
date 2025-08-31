// NodeListe = Static collection of HTML elements by (id, class, element)
//             Can be created by using querySelectorAll()
//             similar to an array , but ne (map , filter, reduce) 
//             NodeList won't update to automatically reflet changes
let buttons = document.querySelectorAll(".myButtons");

// ADD HTML /CSS PROPERTIES 
/*
buttons.forEach(button => {
   button.style.backgroundColor = 'green';
   button.textContent += "click Me";
});
*/

// CLICK event listerner
/*
buttons.forEach(button => {
   button.addEventListener("click", event =>{
          event.target.style.backgroundColor = "tomato";
   });

})
*/

// MOUSEOVER + MOUSEOUT EVENT listener
/*
buttons.forEach(button =>{
  button.addEventListener("mouseover", event =>{
    event.target.style.backgroundColor = 'hsl(205, 100%, 40%)';
  });
});

buttons.forEach(button =>{
  button.addEventListener("mouseout", event =>{
    event.target.style.backgroundColor = 'hsl(205, 100%, 60%)';
  });
});*/


//ADD AN ELEMENT
/*
const newButton = document.createElement('button');//STEP 1 

newButton.textContent = 'button 5' //STEP 2 
newButton.classList = "myButtons"; 
document.body.appendChild(newButton);//STEP 3

buttons = document.querySelectorAll('.myButtons');

console.log(buttons);
*/

// REMOVE AN ELEMENT

buttons.forEach(button => {
  button.addEventListener("click", event => {
    event.target.remove();
    buttons = ducument.querySelectorAll(".myButtons");
    console.log(buttons);
  });
});

