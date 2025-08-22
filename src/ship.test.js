const { Ship } = require('./ship.js');





test('hit increments and returns new count', () => {
  const myShip = new Ship(5);
  expect(myShip.hit()).toBe(1);         
  expect(myShip.hitCount).toBe(1);      
  expect(myShip.isSunk()).toBe(false);   
});

test('ship sinks when hits reach length', () => {
  const myShip = new Ship(2);
  myShip.hit();
  myShip.hit();
  expect(myShip.isSunk()).toBe(true);
});