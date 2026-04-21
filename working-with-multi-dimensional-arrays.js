/*
Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.*/

let library = [
  ["Project Hail Mary", "The Housemaid", "Onyx Storm"],
  ["Inside Out 2", "Wicked", "The Wedding People"],
  ["Go Gentle", "A Family Matter", "Sunrise on the Reaping"],
];

/*Task 2: Access and log all the elements in the array using bracket notation with
numbers.*/
// Shelf 0
console.log(library[0][0]);
console.log(library[0][1]);
console.log(library[0][2]);

// Shelf 1
console.log(library[1][0]);
console.log(library[1][1]);
console.log(library[1][2]);

// Shelf 2
console.log(library[2][0]);
console.log(library[2][1]);
console.log(library[2][2]);

/*
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.*/
let row;
let index;

// Shelf 0
row = 0;
index = 0;
console.log(library[row][index]);
index = 1;
console.log(library[row][index]);
index = 2;
console.log(library[row][index]);

// Shelf 1
row = 1;
index = 0;
console.log(library[row][index]);
index = 1;
console.log(library[row][index]);
index = 2;
console.log(library[row][index]);

// Shelf 2
row = 2;
index = 0;
console.log(library[row][index]);
index = 1;
console.log(library[row][index]);
index = 2;
console.log(library[row][index]);

//Task 4: Write a loop that prints all the items on the second shelf
let shelfIndex = 1;
for (let i = 0; i < library[shelfIndex].length; i++) {
  console.log(`Item on shelf ${shelfIndex}: ${library[shelfIndex][i]}`);
}
