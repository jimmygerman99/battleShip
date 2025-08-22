class Ship {
    constructor(length, hitCount = 0, sunk = false){
        this.length = length;
        this.hitCount = hitCount;
        this.sunk = sunk;
    
    }

    hit() {
        this.hitCount += 1;
        if (this.hitCount >= this.length) this.sunk = true;
        return this.hitCount; 
    }
    isSunk(){
        return this.sunk;
    }
}

module.exports = { Ship };