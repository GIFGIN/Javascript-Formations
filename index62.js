// ---------Exemple 1 <h1> ----------

// Step 1 create the element

 //const newH1 = document.createElement('h1');
 const newListItem = document.createElement('li');


// Step 2 add attributes/properties

newListItem.textContent = "Alchimiste";
newListItem.id = 'Alchimiste';
newListItem.style.fontWeight = 'bold';
newListItem.style.backgroundColor = 'lightgreen';

/*
newH1.textContent = 'I like piza';
newH1.id = 'myH1'
newH1.style.color = "green";
newH1.style.textAlign = 'center';
*/
// Step 3 append element to dom

//document.body.append(newListItem);
document.getElementById('fruits').append(newListItem);

//const apple = document.getElementById("tomate");
//document.getElementById("fruits").insertBefore(newListItem, apple);

//const listItems = document.querySelectorAll('#fruits li');
//document.getElementById("fruits").insertBefore(newListItem, listItems[0]);


//document.body.append(newH1);
//document.body.prepend(newH1);
//document.getElementById("boxe2").append(newH1);
//document.getElementById("box2").prepend(newH1);

//const box1 = document.getElementById('box1');
//document.body.insertBefore(newH1, box1);

//insertBefore() est une méthode en JavaScript 
// utilisée pour insérer un élément dans le DOM 
// (Document Object Model) avant un autre élément 
// spécifique. Elle permet de manipuler la structure 
// HTML de manière dynamique, en ajoutant de 
// nouveaux éléments à la position souhaitée dans
//  la page web.


//const boxes = document.querySelectorAll('.box');
//document.body.insertBefore(newH1, boxes[2]);



// Remove html element
//document.body.removeChild();
//document.getElementById("boxe2").removeChild(newH1);

document.getElementById('fruits').removeChild(newListItem)