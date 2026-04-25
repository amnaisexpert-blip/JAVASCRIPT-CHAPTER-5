var num1 = 10;
var num2 = 5;

var sum = num1 + num2;

document.write("Sum is: " + sum + "<br>");

var num1 = 10;
var num2 = 5;

document.write("Subtraction: " + (num1 - num2) + "<br>");
document.write("Multiplication: " + (num1 * num2) + "<br>");
document.write("Division: " + (num1 / num2) + "<br>");
document.write("Modulus: " + (num1 % num2) + "<br>");

var number;

document.write("Value after variable declaration is: " + number + "<br>");

number = 5;
document.write("Initial value: " + number + "<br>");

number++;
document.write("Value after increment is: " + number + "<br>");

number = number + 7;
document.write("Value after addition is: " + number + "<br>");

number--;
document.write("Value after decrement is: " + number + "<br>");

var remainder = number % 3;
document.write("The remainder is: " + remainder + "<br>");

var ticketPrice = 600;
var totalCost = ticketPrice * 5;

document.write("Total cost to buy 5 tickets is " + totalCost + " PKR<br>");

var num = 5;

for (var i = 1; i <= 10; i++) {
    document.write(num + " x " + i + " = " + (num * i) + "<br>");
}

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;

document.write(celsius + "°C is " + fahrenheit + "°F<br>");

fahrenheit = 70;
celsius = (fahrenheit - 32) * 5/9;

document.write(fahrenheit + "°F is " + celsius + "°C<br>");

var item1 = 100;
var item2 = 200;
var qty1 = 2;
var qty2 = 3;
var shipping = 50;

var total = (item1 * qty1) + (item2 * qty2) + shipping;

document.write("Total cost of your order is " + total + " PKR<br>");

var totalMarks = 500;
var obtainedMarks = 420;

var percentage = (obtainedMarks / totalMarks) * 100;

document.write("Percentage: " + percentage + "%<br>");

var usd = 10 * 104.80;
var sar = 25 * 28;

var totalPKR = usd + sar;

document.write("Total Currency in PKR: " + totalPKR + "<br>");

var result = ((5 + 5) * 10) / 2;

document.write("Result: " + result + "<br>");

var currentYear = 2026;
var birthYear = 2010;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write("They are either " + age1 + " or " + age2 + " years old<br>");

var radius = 5;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("The circumference is " + circumference + "<br>");
document.write("The area is " + area + "<br>");

var snack = "Chocolate";
var age = 15;
var maxAge = 70;
var perDay = 2;

var totalNeeded = (maxAge - age) * 365 * perDay;

document.write("You will need " + totalNeeded + " " + snack + " to last you until the age of " + maxAge + "<br>");