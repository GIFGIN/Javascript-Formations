// digital clock program

function updateClock(){

  const now = new Date();
  let hours = now.getHours().toString().padStart(2, 0);
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours  % 12 || 12;
  hours = hours.toString().padStart(2, 0);

  const minutes = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${hours} : ${minutes} : ${seconds}`
  document.getElementById("clock").textContent = timeString;

}
//toString() est une méthode qui permet de convertir 
// un objet en une représentation sous forme de chaîne
//  de caractères (texte). Elle est souvent utilisée 
// pour afficher les données d’un objet, ou pour 
// transformer un objet en une forme lisible.

// padStart() est une méthode en JavaScript qui 
// permet de compléter une chaîne de caractères 
// (string) en ajoutant des caractères (par défaut 
// des espaces) au début de cette chaîne, jusqu'à 
// ce qu'elle atteigne une longueur spécifiée.

updateClock();
setInterval(updateClock, 1000);