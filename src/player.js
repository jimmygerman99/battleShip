const { GameBoard } = require('./gameboard.js');

class Player {
    constructor(board = new GameBoard, name = CPU){
        this.board = board()
        this.name = name;
    }
}
module.exports = {Player};