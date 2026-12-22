


function calculate() {
     let adulttickets = parseInt(document.getElementById("num1").value);
     let childtickets = parseInt(document.getElementById("num2").value);

     let adultprice = document.getElementById("num3").value;
     adultprice = parseFloat(adultprice.slice(1));

     let childprice = document.getElementById("num4").value;
     childprice = parseFloat(childprice.slice(1));

     let answer = (adulttickets * adultprice) + (childtickets * childprice);
     if (adulttickets + childtickets >= 10){
          answer = answer * 0.9;
     }
     document.getElementById("answer").innerHTML = answer;
     

    
    
}


// let operator = document.getElementById("operator") .value;
// let answer = null;
// if (operator == "Add") {
//      answer = num1 + num2;
// } else if (operator == "Subtract") {
//      answer = num1 - num2;
// } else if (operator == "Multiply"){
//      answer = num1 * num2;
// } else {
//     answer = num1 / num2;
// }






