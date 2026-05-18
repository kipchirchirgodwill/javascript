//a function is a reusable block of code that performs a specific task. 
// It can take inputs, called parameters, and can return an output. 
// Functions help to organize code, make it more readable, and allow for code reuse.
////given the intrest rate and an amount,write a fuction to calculate the itrest
//function definition
function calculateInterest(amount, interestRate){
    const interest = (amount * interestRate) / 100;
    console.log(interest);
    return interest; 
} 
//use -calling/invoking the function
calculateInterest(10000, 5, "albert");
calculateInterest(95000, 14, "john");
//iput/paameters/arquments --the valiues passed to a function when it is called.
//you can have a functiion with no parameters
//the output of a functio is declared using the return keybord
const sendEmail =(email,message)=>{
    console.log("recipient: " + email);
    console.log("body: " + message);
    return true
}
//invoke/calling
sendEmail("albert@example.com", "Hello Albert, this is a test email.");

//Task1 -write a function to calculate the area of a rectangle given its length and width
function calculateArea(length, width) {
    const area = length * width;
    console.log("The area of the rectangle is: " + area);
   
}
//task2 -write afunction to calculate the area of a circle given its radius
function calculateCircleArea(radius) {
    const area = Math.PI * radius * radius;
    console.log("The area of the circle is: " + area);
    return area;
}
  

//task3 -write a function to generate ana email give a user and a domain
function generateEmail(user, domain) {
    const email = user + "@" + domain;
    console.log("Generated email: " + email);
    return email;
}
//task4 -write a function that takes in a number and returns whether it is even or odd
function checkEvenOrOdd(number) {
    if (number % 2 === 0) {
        console.log(number + " is even.");
        return "even";
    } else {
        console.log(number + " is odd.");
        return "odd";
    }
}
//task5 -write a function thst take in a string and returns the number vowels in the string
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    console.log("The number of vowels in the string is: " + count);
    return count;
}
