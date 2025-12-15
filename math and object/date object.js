// Date Object
let currentDate = new Date();
console.log("Current Date:", currentDate);

let specificDate = new Date("2023-01-01");
console.log("Specific Date:", specificDate);

console.log("Year:", currentDate.getFullYear());
console.log("Month:", currentDate.getMonth() + 1); // Months are zero-based
console.log("Date:", currentDate.getDate());
console.log("Hours:", currentDate.getHours());
console.log("Minutes:", currentDate.getMinutes());
console.log("Seconds:", currentDate.getSeconds());
console.log("Day of the Week:", currentDate.getDay()); // 0 (Sunday) to 6 (Saturday)

currentDate.setFullYear(2024);
console.log("Updated Year:", currentDate.getFullYear());
currentDate.setMonth(11, 1); // December (0-based) and set date to 1st
console.log("Updated Month:", currentDate.getMonth() + 1);
currentDate.setDate(25);
console.log("Updated Date:", currentDate.getDate());
//setHours(hours, min, sec, ms)
currentDate.setHours(10);
console.log("Updated Hours:", currentDate.getHours());
currentDate.setMinutes(30);
console.log("Updated Minutes:", currentDate.getMinutes());
currentDate.setSeconds(45);
console.log("Updated Seconds:", currentDate.getSeconds());
console.log("Updated Date Object:", currentDate);
// Date to String
let dateString = currentDate.toDateString();
console.log("Date as String:", dateString);

// Date to JSON
let jsonString = currentDate.toJSON();
console.log("Date as JSON:", jsonString);

// Date to ISO String
let isoString = currentDate.toISOString();
console.log("Date as ISO String:", isoString);