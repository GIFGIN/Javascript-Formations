//Date objects = Objects that contain values that represent dates an times 
//                These date objexts can be changed and formtted


//Date (year, month, day, hour, minute, second, ms)
/*

const date = new Date();

const year = date.getFullYear();
const month = date.getMonth() + 1;
const day = date.getDate();
const hour = date.getHours();
const minute = date.getMinutes();
const second = date.getSeconds();
const dayOfWeek = date.getDay();


 console.log(year);
 console.log(month);
 console.log(day);
 console.log(hour);
 console.log(minute);
 console.log(second);
 console.log(dayOfWeek);
*/
/*
const date = new Date();

date.setFullYear(2024);
date.setMonth(0);
date.setDate(1);
date.setHours(2);
date.setSeconds(4);
date.setMinutes(50);
date.setSeconds(25)

console.log(date);
*/

const date1 = new Date(2025-12-31);
const date2 = new Date(2025-01-31);

if(date2 < date1){
    console.log("HAPPY NEW YEAR! ");
}else{
  console.log("HAPPY");
}