//Завдання 1
function findMax(a, b) {
    return a > b ? a : b;
}
console.log(findMax(10, 5));
console.log(findMax(-3, 7));

//Завдання 2
const subtract = function(a, b) {
    return a - b;
};
console.log(subtract(10, 4));

//Завдання 3
const sqrt = (n) => Math.sqrt(n);
console.log(sqrt(16));
console.log(sqrt(25));

//Завдання 4
function geometricProgression(n, a, r) {
    if (n === 1) return a;
    if (n <= 0) return 0;
    return a + r * geometricProgression(n - 1, a, r);
}
console.log(geometricProgression(3, 2, 3));

//Завдання 5
function createDivider(divisor) {
    return function(number) {
        return number / divisor;
    };
}
const divideBy2 = createDivider(2);
const divideBy5 = createDivider(5);
console.log(divideBy2(10));
console.log(divideBy5(100));

//Завдання 6
function processSet(set, callback) {
    const newSet = new Set();
    for (let item of set) {
        newSet.add(callback(item));
    }
    return newSet;
}
const mySet = new Set([1, 2, 3, 4]);
const doubledSet = processSet(mySet, (num) => num * 2);
console.log(doubledSet);