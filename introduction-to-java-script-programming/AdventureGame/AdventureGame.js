/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/
const readline = require("readline-sync");

// Game state variables
let playerName = "";
let playerHealth = 100;
let playerInventory = [];
let playerGold = 20;
let currentLocation = "village";
let gameRunning = true;



// // Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");