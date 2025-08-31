// this = reference to the object wher THIS is used 
//      (the object depends on the immediate context)
//      person.name = this.name



const personn1= {
  name:"Alchimiste",
  favFood: "hunburgers",
  sayHello: function (){console.log(`je suis ${this.name} nous mangeons un  ${this.favFood}`)},
}
const personn2 = {
  name:"Alchimiste",
  favFood: "hunburgers",
  sayHello: ()=> {console.log(`je suis ${this.name} nous mangeons un  ${this.favFood}`)},
}

personn1.sayHello();
personn2.sayHello();