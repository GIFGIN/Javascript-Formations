

let PI = 3.1495654;
let radius;
let circonference;



document.getElementById("mySubmit").onclick = function () {
  radius=document.getElementById("myText").value,
  radius = Number(radius);
  circonference = 2 * PI * radius;
  document.getElementById("myH3").textContent = circonference + "cm"
}



