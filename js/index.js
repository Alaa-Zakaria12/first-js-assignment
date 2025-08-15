// 1 Write a program that allow to user enter number then print it

// var userNumber = +window.prompt("Enter a number...");
// if (isNaN(userNumber)) {
//     console.log("Please enter a number");
// } else{
//     console.log(userNumber);
// };

// 2 Write a program that take number from user then print yes if that number can divide by 3
// and 4 otherwise print no

// var userNumber = +window.prompt("Enter a number");
// if (isNaN(userNumber) || userNumber.trim() === "") {
//     window.alert("Please enter a number");
// } else if (userNumber % 3 === 0 && userNumber % 4 === 0) {
//     console.log("Yes");
// } else {
//     console.log("No");
// };


// 3 Write a program that allows the user to insert 2 integers then print the max

// var firstNum = +window.prompt("Enter the first number");
// var secNum = +window.prompt("Enter the second number");
// if (isNaN(firstNum) || firstNum.trim() === "" || isNaN(secNum) || secNum.trim() === "") {
//     window.alert("Please enter numbers only");
// } else if (Number(firstNum) > Number(secNum)) {
//     console.log(firstNum);
// } else {
//     console.log(secNum);
// }


// 4 Write a program that allows the user to insert an integer then print negative if it is
// negative number otherwise print positive.

// var Num = +window.prompt("Enter a number");
// if (isNaN(Num) || Num.trim() === "") {
//     window.alert("Please enter a number");
// } else if (Number(Num) < 0) {
//     console.log("Negative");
// } else {
//     console.log("Positive");
// }


// 5 Write a program that take 3 integers from user then print the max element
// and the min element.

// var num1 = +(window.prompt("Enter first number"));
// var num2 = +(window.prompt("Enter second number"));
// var num3 = +(window.prompt("Enter third number"));

// if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
//     window.alert("Please enter valid numbers only");
// }  else {
//     var max, min;
//     if (num1 >= num2 && num1 >= num3) {
//         max = num1;
//     } else if (num2 >= num1 && num2 >= num3) {
//         max = num2;
//     } else {
//         max = num3;
//     }

//     if (num1 <= num2 && num1 <= num3) {
//         min = num1;
//     } else if (num2 <= num1 && num2 <= num3) {
//         min = num2;
//     } else {
//         min = num3;
//     }

//     console.log("Max = " + max);
//     console.log("Min = " + min);
// }


// 6 Write a program that allows the user to insert integer number then
// check If a number is oven or odd

// var num1 = +(window.prompt("Enter first number"));
// if (isNaN(num1)) {
//     window.alert("Please enter valid numbers only");
// } else if (num1 % 2 === 0) {
//     console.log("even");
// } else {
//     console.log("odd");
// }

// 7 Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
// then print vowel otherwise print consonant

// var vowel = window.prompt("Enter a letter");

// if (!isNaN(vowel) || vowel.trim() === "" || vowel.length !== 1) {
//     window.alert("Please enter a single letter");
// } else if (vowel === "a" || vowel === "e" || vowel === "i" || vowel === "o" || vowel === "u") {
//     console.log("vowel");
// } else {
//     console.log("consonant");
// }

// 8 Write a program that allows user to insert integer then print all numbers between 1 to
// that’s number

// var num1 = +(window.prompt("Enter a number"));
//  if (isNaN(num1)) {
//      window.alert("Please enter valid numbers only");
// }
// for (var i = 1; i <= num1; i++){
//     console.log(i);
// }

// 9 Write a program that allows userto insert integerthen print a multiplication table up to 12.

// var num1 = +(window.prompt("Enter a number"));
//  if (isNaN(num1)) {
//      window.alert("Please enter valid numbers only");
// } else{
//    for (var i = 1; i <=12; i++){
//      console.log((num1 * i));
//     }
// }

// 10 Write a program that allows user to insert number then print all even numbers between 1 to this number

// var num = +window.prompt("Enter a number");

// if (isNaN(num) || num.toString().trim() === "") {
//     window.alert("Please enter a valid number");
// } else {
//     for (var i = 2; i <= num; i += 2) {
//         console.log(i);
//     }
// }

// 11 Write a program that take two integers then print the power

// var num1 = +window.prompt("Enter first number");
// var num2 = +window.prompt("Enter second number");

// if (isNaN(num1) || isNaN(num2)) {
//     window.alert("Please enter valid numbers");
// } else {
//     console.log(num1 ** num2);
// }


// 12 Write a program to enter marks of five subjects and calculate total, average and percentage.

// var sub1 = +window.prompt("Enter marks for subject 1");
// var sub2 = +window.prompt("Enter marks for subject 2");
// var sub3 = +window.prompt("Enter marks for subject 3");
// var sub4 = +window.prompt("Enter marks for subject 4");
// var sub5 = +window.prompt("Enter marks for subject 5");

// if (
//     isNaN(sub1) || isNaN(sub2) || isNaN(sub3) || isNaN(sub4) || isNaN(sub5)
// ) {
//     window.alert("Please enter valid marks for all subjects");
// } else {
//     var total = sub1 + sub2 + sub3 + sub4 + sub5;
//     var average = total / 5;
//     var percentage = (total / (5 * 100)) * 100; 

