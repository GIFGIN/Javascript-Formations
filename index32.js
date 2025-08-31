/// .map() = accepts a callbaxk and applies that function
//          to each element of an array, then return a new array;


//.map() est une méthode d’un tableau qui permet de créer un nouveau
//  tableau en appliquant une fonction à chaque élément de l’ancien 
// tableau. Elle ne modifie pas le tableau d’origine, mais retourne 
// un nouveau tableau contenant les résultats de cette fonction

/*
const students = ["Spongebob", "patrick", "Squidward", "Sandy", "Mr.Krabs"];
const studentsUpper = students.map(upperCase);
const studentsLower = students.map(lowerCase);

console.log(studentsUpper);
console.log(studentsLower);

function upperCase(element){
  return element.toUpperCase();
}

function lowerCase(element){
  return element.toLowerCase();
}*/


const dates  = ["2024-1-10", "2025-2-26", "2026-3-27"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);


function formatDates(element){
  const parts = element.split("-");
  return `${parts[1]}/${parts[2]}/${parts[0]}`;
}