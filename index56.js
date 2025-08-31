// synchronous = Executes line by line consecutively in a sequential manner
//               Code that for an operation to complete.
// synchronous (synchrone) fait référence à une exécution 
// série ou bloquante des opérations, où chaque instruction doit être exécutée 
// une à la fois, dans l’ordre, avec le programme qui attend que chaque tâche 
// soit terminée avant de passer à la suivante.


// asynchronous = Aloow multiple operations to be performed concureently without waiting
//               Doesn't block the execution flow and allows the program to continue
//               (I/O operations, network requests, fetching data)
//                Handled with: Callbacks, promises, Async/Await
//  asynchronie permet d'exécuter des opérations sans
//  bloquer le reste du programme. C’est particulièrement utile pour gérer
//  des tâches longues comme les requêtes réseaux, la lecture de fichiers,
//  ou les temporisations.


function func1(Callback){
  setTimeout(() => {console.log("Task 1")
                        Callback()}, 3000);
}


function func2(){
  console.log("Task 2");
  console.log("Task 3");
  console.log("Task 4");
}
func1(func2);



