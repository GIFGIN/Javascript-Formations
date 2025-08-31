// inheritance = allows a new class to inheritance an methods
//                from an existing clqss (parent =>  child)
//                helps with code reusability

//L'héritage en JavaScript est un concept clé de la programmation
//  orientée objet (POO) qui permet à une classe (ou un objet) de
//  hériter des propriétés et méthodes d'une autre classe (ou objet). 
// Cela permet de réutiliser du code et de créer des relations "ist 
// une" entre des objets.

class Animal{
  alive = true;

  eat(){
    console.log(`Thid ${this.name} is eating`);
  }
  sleep(){
    console.log(`This ${this.name} is sleeping`);
  }

}

class Rabbit extends Animal{
    name = "rabbit";

    run(){
      console.log(`This ${this.name} is running`)
    }
}
class Fish extends Animal{
    name = "fish";

    swim(){
      console.log(`This ${this.name} is swiming`)
    }
}
class Hank extends Animal{
    name = "hank";

    fly(){
      console.log(`This ${this.name} is flying`)
    }
}

const rabbit = new Rabbit();
const fish = new Fish();
const hank = new Hank();

console.log(fish.alive);

rabbit.eat();
rabbit.sleep();
rabbit.run();


