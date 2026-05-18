const colors = ["red", "green", "blue", "yellow"];
console.log(colors.length); //length of the array
//arrays methods - qre javascript provided functions that  can be used to manipulate arrays 

console.log(colors.join("*")); //join the array elements into a string separated by a comma and space/opposite of split 
console.log(colors.reverse()); //reverse the order of the array elements
console.log(colors.sort()); //sort the array elements in alphabetical order
const fClass = ["godi", "kip", "john", "doe"];
const cClass = ["jane", "doe", "smith", "john"];
console.log(fClass.concat(cClass));
 //Write a function that takes an array of numbers as input and returns the sum of all the numbers in the array.
 function sumArray(numbers) {
  return numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

// Example usage:
const numbers = [1, 2, 3, 4, 5];
console.log(sumArray(numbers)); // Output: 15

 //Write a function that takes an array of strings as input and returns a new array with all the strings in uppercase.
 function toUpperCaseArray(strings) {
  return strings.map(str => str.toUpperCase());
}

// Example usage:
const words = ["apple", "banana", "cherry"];
console.log(toUpperCaseArray(words)); // Output: ["APPLE", "BANANA", "CHERRY"]

 //Write a function that takes an array of numbers as input and returns a new array with only the even numbers from the original array
 function filterEvenNumbers(numbers) {
  return numbers.filter(num => num % 2 === 0);
}

// Example usage:

console.log(filterEvenNumbers(numbers)); // Output: [2, 4, 6]

 //Write a function that takes an array of strings as input and returns a new array with only the strings that contain the letter "a".
 function filterStringsWithA(strings) {
  return strings.filter(str => /a/i.test(str));
}

// Example usage:

console.log(filterStringsWithA(words)); // Output: ["apple", "banana", "date"]

 //Write a function that takes an array of numbers as input and returns the average of the numbers in the array.
 function averageArray(numbers) {
  const total = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
  return total / numbers.length;
}

// Example usage:

console.log(averageArray(numbers)); // Output: 3



 
 