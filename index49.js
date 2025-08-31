// Le "shuffle" d'un tableau consiste à réorganiser 
// aléatoirement les éléments qui le composent. 
// L'objectif est d'obtenir une nouvelle disposition
//  dans laquelle chaque élément est placé de façon 
// aléatoire, de sorte qu'il n'y ait pas de motif ou
//  d'ordre spécifique

// Fisher-Yates algorithm

const cards = ['A',2,3,5,6,7,8,9,10,'J', 'Q','K'];
/*
cards.sort(()=> Math.random() - 0.5);
*/
shuffle(cards);

console.log(cards);

function shuffle(array){
    for(let i = array.length -1 ; i > 0 ; i--){
        const random = Math.floor(Math.random() * (i + 1));

        [array[i], array[random]] = [array[random], array[i]]
        
    }
}