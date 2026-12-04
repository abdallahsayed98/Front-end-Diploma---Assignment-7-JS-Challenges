// 1. Personalized Greeting

// var name = window.prompt("name=");
// var age = window.prompt("age=");
// var year = 2026 - Number(age);
// console.log("Hello "+ name + "! You are "+ age +" years old and you were born around " + year);

// ------------------------------------------------------------------------------------------------------
// 2. Currency Converter

// var amount = Number(window.prompt("egp ="));
// var usd = amount / 47.22;
// usd = usd.toLocaleString("en-US", { style: "currency", currency: "USD" });
// var eur = amount / 54.35;
// eur =  eur.toLocaleString("en-US", { style: "currency", currency: "EUR" });
// var gbp = amount / 61.95;
// gbp = gbp.toLocaleString("en-US", { style: "currency", currency: "GBP" });

// console.log(amount+" EGP = "+usd+" USD, "+eur+" EUR, "+gbp+" GBP");

// ------------------------------------------------------------------------------------------------------
// 3. Even or Odd Checker

// var num = Number(window.prompt("Number="));
// if(num % 2 === 0 ) {
//     console.log(num+" is an even number");
// }else {
//     console.log(num+" is an odd number");
// }

// ------------------------------------------------------------------------------------------------------
// 4. Time of Day Greeting

// var hour = 20; 
// if(hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// }else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// } else {
//     console.log("Invalid hour!");
// }

// ------------------------------------------------------------------------------------------------------
// 5. Average Score Calculator

// var score1 = Number(window.prompt("score1="));
// var score2 = Number(window.prompt("score2="));
// var score3 = Number(window.prompt("score3="));

// var avg = (score1 + score2 + score3 ) / 3;
// avg = avg.toFixed(2);
// var status = "Fail";
// if (avg >= 50) {
//     status = "Pass";
// }

// console.log("Average: "+avg+", Status: "+status);

// ------------------------------------------------------------------------------------------------------
// 6. Simple Calculator

// var num1 = Number(window.prompt("num1"));
// var num2 = Number(window.prompt("num2"));
// var operator = window.prompt("operator=");

// var result = 0;

// switch(operator) {
//     case "+" :
//         result = num1 + num2;
//         console.log(num1 + " + " + num2 + " = "+ result);
//         break;
//     case "-":
//         result = num1 - num2;
//         console.log(num1 + " - " + num2 + " = "+ result);
//         break;
//     case "*":
//         result = num1 * num2;
//         console.log(num1 + " * " + num2 + " = "+ result);
//         break;
//     case "/":
//         result = num1 / num2;
//         console.log(num1 + " / " + num2 + " = "+ result);
//         break;
//     default:
//         console.log("Unknown Operator");
// }

// ------------------------------------------------------------------------------------------------------
// 7. Multiplication Table

// var num = Number(window.prompt("num="));

// for (var i = 1 ; i <= 10; i++) {
//     console.log(num + " x " + i + " = "+ (num*i));
// }

// ------------------------------------------------------------------------------------------------------
// 8. Even Numbers Printer

// var num = "";
// for(var i = 2 ; i <= 10 ; i+=2) {
//     num = num + i;
// }
// console.log(num);

// ------------------------------------------------------------------------------------------------------
// 9. Factorial Calculator

// var fact = 5;
// var result = 1;
// for (fact; fact > 0 ; fact-=1){
//     result *= fact; 
// }
// console.log(result);

// ------------------------------------------------------------------------------------------------------
// 10. Smallest Integer Finder

// var n = 0
// while((n*n) <= 50 ) {
//     n +=1;
// }

// console.log(n);

// ------------------------------------------------------------------------------------------------------
// 11. Value Swapper

// var num1 = Number(window.prompt("num1"));
// var num2 = Number(window.prompt("num2"));
// var swap = num2;
// num2 = num1;
// num1 = swap;

// console.log("After Swapping: num1="+num1+", num2="+num2);

// ------------------------------------------------------------------------------------------------------
