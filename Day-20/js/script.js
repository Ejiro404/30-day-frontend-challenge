// Personal information
const name = "Francis";
let age = 22;
const country = "Nigeria";

// Display personal information
console.log(name);
console.log(age);

// Update age
age = age + 1;
console.log(age);

// Template literal
const introduction = `My name is ${name}. I am ${age} years old and I live in ${country}.`;

console.log(introduction);

// Arithmetic operations
const a = 20;
const b = 6;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

const isLearningJavaScript = true;

// Check data types
console.log(typeof name);
console.log(typeof age);
console.log(typeof isLearningJavaScript);

// Calculate estimated birth year
const currentYear = 2026;
const birthYear = currentYear - age;

console.log(birthYear);