
/*
Name: YOUR FULL NAME
Section: IV-BSIT A/B/C
Activity: N1 - Project Setup and Package Management
Date: November 27, 2026
*/

// Import the lodash package
const _ = require("lodash");

// Display student information
const studentName = "Jean  Gamba";
const section = "IV-BSIT C";

// Display project information
console.log("================================");
console.log("   NODE.JS PROJECT SETUP");
console.log("================================");

console.log("Student Name:", studentName);
console.log("Section:", section);
console.log("Activity: N1 - Package Management");

// Demonstrate lodash package
const grades = [90, 85, 88, 95, 92];

const average = _.mean(grades);

console.log("\nStudent Grades:", grades);
console.log("Average Grade:", average);

console.log("\nN1 PROGRAM SUCCESSFULLY RUNNING!");
console.log("================================");
