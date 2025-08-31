//element selectors = Methods used target and manipulate HTML elements
//                    They allow you to select one or multiole HTML elements
//                     from the DOM (document Object Model)


// 1. document.getElementById('') // ELEMENT OR NULL
// 2. document.getElementsByClassName('') // HTML COLLECTION
// 3. document.getElementsByTagName('') //  HTML COLLECTION
// 4. document.querySelector('')      // ELEMNT OR NULL
// 5. document.querySelectorAll('')   // MODELIST




//getElementById() est une fonction en JavaScript qui
//  permet de rechercher et de récupérer un élément 
// HTML dans une page web en utilisant son attribut id.


//getElementsByClassName() permet de rechercher et de 
// récupérer tous les éléments HTML d'une page qui 
// possèdent une ou plusieurs classes spécifiques. 
// Elle retourne une collection dynamique d’éléments 
// (HTMLCollection).


//getElementsByTagName() permet de rechercher et de 
// récupérer tous les éléments HTML d'une page ayant 
// un nom de balise spécifique. Elle retourne une 
// collection dynamique (HTMLCollection) de tous ces 
// éléments.



//querySelector() permet de rechercher et de récupérer 
// le premier élément HTML qui correspond à un sélecteur 
// CSS spécifique dans le document. Elle est très flexible 
// grâce à la syntaxe des sélecteurs CSS.


//querySelectorAll() permet de rechercher et de récupérer 
// tous les éléments HTML d’un document qui correspondent 
// à un sélecteur CSS spécifique. Elle retourne une NodeList
// contenant tous ces éléments.


const fruits = document.querySelector("li");

fruits.forEach(fruit =>{
  fruit.style .backgroundColor='yellow'
});

