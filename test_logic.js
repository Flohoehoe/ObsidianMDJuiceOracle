"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var FateCheck_1 = require("./src/logic/FateCheck");
var fateCheck = new FateCheck_1.FateCheck();
console.log('--- Testing Fate Check ---');
for (var i = 0; i < 10; i++) {
    console.log(fateCheck.check());
}
console.log('\n--- Testing Likely Mode ---');
for (var i = 0; i < 5; i++) {
    console.log(fateCheck.check('Likely'));
}
console.log('\n--- Testing Unlikely Mode ---');
for (var i = 0; i < 5; i++) {
    console.log(fateCheck.check('Unlikely'));
}
