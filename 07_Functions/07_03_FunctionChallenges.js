//! Challenge 1
//Create a function that return "Good Morning", "Good Day" or "Good Evening" depending on the time of the day
var time = new Date().getHours(); //returns the current hour


//! Challenge 2
//a. Create some code to flip a coin
//b. The code below generates a random number 0 or 1
var coinFace = Math.floor(Math.random() * 2);
//c. If coinFace == 1 return heads
//d. If coinFace == 0 return tails
//e. Output the returned value to the console 