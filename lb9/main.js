//Завдання 1) Передбачте результат виконання, потім запустіть код та поясніть його
console.log(a); //undefined
var a = 10;
//console.log(b); //ReferenceError: Cannot access 'b' before initialization
let b = 20;

//Завдання 2) Передбачте, які змінні будуть доступні після if-блоку
function testScope() {
if (true) {
var x = 5;
let y = 10;
const z = 15;
}
console.log(x); // 5
//console.log(y); // ReferenceError: y is not defined
//console.log(z); // ReferenceError: z is not defined
}
testScope();

//Завдання 3) Передбачте результати виконання коду
console.log(5 + "5"); // 55
console.log("5" - 2); // 3
console.log(true + false); // 1
console.log(null + 1); // 1
console.log(undefined + 1); // NaN
console.log(0 == false); // true
console.log(0 === false); // false

//Завдання 4) 1. Запустіть код, поясніть результати
const person = {
name: "John",
age: 30
};
person.age = 31; 
person.city = "New York";
console.log(person); // { name: "John", age: 31, city: "New York" }
//person = { name: "Alice", age: 25 }; // Не працює, видає: TypeError: Assignment to constant variable

//Завдання 4) 2. Використовуйте Object.freeze(), щоб зробити person незмінним
//const person = {
  name: "John",
  age: 30
};

Object.freeze(person); // Заморожує об'єкт

person.age = 31; //Не спрацює
person.city = "New York"; // Не спрацює
console.log(person); // { name: "John", age: 30 }


//Завдання 5) Реалізуйте функцію checkType(value), яка визначає тип переданого значення
function checkType(value) {
    return typeof value; // ваш код
}
console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"