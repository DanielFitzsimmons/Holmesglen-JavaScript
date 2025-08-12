//! Challenge 1

//* Part 1 - users choice
//a. Create a Rock, Papers, Scissors Game
//b. We can ask the user a question and allow them to respond using the following code
let userChoice = prompt("Do you choose rock, paper or scissors?");
console.log(userChoice);


//* Part 2 - users choice
//a. We can generate a random number using the following code 
let computersRandomNumber = Math.random();

//b. We can use a if statement to select a value based on the random number
let computerChoice
if (computersRandomNumber < 0.33) {
	computerChoice = "heads";
} else if (computersRandomNumber > 0.34 && computersRandomNumber < 0.66) {
	computerChoice = "tails";
} else {
	computerChoice = "wow it landed one the side 🤯 of the coin!";
}

//c. We could use something similar to the code about to allow the:
//d. user to create a choice. "Rock", "Papers" or "Scissors"
//e. computer to create a choice. "Rock", "Papers" or "Scissors"
//f. Write the code so that the user and computer can make a choice every time the page is refreshed

//* Part 3 - Who won 🤷‍♂️
//a. Now the mind bending hard part. If you solve this you get a ⭐️!
//b. Create a function figures out who won!
//c. The function will need 2 parameters userChoice and computerChoice
//d. You will need to use some nested if statements. Here a sample to help you out.
if (choice1 === choice2) {
	return "The result is a tie!";
} else if (choice1 === "rock") {
	if (choice2 === "scissors") {
		return "rock wins";
	} else {
		return "paper wins";
	}
}
//e. The function should return the result


