// object = A collection of related properties and/or nothods
//          Can represent real world objects (people, products, places)
//          object = {key:value, function()}


const personn1 = {
  firstName: "SpongeBob",
  lastName: "squarepants",
  age: 30,
  isEmployed: true,
  sayHello: function(){console.log("Hello, I'm SpongeBob")},
  eat: function (){console.log("hi ! I'am Spongebob!")},
}

const personn2 = {
  firstName: "Alchimiste",
  lastName: "Aigle",
  age: 25,
  isEmployed: false,
  sayHello:()=>{console.log("Hello, I'm Alchimiste mistique")},
  eat : () => {console.log("Hello, I'm Alchimiste mistique")},
}
personn1.eat()
personn1.sayHello()
personn2.sayHello()
personn2.eat()



