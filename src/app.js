import "bootstrap";
import "./style.css";


window.onload = function() {
  //write your code here
  const palos = ["♦", "♥", "♠", "♣"];
  const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
   
  let palo = Math.floor(Math.random() * palos.length)
  let valor = Math.floor(Math.random() * valores.length)
   let valortOP = document.querySelector(".top")
   valortOP.innerHTML = palos[palo]
   let valorBottom = document.querySelector(".bottom")
   valorBottom.innerHTML = palos[palo]
   let valorMedium = document.querySelector(".medium")
   valorMedium.innerHTML = valores[valor]

   if(palos[palo] == "♦" || palos[palo] == "♥"){
    console.log("entro al if")
     valortOP.style.color = "red"
     valorBottom.style.color = "red"
     valorMedium.style.color = "red"
   }
  
};
