// =====================
// Part 1 — Variables & Conditionals
// =====================


// Variable declarations
const defaultName = 'Guest';
let userName = defaultName; // will be changed by input
let itemCount = 0;
let isMember = false; // example boolean to show a conditional


// Conditional example (runs once on load)
if (isMember) {
console.log('Welcome back, member!');
} else {
console.log('Hello visitor — consider joining!');
}




// =====================
// Part 2 — At least 2 custom functions
// =====================


/**
* setGreeting(name)
* Updates the greeting text in the DOM based on provided name.
*/
function setGreeting(name) {
const greetingEl = document.querySelector('#greeting');
const displayName = name && name.trim() !== '' ? name : defaultName;
userName = displayName; // update global variable (DOM -> JS)


// Conditional inside function
if (displayName.toLowerCase() === 'admin') {
greetingEl.textContent = `Hello ${displayName}! You have admin access.`;
} else {
greetingEl.textContent = `Hello, ${displayName}! Welcome to the page.`;
console.log('script.js loaded — ready to interact!');