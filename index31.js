// forEach() = method used to iterate over the elements
//            of an array and apply a specifield function (calback)
//            to each element .

//             array.forEach(callback)


//La méthode forEach() en JavaScript est une fonction très utile pour 
// itérer sur les éléments d’un tableau. Elle exécute une fonction 
// donnée une fois pour chaque élément du tableau, en lui passant 
// l’élément courant, l’indice de l’élément, et le tableau lui-même
//  en paramètres


/*
let numbers = [1,2,3,4,5];

numbers.forEach(square);
numbers.forEach(display);


function double(element, index, array){
  array[index] = element * 2;
}

function triple(element, index, array) {
  array[index] = element * 3;
}

//En JavaScript, la fonction pow() permet 
// de calculer la puissance d’un nombre. 
// Elle fait partie de l’objet Math et
//  sa syntaxe est :

function square(element, index, array){
   array[index] = Math.pow(element, 3);
}

function display(element){
  console.log(element);
}*/



let fruits = ["apple", "orange", "banana", "couconut"]


fruits.forEach(display);
fruits.forEach(capitalize);


function upperCase(element, index, array){
  array[index] = element.toUpperCase();
}

function lowercase(element, index, array){
  array[index] = element.toLowerCase();
}

function capitalize(element, index, array){
  array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}

function display(element){
  console.log(element);
}




