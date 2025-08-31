//classList = Element property in javascript used to interact
//            with an elemnt's list of classes (CSS classes)
//            Allows you to make reusable classes for many elements
//            Across your webpage.


// add()
// remove()
// toggle(remove if present , Add if not)
// replace(olclass, newclass)
// contains()




let buttons = document.querySelectorAll(".myButtons");

buttons.forEach(button =>{
    button.classList.add("enabled");
});

buttons.forEach(button =>{
  button.addEventListener("mouseover", event =>{
    event.target.classList.toggle("hover");
  });
});

buttons.forEach(button =>{
  button.addEventListener("mouseout", event =>{
    event.target.classList.toggle("hover");
  });
});

buttons.forEach(button =>{
  button.addEventListener("click", event =>{

    if(event.target.classList.contains("disabled")){
          event.target.textContent += " bien"
    }else{
      event.target.classList.replace("enabled", "disabled");
    }
  });
});




















/*
const myButton = document.getElementById('myButton');

myButton.classList.add("enabled");

myButton.addEventListener("click" , event =>{
    if(event.target.classList.contains("disabled")){
          event.target.textContent += " non";
    }else{
          event.target.classList.replace("enabled", "disabled")
    }
});
*/