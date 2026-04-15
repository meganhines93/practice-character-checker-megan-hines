const input = require("readline-sync");
let phrase = 'LaunchCode Rocks!';
let indexNumber = input.questionInt("Pick a number 1-8: ");
let convertedNumber = phrase[indexNumber];
let outputString = "The character at index " + indexNumber + " is: " + convertedNumber +".";
console.log(outputString);