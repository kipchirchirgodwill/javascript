//strings -datatype
//string is a sequence of characters
//strings are enclosed in single quotes, double quotes, or backticks
//example of strings

let name = "godi kip";
let greeting = 'hello world';
let email = "godi.kip@example.com";

//strig cocentration
const fullGreeting = greeting + " i am " + name;
console.log(fullGreeting);

//string inteerpolation (TEMPALE literals)
const age = 30;
const info = `My name is ${name} and I am ${age} years old.`;
console.log(info);

//string methodes -javascript provides various funcctions to manipulate strings 
console.log(name.length); //length of the string/number of characters in the string
console.log(name.toUpperCase()); //convert the string to uppercase
console.log(email.charAt(4)); //get the character at index 4
console.log(email.toLowerCase()); //convert the string to lowercase

//assignments

// * Write a function that takes a string as input and returns the number of characters in the string.
   function countCharacters(str) {
    const characterCount = str.length;
    console.log("The number of characters in the string is: " + characterCount);
    return characterCount;
}
 //* Write a function that takes an email address as input and returns the username (the part before the @ symbol).
     function extractUsername(email) {
    const username = email.split('@')[0];
    console.log("The username extracted from the email is: " + username);
    return username;
}
// * Write a function that replaces all occurrences of a specified word in a string with another word in a string/sentence.
function replaceWord(str, targetWord, replacementWord) {
    const modifiedString = str.replace(new RegExp(targetWord, 'g'), replacementWord);
    console.log("Modified string: " + modifiedString);
    return modifiedString;
}
 //* Write a function that takes a string as input and returns the number of words in the string.
function countWords(str) {
    const words = str.trim().split(/\s+/);
    const wordCount = words.length;
    console.log("The number of words in the string is: " + wordCount);
    return wordCount;
}
 //* Write a function that takes a string as input and returns the string in reverse order.
function reverseString(str) {
    const reversedString = str.split('').reverse().join('');
    console.log("Reversed string: " + reversedString);
    return reversedString;
}
