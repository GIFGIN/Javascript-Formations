// string methods = allow 


//charAt() est une méthode en JavaScript 
// qui permet de accéder au caractère situé
//  à une position spécifique dans une
//  chaîne de caractères (string).
//let bien = userName.charAt(3)
//console.log(bien)// h

//indexOf est une méthode utilisée 
// principalement dans la programmation, 
// notamment en JavaScript, pour chercher
//  la position d’un élément ou d’une 
// sous-chaîne dans une chaîne de texte 
// ou un tableau.

//let bien = userName.indexOf('A');
//console.log(bien); // 0


//lastIndexOf() en JavaScript est 
// utilisée pour rechercher la position 
// de la dernière occurrence d'une 
// valeur spécifique dans une chaîne
//  de caractères ou un tableau. Elle 
// renvoie l'indice (la position) de 
// cette occurrence ou -1 si la valeur 
// n'est pas trouvée.

//let bien = userName.lastIndexOf('s')
//console.log(bien)

//length
//console.log(userName.length)

// trim() est une méthode couramment
//  utilisée en programmation pour
//  supprimer les espaces blancs ou
//  d'autres caractères indésirables 
// au début et à la fin d'une chaîne 
// de caractères (string). Elle ne 
// modifie pas le contenu intérieur
//  de la chaîne, seulement ses 
// extrémités

//let bien = userName.trim()
//console.log(bien)

//La méthode .toUpperCase() est une 
// fonction en JavaScript qui convertit 
// tous les caractères d'une chaîne de 
// caractères en lettres majuscules. 
// Elle ne modifie pas la chaîne d'origine
//  mais retourne une nouvelle chaîne avec 
// tous les caractères en majuscules

//let bien = userName.toUpperCase()
//console.log(bien)


//.toLowerCase() est une méthode en JavaScript
//  qui permet de convertir une chaîne de 
// caractères (string) en version minuscules. 
// Elle ne modifie pas la chaîne originale,
//  mais renvoie une nouvelle chaîne tout en 
// étant en minuscules.

//let bien = userName.toLowerCase();
//console.log(bien)

// .repeat() en JavaScript est une fonction
//  utilisée pour créer une nouvelle chaîne 
// de caractères qui répète la chaîne d'origine 
// un certain nombre de fois.

//let bien = userName.repeat(2)
//console.log(bien)

// .startsWith() en JavaScript permet de 
// vérifier si une chaîne de caractères 
// (une string) commence par un certain 
// préfixe. Elle renvoie true si la chaîne 
// commence par le texte spécifié, sinon
//  elle renvoie false.

//let userName = "Alchimiste";

//let bien = userName.startsWith('Alchmiste');

//if(bien){
//  console.log("bien ")
//}else{
  //console.log("mal")
//}

 //.endsWith() en JavaScript est une 
 //fonction utilisée pour vérifier si
//une chaîne de caractères (string)
//  se termine par une sous-chaîne 
// spécifique.

//let userName = "Alchimiste";

//let bien = userName.endsWith('iste');
//console.log(bien)


//.includes() en JavaScript est une fonction 
//très pratique pour vérifier si une chaîne de
//caractères ou un tableau contient un élément
//  spécifique. Je vais vous expliquer en français
//  son fonctionnement pour les deux cas principaux.
/*
let userName = "Alchimiste";

let bien = userName.includes("");

if(bien){
  console.log("bien ")
}else{
  console.log("mal")
}*/


 //replaceAll() est une fonction en 
 // JavaScript (ainsi que dans certains 
 // autres langages de programmation) qui
 //  permet de remplacer toutes les 
 // occurrences d'une chaîne de caractères 
 // ou d'une expression régulière dans 
 // une autre chaîne par une nouvelle 
 // chaîne. En français, on peut l'expliquer
 //  ainsi 

/*let phoneNumber = "123-456-7890";

phoneNumber = phoneNumber.replaceAll("-", " * " );

console.log(phoneNumber)*/

//.padStart() permet de compléter une chaîne
//  de caractères (string) en lui ajoutant 
// des caractères au début, jusqu'à atteindre 
// une longueur spécifiée.

let phoneNumber = "123-456-7890";

phoneNumber = phoneNumber.padStart("", "0");

console.log(phoneNumber)
