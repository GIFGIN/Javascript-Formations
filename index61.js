// DOM Navigation = The process of navigating through the structure
//                  of an HTML document using JavaScript.


// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children


// ------- firstElementChild ----------
/*

const element = document.getElementById("fruits3");
const firstChild = element.firstElementChild;
firstChild.style.backgroundColor = 'yellow';


const ulElements = document.querySelectorAll("ul");
ulElements.forEach(ulElement =>{
  const firstChild = ulElement.firstElementChild;
  firstChild.style.backgroundColor = 'yellow'

});
*/

// ----------- lastElementChild -----------

/*
const ulElements = document.querySelectorAll('ul');

ulElements.forEach(ulElement => {
  const lastChild = ulElement.lastElementChild;
  lastChild.style.backgroundColor = 'yellow'
});
*/

//-------  nextElementSibling  --------

/*
const ulElements = document.getElementById('fruits2');
  const nextSibling = ulElements.nextElementSibling;
  nextSibling.style.backgroundColor= 'yellow'*/

// --------- previousElementSibling ----------
/*
const element = document.getElementById("fruits2");
const prevent = element.previousElementSibling;
prevent.style.backgroundColor = "yellow";
*/
// --------- parentElement ---------
/*
const element = document.getElementsById('fruits2');
const prer = element.parentElement;
prer.style.backgroundColor = 'yellow';
*/

// --------- children ---------
const element = document.getElementById('fruits2');
const children = element.children;


children[1].style.backgroundColor ='yellow'
