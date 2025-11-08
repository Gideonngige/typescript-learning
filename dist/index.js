"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const message = "Hello, TypeScript!";
console.log(message);
const bigNumber = 907199254740991n;
const uniqueKey = Symbol("id");
console.log(bigNumber, uniqueKey);
let greeting = "Hello, TypeScript!";
let userCount = 42;
let isLoading = true;
let scores = [10, 20, 30];
// output the values
console.log(greeting);
console.log(userCount);
console.log(isLoading);
console.log(scores);
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Alice"));
let username = "alice";
let score = 100;
let flags = [true, false, true];
function add(a, b) {
    return a + b;
}
console.log(username);
console.log(score);
console.log(flags);
console.log(add(10, 20));
const user = {
    name: "Alice",
    age: 30,
    isAdmin: true
};
console.log(user.name);
console.log(user.age);
let v = true;
v = "string";
Math.round(v);
console.log(v);
let w = 1;
w = {
    runANonExistentMethod: () => {
        console.log("I think therefore I am");
    }
};
if (typeof w === 'object' && w !== null) {
    w.runANonExistentMethod();
}
console.log("*********************Arrays******************");
const names = [];
names.push("Dylan");
console.log(names);
let ourTuple;
ourTuple = [5, false, 'Coding God was here'];
console.log(ourTuple);
const car = {
    type: "Toyota",
};
car.mileage = 2000;
console.log(car);
console.log("*********************Enums******************");
var CardinalDirections;
(function (CardinalDirections) {
    CardinalDirections[CardinalDirections["North"] = 1] = "North";
    CardinalDirections[CardinalDirections["East"] = 2] = "East";
    CardinalDirections[CardinalDirections["South"] = 3] = "South";
    CardinalDirections[CardinalDirections["West"] = 4] = "West";
})(CardinalDirections || (CardinalDirections = {}));
;
let currentDirection = CardinalDirections.North;
console.log(currentDirection);
const carYear = 2001;
const carType = "Toyota";
const carModel = "Corolla";
const car1 = {
    year: carYear,
    type: carType,
    model: carModel
};
console.log(car1);
;
const rectangle = {
    height: 20,
    width: 10
};
console.log(rectangle);
const coloredRectangle = {
    height: 20,
    width: 10,
    color: "red"
};
console.log(coloredRectangle);
function printStatusCode(code) {
    console.log(`My status code is ${code}.`);
}
printStatusCode(404);
printStatusCode('404');
function getTime() {
    return new Date().getTime();
}
console.log(getTime());
function printHello() {
    console.log('Hello!');
}
printHello();
function add2(a, b, c) {
    return a + b + (c || 0);
}
console.log(add2(2, 3));
function divide({ dividend, divisor }) {
    return dividend / divisor;
}
console.log(divide({ dividend: 10, divisor: 2 }));
function add3(a, b, ...rest) {
    return a + b + rest.reduce((p, c) => p + c, 0);
}
console.log(add3(10, 10, 10, 10, 10));
const negateFunction = (value) => value * -1;
console.log(negateFunction(10));
function createPair(v1, v2) {
    return [v1, v2];
}
console.log(createPair('hello', 42));
let pointPart = {};
pointPart.x = 10;
console.log(pointPart);
let myCar = {
    make: 'Ford',
    model: 'Focus',
    mileage: 12000
};
console.log(myCar);
const nameAgeMap = {
    'Alice': 21,
    'Bob': 25
};
console.log(nameAgeMap);
console.log("*********************PROMISES******************");
const fetchGreetings = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;
            if (success) {
                resolve("Hello, TypeScript!");
            }
            else {
                reject(new Error("Failed to fetch greetings"));
            }
        }, 1000);
    });
};
fetchGreetings()
    .then((greeting) => {
    console.log(greeting);
})
    .catch((error) => {
    console.error(error);
});
async function fetchData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Response from server");
        }, 1000);
    });
}
async function displayData() {
    try {
        console.log("Fetching data...");
        const data = await fetchData();
        console.log("Data length:", data.length);
        console.log("Data:", data);
    }
    catch (error) {
        console.error('An error occurred:', error);
    }
}
displayData();
console.log("*********************Parallel execution******************");
async function fetchProduct(id) {
    console.log(`Fetching product ${id}...`);
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));
    return { id, name: `Product ${id}`, price: Math.random() * 100 };
}
async function fetchMultipleProducts() {
    try {
        const [product1, product2, product3] = await Promise.all([
            fetchProduct(1),
            fetchProduct(2),
            fetchProduct(3),
        ]);
        const total = [product1, product2, product3].reduce((sum, product) => sum + product.price, 0);
        console.log(`Total price: ${total.toFixed(2)}`);
    }
    catch (error) {
        console.error('An error occurred:', error);
    }
}
fetchMultipleProducts();
//# sourceMappingURL=index.js.map