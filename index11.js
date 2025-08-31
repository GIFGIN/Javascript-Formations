// .checked = property  that determines the checked state of 
// an Html checkbox or radio button element

const myCkeckbox = document.getElementById("myCkeckbox");
const visaBtn = document.getElementById("visaBtn"); 
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){

if(myCkeckbox.checked){
    subResult.textContent =  `you are subscribed`;

}else{
    subResult.textContent = `you are HOT subscribed`;
}

if(visaBtn.checked){
  paymentResult.textContent = `payment method is visa`;

}else if(masterCardBtn.checked){
    paymentResult.textContent = `you are payint with MasterCard`;

}else if(payPalBtn.checked){
     paymentResult.textContent = `you are payint with PayPal`;
}else{
      paymentResult.textContent = `you must select a payment type`;
}


}