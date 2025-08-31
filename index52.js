//setTimeout() = function in javascript that allows you to schedule
//               the execution of a functions after an amount of time (millisecondes)
//               times are approximate (varies based on the wokload of the javascript runtime env.)


//               setTimeout(callback, delay);


// setTimeout(callback, delay);
// clearTimeout(timeoutId) = can cancel a timeout before in triggers

let timeoutId;

function startTimer(){
  timeoutId = setTimeout(() => window.alert("hello"), 3000);
  console.log("STARTER")
}

function clearTimer(){
      clearTimeout(timeoutId);
      console.log("CLEARED");
}

