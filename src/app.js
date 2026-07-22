import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  const palos = ["♦", "♥", "♠", "♣"];
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
   
  let palo = Math.floor(Math.random() * palos.length)
  let valor = Math.floor(Math.random() * valores.length)
   let valortOP = document.querySelector(".top")
   valortOP.innerHTML = palos[palo]
   valorBotton = document.querySelector(".botton")
   valorBotton.innerHTML = palos[palo]

   if(palos[palo] == "♦" || palos[palo] == "♥"){
     palos[palo].style.color = "red"
   }
  
};