//     console.log("Total Marks: " + total);
//     console.log("Average Marks: " + average);
//     console.log("Percentage: " + percentage + "%");
// }

// 13 Write a program to input month number and print number of days in that month.

// var month = +window.prompt("Enter month number (1-12)");

// if (isNaN(month) || month < 1 || month > 12) {
//     window.alert("Please enter a valid month number between 1 and 12");
// } else {
//     if (month === 2) {
//         console.log("28 or 29 days");
//     } else if (
//         month === 4 || month === 6 ||
//         month === 9 || month === 11
//     ) {
//         console.log("30 days");
//     } else {
//         console.log("31 days");
//     }
// }

// 14 Write a program to input marks of five subjects (Physics, Chemistry, Biology, Mathematics, Computer), find percentage and grade

// var physics = +window.prompt("Enter marks for Physics");
// var chemistry = +window.prompt("Enter marks for Chemistry");
// var biology = +window.prompt("Enter marks for Biology");
// var mathematics = +window.prompt("Enter marks for Mathematics");
// var computer = +window.prompt("Enter marks for Computer");

// if (
//     isNaN(physics) || isNaN(chemistry) || isNaN(biology) ||
//     isNaN(mathematics) || isNaN(computer)
// ) {
//     window.alert("Please enter valid marks for all subjects");
// } else {
//     var total = physics + chemistry + biology + mathematics + computer;
//     var percentage = (total / 500) * 100; 

//     console.log("Total Marks: " + total);
//     console.log("Percentage: " + percentage + "%");

//     if (percentage >= 90) {
//         console.log("Grade A");
//     } else if (percentage >= 80) {
//         console.log("Grade B");
//     } else if (percentage >= 70) {
//         console.log("Grade C");
//     } else if (percentage >= 60) {
//         console.log("Grade D");
//     } else if (percentage >= 40) {
//         console.log("Grade E");
//     } else {
//         console.log("Grade F");
//     }
// }


// 15 Write a program to print total number of days in month

// var month = +window.prompt("Enter month number (1-12)");

// if (isNaN(month) || month < 1 || month > 12) {
//     window.alert("Please enter a valid month number between 1 and 12");
// } else {
//     switch (month) {
//         case 2:
//             console.log("28 or 29 days");
//             break;
//         case 4:
//         case 6:
//         case 9:
//         case 11:
//             console.log("30 days");
//             break;
//         default:
//             console.log("31 days");
//     }
// }

// 16 Write a program to check whether an alphabet is vowel or consonant

// var letter = window.prompt("Enter a letter");

// if (!isNaN(letter) || letter.trim() === "" || letter.length !== 1) {
//     window.alert("Please enter a single letter");
// } else {
//     switch (letter.toLowerCase()) {
//         case "a":
//         case "e":
//         case "i":
//         case "o":
//         case "u":
//             console.log("Vowel");
//             break;
//         default:
//             console.log("Consonant");
//     }
// }

// 17 Write a program to find maximum between two numbers

// var num1 = +window.prompt("Enter first number");
// var num2 = +window.prompt("Enter second number");

// if (isNaN(num1) || isNaN(num2)) {
//     window.alert("Please enter valid numbers");
// } else {
//     switch (true) {
//         case (num1 > num2):
//             console.log("Max: " + num1);
//             break;
//         case (num2 > num1):
//             console.log("Max: " + num2);
//             break;
//         default:
//             console.log("Both numbers are equal");
//     }
// }

// 18 Write a program to check whether a number is even or odd

// var num = +window.prompt("Enter a number");

// if (isNaN(num)) {
//     window.alert("Please enter a valid number");
// } else {
//     switch (num % 2) {
//         case 0:
//             console.log("Even");
//             break;
//         default:
//             console.log("Odd");
//     }
// }

// 19 Write a program to check whether a number is positive or negative or zero

// var num = +window.prompt("Enter a number");

// if (isNaN(num)) {
//     window.alert("Please enter a valid number");
// } else {
//     switch (true) {
//         case (num > 0):
//             console.log("Positive");
//             break;
//         case (num < 0):
//             console.log("Negative");
//             break;
//         default:
//             console.log("Zero");
//     }
// }

// 20 Write a program to create Simple Calculator

// var num1 = +window.prompt("Enter first number");
// var operator = window.prompt("Enter operator (+, -, *, /)");
// var num2 = +window.prompt("Enter second number");

// if (isNaN(num1) || isNaN(num2)) {
//     window.alert("Please enter valid numbers");
// } else {
//     switch (operator) {
//         case "+":
//             console.log("Result: " + (num1 + num2));
//             break;
//         case "-":
//             console.log("Result: " + (num1 - num2));
//             break;
//         case "*":
//             console.log("Result: " + (num1 * num2));
//             break;
//         case "/":
//             if (num2 === 0) {
//                 window.alert("Cannot divide by zero");
//             } else {
//                 console.log("Result: " + (num1 / num2));
//             }
//             break;
//         default:
//             window.alert("Invalid operator");
//     }
// }
