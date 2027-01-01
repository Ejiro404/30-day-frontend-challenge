
// ==========================================
// DAY 21: OPERATORS AND CONDITIONS
// ==========================================


// 1. ARITHMETIC OPERATORS

let points = 10;

points += 5;
console.log(points);

points -= 3;
console.log(points);

points++;
console.log(points);


// 2. COMPARISON OPERATORS

console.log(20 > 10);
console.log(20 < 10);
console.log(20 >= 20);
console.log(15 <= 10);
console.log(10 === "10");
console.log(10 !== "10");


// 3. VOTING ELIGIBILITY CHECKER

const voterAge = Number(prompt("Enter your age:"));

if (Number.isNaN(voterAge) || voterAge <= 0) {
    console.log("Please enter a valid age.");
} else if (voterAge >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}


// 4. GRADING SYSTEM

const score = Number(prompt("Enter your score:"));

if (score >= 70 && score <= 100) {
    console.log("Grade A");
} else if (score >= 60 && score < 70) {
    console.log("Grade B");
} else if (score >= 50 && score < 60) {
    console.log("Grade C");
} else if (score >= 45 && score < 50) {
    console.log("Grade D");
} else if (score >= 0 && score < 45) {
    console.log("Grade F");
} else {
    console.log("Invalid score.");
}


// 5. LOGICAL OPERATORS (AND)

let accessAge = 22;
let hasID = true;

if (accessAge >= 18 && hasID === true) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}


// 6. WEEKEND CHECKER (OR)

let day = "Saturday";

if (day === "Saturday" || day === "Sunday") {
    console.log("It's the weekend!");
} else {
    console.log("It's a weekday.");
}


// 7. NOT OPERATOR

let isLoggedIn = true;

console.log(!isLoggedIn);
