//? Functions
/*
A JavaScript function is a block of code designed to perform a particular task.
function name() {
  code to be executed
}
name() - we run the function by calling/invoking it by its name
*/

//* Example Functions
function mySimpleFunction() {
	console.log("This is a log!! 👋");
}
mySimpleFunction() //This tells the function to run
mySimpleFunction() //Function are reusable so we can reuse them
mySimpleFunction //mySimpleFunction = the function object (The function itself)
mySimpleFunction()//mySimpleFunction() refers to the function result.

//* Function and Methods
//We have used a lot of methods so far like:
console.log("Hi 🙋‍♂️")
window.alert("Hi 🙋‍♀️")
Math.random()
//Notice how they look similar to our function when we call it.
//They both have () backers on the end.
mySimpleFunction()
//That because a method is really just a function organised inside of an object 🧠
//Well we are on the topic properties are simple variables inside of and object 🤯
console.log(document.URL);

//! Challenge 1
//Create a function that outputs "hello world 🌏" to the console every time you call it.


//? Parameters
/*
We have used many methods that we can pass value/arguments to like: console.log("hi")
We can pass value/arguments to our own functions using parameters(Think variables)
*/
function functionName(parameter1, parameter2, parameter3) {
	console.log(parameter1 + parameter2 + parameter3) //outputs 123
}
functionName("1", "2", "3")

//* Example Function
function myNameIs(name) {
	console.log("my name is " + name) //outputs 123
}
myNameIs("Dan")
myNameIs("Mark")
myNameIs("Jen")

//! Challenge 2
//Create a function that takes 3 parameters "firstName", "lastName" and age
//Have the function log out something like the following: "Hello 👋 Matt Green! You are 30 years old 👶"


//? Return
/*
When JavaScript reaches a return statement, the function will stop executing.
Return also can return a value to the function call

Think of:
*/
console.log(Math.random()); //Math.random() is the function/method call it is then holds the result in this case a random number

//* Example Return
function simpleAdd(numberOne, numberTwo) {
	var answer = numberOne + numberTwo;
	return answer;
}

console.log(simpleAdd(5, 5));
console.log(simpleAdd(10, 5));

//! Challenge 3
//Create a function that takes 2 values as parameters, multiples them together and returns the result
//! Challenge 4
//Math.random() returns a random number. Create a function that multiplies Math.random() by a parameter value that can be passed in into the function. Return the multiplied random value.


//? Variable Scope
/*
let and const variables are bracket scoped. 
If they are declared inside of bracket they can not be accessed outside of the brackets 
*/

function checkOut() {
	let milk = 4.59;
	let bread = 3.45;
	console.log(milk + bread);
}
console.log(milk + bread);
checkOut();

//! Challenge 5
//a. Modify the checkOut function to return the total
//b. Output the returned total using console.log()

//! Challenge 6
//a. The following code calculates and adds a 10% tax to the cost of a item
//b. Convert this code into a reusable function
//c. The function should take 2 parameters costOfItem and tax
//d. The function should return the cost of the item with tax
let costOfItem = 100;
let tax = 10
let costOfItemWithTax = costOfItem + (costOfItem / 100 * tax);
console.log(costOfItemWithTax);