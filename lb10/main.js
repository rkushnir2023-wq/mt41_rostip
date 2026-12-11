//Задвання 1
{
let n = parseInt(prompt("Введіть розмір матриці n:"));
for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
        if ((i + j) % 2 === 0) {
            row += "1 ";
        } else {
            row += "0 ";
        }
    }
    console.log(row);
}
}
//Задвання 2
{
let a = parseFloat(prompt("Введіть перший елемент ряду (a):"));
let r = parseFloat(prompt("Введіть співвідношення (r):"));
let n = parseInt(prompt("Введіть кількість членів ряду (n):"));
if (!isNaN(a) && !isNaN(r) && !isNaN(n) && n > 0) {
    let sum = 0;
    let seriesArray = [];
    for (let i = 0; i < n; i++) {
        let currentTerm = a * Math.pow(r, i); 
        sum += currentTerm;
        seriesArray.push(currentTerm);
    }
    console.log("Числовий ряд: " + seriesArray.join(" + "));
    console.log("Сума ряду: " + sum);
    alert("Сума ряду: " + sum);
}
}
//Задвання 3
{
console.log("Введіть 'end' для виходу.");
while (true) {
    let operation = prompt("Введіть операцію (+, -, *, /, %) або 'end' для виходу:");
    if (operation === null || operation.toLowerCase() === "end") {
        console.log("Роботу програми завершено.");
        break;
    }
    if (["+", "-", "*", "/", "%"].includes(operation)) {
        let num1 = parseFloat(prompt("Введіть перше число:"));
        let num2 = parseFloat(prompt("Введіть друге число:"));
        let result;
        switch (operation) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                if (num2 === 0) {
                    result = "Помилка - ділення на нуль.";
                } else {
                    result = num1 / num2;
                }
                break;
            case "%":
                if (num2 === 0) {
                    result = "Помилка - ділення на нуль.";
                } else {
                    result = num1 % num2;
                }
                break;
        }
        let outputMsg = `${num1} ${operation} ${num2} = ${result}`;
        console.log(outputMsg);
        alert(outputMsg);
    }
}
}