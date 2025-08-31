// CALCULATOR PROGRAM

const display = document.getElementById('display');

function appendToDisplay(input){
  display.value += input;
}
function clearDisplay(){
  display.value = '';
}

//eval() est une fonction intégrée en JavaScript 
// (et dans certains autres langages) qui permet 
// d’évaluer du code sous forme de chaîne de caractères.
//  Autrement dit, elle exécute le contenu de la chaîne 
// comme s'il s'agissait de code JavaScript.

function calculate(){
  try{
    display.value = eval(display.value);
  }
  catch(error){
    display.value = 'Error';
  }
}