// nested objects  =  objects inside of other objects.
//                    Allows you to reprent more complex data sturctures
//                    child object is enclosed by a parent Object

//                    person{ Address{}, ContactInfo{} }
//                    shoppingCart{ keyboard{}, Mouse{} , Monitor{} }


// objet imbriqué est un objet qui contient un ou plusieurs 
// autres objets en tant que propriétés. En d'autres termes, 
// c’est un objet à l’intérieur d’un autre objet.

/*
const person = {
  fullName : "Alchimiste",
  age : 30,
  isStudent: true,
  hobbies: ["karate", "jellyfishing", "cooking"],
  address:{
    street: "124 conch st.",
    city: "libreville",
    country: 'gabon'
  }
}

for(const property in person.address){
  console.log(person.address[property])
}
*/
class Person{

  constructor(name,age, ...address){
        this.name = name ;
        this.age = age ;
        this.address = new Address(...address);
  }
}

class Address{

  constructor(street,city,country ){
        this.street = street;
        this.city = city;
        this.country = country;
  }
}

const person1 = new Person("Alchimiste", 30, "124 counch St .", 
                                              "bikini bottom", 
                                              "int. walker");

const person2 = new Person("Aigle", 32, "124 counch St2 .", 
                                              "bikini bottom2", 
                                              "int. walker2");

const person3 = new Person("Mystique", 385, "124 counch St3 .", 
                                              "bikini bottom3", 
                                              "int. walker3");
console.log(person1.address.city)