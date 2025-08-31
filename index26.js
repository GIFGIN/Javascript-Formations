// spread upertor = ...allows an iterable souch as an
//                  array  or string to be expanded
//                  into seperate elements
//                  (unpacks the elements)

//Math.max() prend un nombre quelconque
//  d’arguments et retourne le plus grand.


//.join() fonctionne de manière similaire à
//  Python, mais appliquée aux tableaux 
// (Array). Elle permet de combiner tous les 
// éléments d’un tableau en une seule chaîne
//  de caractères, en insérant un séparateur
//  entre chaque élément

/*
let username = "Alchimiste"
let letters = [...username].join("")



console.log(letters)*/


let fruits = ["apple", "orange", "banana"];
let vegetables =["carte", "bien ", "tomates"];

let Foods = [...fruits,...vegetables, "eggs" , "milk"];

console.log(Foods);