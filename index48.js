//  sort() = method used sort of array in place.
//           sorts elements as strings in lexicographic 
//           order , not alphabetical
//           lexicographic = (alphabet + numbers + symbols) 
//           as strings

//sort() en JavaScript permet de trier les éléments 
// d’un tableau (array). Par défaut, elle trie les
//  éléments en ordre croissant en utilisant la 
// conversion en chaîne de caractères Unicode, 
// ce qui peut ne pas convenir pour des nombres.

const people = [{name: "Alchimiste" , age : 85},
                {name: "mistique" ,age : 35},
                {name: "bien", age : 30}]

people.sort((a,b) => a.name.localeCompare(b.name));
console.log(people);