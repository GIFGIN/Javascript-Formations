// callback = a functionthat is passed as an argument
//       to another function


//          used to handle asynchronous opertions 

// 1 . reading a fille 
// 2.  Network requets
// 3. interacting with databases


// "Hey , when you're donne , call this next."

//Une fonction callback est une fonction que l'on 
// passe en argument à une autre fonction, pour que 
// cette dernière l'appelle (la "rappelle") plus tard, 
// souvent après avoir terminé une tâche .


sum(displayPage, 1, 3)

function sum(callback, x, y){
  let result = x + y;
  callback(result);
}


function displayConsole(result){
  console.log(result)
}

function displayPage(result){
 document.getElementById("myH1").textContent = result
}


//La fonction setTimeout() en JavaScript permet 
// d'exécuter une fonction ou un morceau de code 
// après un délai spécifié, mesuré en millisecondes.



