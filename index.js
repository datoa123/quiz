// 🟢 Task 1 — Number Classification
//
// Create a function classifyNumber(n) that:
//
//     Prints "Positive", "Negative", or "Zero"
//
// Additionally prints "Even" or "Odd" (for non-zero numbers)
//
// Example output:
//
//     Positive
//     Even
//

const age = 121;

if (age === 0 && age >= 12) {
    console.log("Child")
}else if (age >= 13  && age <= 17) {
    console.log("Teen")
}else if (age >= 18  && age <= 64) {
    console.log("Adult")
}else if (age >= 65 && age < 120) {
    console.log("Senior")
}else if (age < 0 || age >= 120) {
    console.log("Invalid age")
}


//
// 🟢 Task 3 — String Analysis
//
// Write a function analyzeText(text) that prints:
//
//     Total characters
//
// Total vowels (a e i o u, case-insensitive)
//
// Whether the text is a palindrome (ignoring spaces and case)
//

const number = 1;
const n1 = 3;
const n2 = 5;

if (number % n1 === 0 && number % n2 === 0) {
    console.log("Fizzbuzz")
}else if (number % n1 === 0){
    console.log("Fizz")
}else if (number % n2 === 0){
    console.log("Buzz")
}else {
    console.log("Prime")
}

// 🟡 Task 5 — Research: Object Manipulation
//
// Given:
//
const  scores = [10, 20, 30, 40];
const passed = false;

function getAverageArray(arr){
    if (arr.length === 0){
        return 0;
    }else if(arr.length !== 0){
        for (let i = 0; i < arr.length; i++){

            const average = i / arr.length;
        }

    }
    if (scores >= 25){
        const isPassed = true;
    }

}

console.log("Average Score", getAverageArray(scores));
console.log("Passed", getAverageArray(passed));



//
//
// Write code that:
//
//     Calculates the average score
//
// Adds a new property passed → true if average ≥ 25
//
// Prints the final object
//
// 🟡 Task 6 — Function Refactor
//
// You are given this code:
//
//     function calc(a, b, type) {
//         if (type === "add") {
//             return a + b;
//         } else if (type === "sub") {
//             return a - b;
//         } else if (type === "mul") {
//             return a * b;
//         } else {
//             return "Invalid";
//         }
//     }

// const add = (a, b, type) => a + b;
// const sub = (a, b) => a - b;
// const mul = (a, b) => a * b;
//
// console.log(add("add"))
// console.log(sub("subtract"))
// console.log(mul("multiply"))

//
//
// Refactor it to:
//
//     Use arrow functions
//
// Use no if/else
//
//     Handle "add" | "sub" | "mul" | "div"
//
// 🔴 Task 7 — Logic Challenge
//
// Write a function validatePassword(password) that returns true only if:
//
// At least 8 characters
//
// Contains at least one number
//
// Contains at least one uppercase letter
//
// Does not contain spaces
//
// No regex-only solutions allowed. Logic matters.



