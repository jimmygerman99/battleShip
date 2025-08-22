const { Ship } = require('./ship.js');

const SHIP_SPECS = [
  { type: 'carrier',    length: 5 },
  { type: 'battleship', length: 4 },
  { type: 'cruiser',    length: 3 },
  { type: 'submarine',  length: 3 },
  { type: 'destroyer',  length: 2 },
];

class GameBoard {
    constructor(size = 10){
        this.size = size;
        this.grid = Array.from({ length: size }, () => Array(size).fill(null));
        

    }
    receiveAttack(x,y){
        if(board[x] === ship || board[y] === ship){
            
        }
    }
    allSunk(){
        Sh
    }
}
module.exports = {GameBoard};