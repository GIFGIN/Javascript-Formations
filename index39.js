// constructor = special method for defining the 
//               properties and of objects

function Car(make, model, year, color){
    this.make = make,
    this.model = model,
    this.year = year,
    this.color = color
    this.drive = function(){console.log(`you drive the ${this.model}`)}
}

const car1 = new Car("Ford", "Mustang", 2024, "White" );
const car2 = new Car("Toyota", "Camry", 2023, "Black" );
const car3 = new Car("RAM", "Txr", 2022, "Red" );
  
  car1.drive();
  car2.drive();
  car3.drive();
  