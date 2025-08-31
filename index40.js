//class = (ES6 feature) provides a more structured 
//          and cleanner way to work with objects 
//          compared to  trditional constructor 
//          functions ex. static keyword, encapsulation,
//          inheritance, polymorphism, etc.


class Product{
   constructor(name, price){
    this.name = name;
    this.price = price;
   }
   displayProduct(){
    console.log(`Produit: $${this.name}`);
    console.log(`Price: $${this.price.toFixed(2)}`);
   }
   calculeTotal(salesTax){
      return this.price + (this.price * salesTax);
   }
}
const salesTax = 0.56;

const produit1 = new Product("lazer", 999);
const produit2 = new Product("Asus", 250);

produit2.displayProduct();


const total = produit2.calculeTotal(salesTax);
console.log(`Total price (with tax): $${total.toFixed(2)}`);
