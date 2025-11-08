const message: string = "Hello, TypeScript!";
console.log(message);

const bigNumber: bigint = 907199254740991n;
const uniqueKey: symbol = Symbol("id");

console.log(bigNumber, uniqueKey);

let greeting: string = "Hello, TypeScript!";

let userCount: number = 42;

let isLoading: boolean = true;

let scores: number[] = [10, 20, 30];

// output the values
console.log(greeting);
console.log(userCount);
console.log(isLoading);
console.log(scores);

function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));


let username = "alice";

let score = 100;

let flags = [true, false, true];

function add(a: number, b: number){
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

let v: any = true;
v = "string";
Math.round(v);
console.log(v);

let w: unknown = 1;

w = {
    runANonExistentMethod: () => {
        console.log("I think therefore I am");
    }
} as { runANonExistentMethod: () => void };

if(typeof w === 'object' && w !== null){
    (w as {
        runANonExistentMethod: Function
    }).runANonExistentMethod();
}

console.log("*********************Arrays******************");

const names: string[] = [];

names.push("Dylan");

console.log(names);


let ourTuple: [number, boolean, string];

ourTuple = [5, false, 'Coding God was here'];

console.log(ourTuple);

const car: { type: string, mileage?: number } = {
    type: "Toyota",
}
car.mileage = 2000;

console.log(car);

console.log("*********************Enums******************");    
enum CardinalDirections {
    North = 1,
    East,
    South,
    West
};

let currentDirection = CardinalDirections.North;

console.log(currentDirection);

type CarYear = number;
type CarType = string;
type CarModel = string;

type Car = {
    year: CarYear,
    type: CarType,
    model: CarModel
};

const carYear: CarYear = 2001;
const carType: CarType = "Toyota";
const carModel: CarModel = "Corolla";

const car1 : Car  = {
    year: carYear,
    type: carType,
    model: carModel

};
console.log(car1);

interface Rectangle {
    height: number,
    width: number
};

const rectangle: Rectangle = {
    height: 20,
    width: 10
};

console.log(rectangle);

interface ColoredRectangle extends Rectangle{
    color: string
}

const coloredRectangle: ColoredRectangle = {
    height: 20,
    width: 10,
    color: "red"
};

console.log(coloredRectangle);

function printStatusCode(code: string | number){
    console.log(`My status code is ${code}.`)

}

printStatusCode(404);
printStatusCode('404');

function getTime(): number {
    return new Date().getTime();
}   

console.log(getTime());

function printHello(): void {
    console.log('Hello!');
}
printHello();

function add2(a: number, b: number, c?: number){
    return a + b + (c || 0);
}   

console.log(add2(2,3));

function divide({ dividend, divisor} : { dividend: number, divisor: number}){
    return dividend / divisor;

}

console.log(divide({ dividend: 10, divisor: 2}));

function add3(a: number, b: number, ...rest: number[]){
    return a + b + rest.reduce((p, c) => p + c, 0);
}

console.log(add3(10, 10, 10, 10, 10));

type Negate = (value: number) => number;

const negateFunction: Negate = (value) => value * -1;

console.log(negateFunction(10));

function createPair<S, T>(v1: S, v2: T): [S, T]{
    return [v1, v2];
}
console.log(createPair<string, number>('hello', 42));

interface Point {
    x: number;
    y: number;
}   

let pointPart: Partial<Point> = {}

pointPart.x = 10;

console.log(pointPart);

interface Car2 {
    make: string;
    model: string;
    mileage?: number;
}

let myCar: Required<Car2> = {
    make: 'Ford',
    model: 'Focus',
    mileage: 12000
}
console.log(myCar);

const nameAgeMap: Record<string, number> = {
    'Alice': 21,
    'Bob': 25
};
console.log(nameAgeMap);

console.log("*********************PROMISES******************");

const fetchGreetings = (): Promise<string> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;
            if(success){
                resolve("Hello, TypeScript!");
            }else{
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


async function fetchData(): Promise<string>{
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Response from server");
        }, 1000);
    });
}

async function displayData(){
    try{
        console.log("Fetching data...");
        const data = await fetchData();
        console.log("Data length:", data.length);
        console.log("Data:", data);
    }catch(error){
        console.error('An error occurred:', error);
    }
}

displayData();

console.log("*********************Parallel execution******************");

interface Product{
    id: number;
    name: string;
    price: number;
}

async function fetchProduct(id: number): Promise<Product>{
    console.log(`Fetching product ${id}...`);
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));
    return { id, name: `Product ${id}`, price: Math.random() * 100 };
}

async function fetchMultipleProducts(){
    try{
        const [product1, product2, product3] = await Promise.all([
            fetchProduct(1),
            fetchProduct(2),
            fetchProduct(3),
        ]);

        const total = [product1, product2, product3].reduce((sum, product) => sum + product.price, 0);
        console.log(`Total price: ${total.toFixed(2)}`);
    }catch(error){
        console.error('An error occurred:', error);
    }
}

fetchMultipleProducts();