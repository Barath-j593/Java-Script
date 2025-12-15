//generator function
//syntax
function* generatorFunction() {
    yield 'First output';
    yield 'Second output';
    yield 'Third output';
}
const generator = generatorFunction();
console.log(generator.next().value); // 'First output'
console.log(generator.next().value); // 'Second output'
console.log(generator.next().value); // 'Third output'
console.log(generator.next().value); // undefined (no more yields)
//using for..of loop
function* countUpTo(max) {
    for (let i = 1; i <= max; i++) {
        yield i;
    }
}
for (let num of countUpTo(5)) {
    console.log(num); // prints numbers from 1 to 5
}
