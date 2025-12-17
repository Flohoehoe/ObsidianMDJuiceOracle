import { FateCheck } from './src/logic/FateCheck';

const fateCheck = new FateCheck();

console.log('--- Testing Fate Check ---');
for (let i = 0; i < 10; i++) {
    console.log(fateCheck.check());
}

console.log('\n--- Testing Likely Mode ---');
for (let i = 0; i < 5; i++) {
    console.log(fateCheck.check('Likely'));
}

console.log('\n--- Testing Unlikely Mode ---');
for (let i = 0; i < 5; i++) {
    console.log(fateCheck.check('Unlikely'));
}
