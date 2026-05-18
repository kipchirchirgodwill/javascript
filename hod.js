//a function can also take another function as an arqument,this iis called a callback function

const functionOne = () => {
    console.log("This is function one");
}

const functionTwo = (inputeArg) => {
    console.log("This is function two");
    inputeArg(); //calling the callback function
}
functionTwo(functionOne); //passing functionOne as a callback to functionTwo

//example in arrays
const numbers = [1, 2, 3, 4, 5];

const squaredNumbers = (num)=>{
    return num * num;
}
const result = numbers.map(squaredNumbers); //map is a higher-order function that takes a callback function and applies it to each element in the array
//