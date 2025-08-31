// switch = can be an efficient replacement to many else idf statements


let testScore = 8 ;
let letterGrade;

switch(true){
   case testScore >= 90:
        letterGrade = 'A';
       break;
   case testScore == 91:
        letterGrade = 'B';
       break;
   default:
       letterGrade = 'F';
}


console.log(letterGrade)