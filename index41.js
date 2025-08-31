// static = keyword that defines properties or methods
//          that belong to a class itself rather than
//          the objects created from that class (class 
//           owns anything static, not the objects)

//une classe (ou class) est une sorte de plan ou de 
// modèle pour créer des objets. Elle permet de définir
//  des propriétés et des méthodes (fonctions) communes
//  à plusieurs objets similaires, facilitant ainsi la
//  programmation orientée objet.

//un constructeur est une fonction spéciale utilisée pour 
// créer et initialiser des objets de manière structurée. 
// On l'appelle généralement une fonction constructeur.

// static est un mot-clé utilisé à l’intérieur des classes
//  pour définir des méthodes et propriétés statiques.
//  Ces méthodes ou propriétés appartiennent directement à
//  la classe elle-même, et non à ses instances 
// (les objets créés à partir de cette classe).

class User {

  static userCount = 0;

  constructor(username){

    this.username= username;
    User.userCount++;

  }
  static getUserCount(){
    console.log(`There are ${User.userCount} users online`);
  }
  sayHello(){
    console.log(`Hello, my username is ${this.username} `);
  }
}

const user1 = new User("Alchimiste");
const user2 = new User("Sniper");
const user3 = new User("Mystique");

user1.sayHello();
User.getUserCount();