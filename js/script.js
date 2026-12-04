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
// 12. Movie Access Checker

// var age = Number(window.prompt("age="));
// var hasTicket = window.prompt("has Ticket= ... (yes,no)");
// var access = false;

// if (age >= 18 || hasTicket==="yes") {
//     access = true;
// }

// console.log("Access granted: " + access);

// ------------------------------------------------------------------------------------------------------
// 13. Largest Number Finder

// var a = Number(window.prompt("a="));
// var b = Number(window.prompt("b="));
// var c = Number(window.prompt("c="));

// var largest = a;

// if (a > b ) {
//     if (a < c ) {
//         largest = c;
//     }
// }
// else {
//     if (b > c ) {
//         largest = b;
//     }
//     else {
//         largest = c;
//     }
// }

// console.log("Largest number is: " + largest);

// ------------------------------------------------------------------------------------------------------
// 14. Salary Calculator

// var hours = Number(window.prompt("hours="));
// var rate = Number(window.prompt("rate="));

// var regular = 0;
// var overtime = 0;
// var total = 0;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40 ) * (rate * 1.5 );
//     total = regular + overtime;
// }
// else {
//     regular = total = hours * rate;
// }

// console.log("Regular: $"+regular+", Overtime: $"+overtime+", Total: $"+ total);

// ------------------------------------------------------------------------------------------------------
// 15. BMI Calculator

// var weight = Number(window.prompt("weight(kg)="));
// var height = Number(window.prompt("height(m)="));

// var BMI = weight / (height**2);

// var category = "";

// if (BMI < 18.5) {
//     category= "Underweight";
// }else if (BMI >= 18.5  && BMI <= 24.9) {
//     category = "Normal weight";
// } else if (BMI >= 25 && BMI <= 29.9) {
//     category = "Overweight";
// } else if (BMI >= 30) { 
//     category = "Obese";
// }

// if (category) {
//     console.log("BMI: "+BMI.toFixed(2)+" - "+ category);
// }

// ------------------------------------------------------------------------------------------------------
// 16. Shopping Cart Total

// var amount = Number(window.prompt("amount ="));
// var tax = ( amount * 10 ) / 100;
// var discount = 0;
// var final = amount + tax ;

// if (amount > 100 ) {
//     discount = ( amount * 5 ) / 100;
//     final -= discount;
// }

// console.log("Subtotal: $"+amount+", Tax: $"+tax+", Discount: $"+discount+", Final: $"+ final);

// ------------------------------------------------------------------------------------------------------
// 17. ATM Simulator

// var operation = Number(window.prompt("operation (1:Balance, 2:Withdraw, 3:Deposit):"));
// var amount = 0;
// var currentBalance = 500;

// switch(operation) {
//     case 1 :
//         console.log("Your balance is: $"+ currentBalance);
//         break;
//     case 2 :
//         amount = Number(window.prompt("amount="));
//         if ( currentBalance >= amount) {
//             console.log("Withdrew $"+amount+". New balance: $"+ (currentBalance - amount));
//         }
//         else {
//             console.log("Amont greater than the Current Balance");
//         }
//         break;
//     case 3 :
//         amount = Number(window.prompt("amount="));
//         console.log("Deposited $"+amount+". New balance: $"+ (currentBalance + amount));
//         break;
// }

// ------------------------------------------------------------------------------------------------------
// 18. FizzBuzz

// var text = "";

// for(var i=1 ; i <= 100; i++) {
//     if (((i % 3) === 0) && ((i % 5) === 0)) {
//         text += "FizzBuzz ";
//     }
//     else if((i % 3) === 0) {
//         text += "Fizz ";
//     }
//     else if ((i % 5) === 0) {
//         text += "Buzz ";
//     }
//     else {
//         text += i + " "
//     }
// }

// console.log(text);

// ------------------------------------------------------------------------------------------------------
// 19. Star Pattern Printer

// var rows = Number(window.prompt("rows="));

// for(var i=1; i <= rows ; i++) {
//     var row = "";
//     for (var j = 1 ; j <= i ; j++) {
//         row += " *"; 
//     }
//     console.log(row);
// }

// ------------------------------------------------------------------------------------------------------
// 20. Sum of Digits

// var num = String(window.prompt("num="));
// var total = 0;

// for(var i=0; i < num.length ; i++) {
//     total += Number(num[i]);
// }

// console.log("Sum of digits: "+ total);

// ------------------------------------------------------------------------------------------------------