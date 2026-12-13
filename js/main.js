// 1. Personalized Greeting
// var userName = prompt("Enter your name:");
// var age = prompt("Enter your age:");
// var birthYear = 2026 - age;
// console.log("Hello " + userName + "! You are " + age + " years old and you were born around " + birthYear);



// 2. Currency Converter
// var egp = Number(prompt("Enter amount in EGP:"));
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;
// console.log(egp + " EGP = $" + usd.toFixed(2) + " USD, €" + eur.toFixed(2) + " EUR, £" + gbp.toFixed(2) + " GBP");



// 3. Even or Odd Checker
// var num = Number(prompt("Enter a number:"));
// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }



// 4. Time of Day Greeting
// var hour = 8;
// if (hour <= 11) {
//   console.log("Good morning!");
// } else if (hour <= 17) {
//   console.log("Good afternoon!");
// } else {
//   console.log("Good evening!");
// }



// 5. Average Score Calculator
// var score1 = Number(prompt("Enter first score:"));
// var score2 = Number(prompt("Enter second score:"));
// var score3 = Number(prompt("Enter third score:"));
// var average = (score1 + score2 + score3) / 3;
// var status = "Fail";
// if (average >= 50) {
//   status = "Pass";
// }
// console.log("Average: " + average.toFixed(2) + ", Status: " + status);



// 6. Simple Calculator
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num1 / num2;
//     break;
// }
// console.log(num1 + " " + operator + " " + num2 + " = " + result);



// 7. Multiplication Table
// var number = Number(prompt("Enter a number:"));
// for (var i = 1; i <= 10; i++) {
//   console.log(number + " x " + i + " = " + number * i);
// }



// 8. Even Numbers Printer
// for (var i = 2; i <= 10; i += 2) {
//   console.log(i);
// }



// 9. Factorial Calculator
// var factorial = 1;
// for (var i = 1; i <= 5; i++) {
//   factorial *= i;
// }
// console.log(factorial);



// 10. Smallest Integer Finder
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }
// console.log(n);



// 11. Value Swapper
// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);



// 12. Movie Access Checker
// var userAge = Number(prompt("Enter your age:"));
// var hasTicket = Boolean(prompt("Do you have a ticket? (yes/no)") === "yes");

// var access = false;
// if (userAge >= 18 || hasTicket) {
//   access = true;
// }
// console.log("Access granted: " + access);



// 13. Largest Number Finder
// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));
// var largest;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }
// console.log("Largest number is: " + largest);



// 14. Salary Calculator
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular;
// var overtime = 0;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
// }
// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);



// 15. BMI Calculator
// var weight = Number(prompt("Enter your weight (kg):"));
// var height = Number(prompt("Enter your height (m):"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);



// 16. Shopping Cart Total
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);



// 17. ATM Simulator
// var currentBalance = 500;
// var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// var money;

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case 2:
//     money = Number(prompt("Enter amount to withdraw:"));
//     currentBalance -= money;
//     console.log("Withdrew $" + money + ". New balance: $" + currentBalance);
//     break;
//   case 3:
//     money = Number(prompt("Enter amount to deposit:"));
//     currentBalance += money;
//     console.log("Deposited $" + money + ". New balance: $" + currentBalance);
//     break;
// }



// 18. FizzBuzz
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }



// 19. Star Pattern Printer
// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//   var stars = "";

//   for (var j = 1; j <= i; j++) {
//     stars += "*";
//   }

//   console.log(stars);
// }



// 20. Sum of Digits
// var digits = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < digits.length; i++) {
//   sum += Number(digits[i]);
// }
// console.log("Sum of digits: " + sum);