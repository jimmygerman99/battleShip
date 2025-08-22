

const { GameBoard } = require("./gameboard");
const { Player } = require("./player");

const error = document.querySelector('#error');
const btn = document.querySelector('#play');
const nameInput = document.querySelector('#name');
const main = document.querySelector('.main')
const body = document.querySelector('body');

function startGame(playerName) {
    console.log(`Starting game for: ${playerName}`);
    main.innerText = '';
    
    const board1 = new GameBoard(); 
    const board2 = new GameBoard(); 
    const player1 = new Player(playerName);
    const player2 = new Player();
    render();

}

btn.addEventListener('click', () => {
  const messages = [];
  const value = nameInput.value.trim();

  if (value === "") {
    messages.push("Name is required");
  }

  if (messages.length > 0) {
    error.innerText = messages.join(', ');
  } else {
    error.innerText = "";
    startGame(value);
  }
});




