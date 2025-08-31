//Qu'est-ce que le DOM ?

//Le DOM (Document Object Model, ou Modèle d'Objet 
// du Document en français) est une interface de 
// programmation qui permet aux langages comme 
// JavaScript d'interagir avec la structure d'une 
// page web.

// Qu'est-ce qu'il représente ?

// Le DOM représente la page web comme une structure 
// hiérarchique d'objets, où chaque élément HTML, 
// chaque attribut et chaque texte est un objet que
//  l'on peut manipuler dynamiquement.

// Fonctionnement du DOM

// Structure arborescente : La page HTML est transformée 
// un arbre où chaque balise, commentée ou texte est 
// une branche ou une feuille.

// Manipulation dynamique : Grâce au DOM, on peut ajouter
// , supprimer ou modifier des éléments de la page sans 
// devoir la recharger.

// DOM = DOCUMENT OBJECT MODEL
//       Object{} that represents the page you see in the web browser
//       and provides you with an API to interavt with it.
//       web browser constructs the DOM when it loads an HTML document,
//        and strucrures all the elements in a tree-like representation
//       javascript can access the DOM to dynamically
//       change the content, structure , and style of a web page

const username = ""
const welcomeMsg = document.getElementById('welcome-msg');
welcomeMsg.textContent += username === "" ? ` Mystique` : username;

console.dir(document);