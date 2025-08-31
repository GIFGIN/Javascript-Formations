//super = Keyword is used in classes to call the 
//         constructor or access the  (properties 
//         and methods of a parent (superclass)
//          this = this object
//          super = the parent.

class Animal {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    move(speed){
      console.log(`The ${this.name} moves at speed of ${speed}mph`)
    }
}class Rabbit extends Animal{

  constructor(name, age, runSpeed){
        super(name, age);
        this.runSpeed = runSpeed;
  }
  run(){
    console.log(`This ${this.name} can run`);
    super.move(this.runSpeed);
  }

}class Fish extends Animal{

  constructor(name, age, swimSpeed){
        super(name, age);
        this.swimSpeed = swimSpeed;
  }
  swim(){
    console.log(`This ${this.name} can swim`)
  }
}class Hawk extends Animal{
   
  constructor(name, age, flySpeed){
        super(name, age);
        this.flySpeed = flySpeed;
  }
  fly(){
    console.log(`This ${this.name} can fly`)
  }
}

  const rabbit = new Rabbit("Rabbit", 2, 30);
  const fish = new Fish("Fish", 1, 20);
  const hawk = new Hawk("Hawk", 3, 40);


 rabbit.run();
 fish.swim()
 hawk.fly(); 
 
 

