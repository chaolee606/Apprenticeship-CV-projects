//CALCULATOR PROGRAM
console.log("hello world!");


let CalcDisplay = document.getElementById("display");

function appendToDisplay(input){
    console.log(input);
    display.value += input;
}


function ClearDisplay(){
    display.value = "";
}


function Calculate(){
      display.value = eval(display.value);
}