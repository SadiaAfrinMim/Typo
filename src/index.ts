const message: string = "Hello, TypeScript is working!";
console.log(message); 


// !1. What is TypeScript & Why TypeScript Need?



let username: string = "Rohit";
let age: number = 25;


//! 2. Primitive Data Types

// basic primitive types
let isDone: boolean = true;
let price: number = 99.99;
let courses: string = "TypeScript Basics";
let unusable: void = undefined;
let u: undefined = undefined;
let n: null = null;
// ! 3. Array



//* Number Array
let scores: number[] = [10, 20, 30, 40];

// *String Array
let fruits: string[] = ["Apple", "Banana", "Mango"];

// Generic Array Syntax
let userIds: Array<number> = [101, 102, 103];
//! 4. Object


const user: { id: number; name: string; isActive: boolean } = {
  id: 1,
  name: "Asif",
  isActive: true
};
// !5. Function



function addNumbers(a: number, b: number): number {
  return a + b;
}

// Arrow Function Example
const greetUser = (name: string): string => {
  return `Hello, ${name}!`;
};
// !6. Optional / Readonly


interface Employee {
  readonly empCode: number; 
  empName: string;
  empDept?: string;        
}

let emp1: Employee = {
  empCode: 5001,
  empName: "Tamim"

};


// !7. Type vs Interface




type Point = {
  x: number;
  y: number;
};

type ID = string | number; 


interface Vehicle {
  brand: string;
}


interface Car extends Vehicle {
  model: string;
}

const myCar: Car = {
  brand: "Toyota",
  model: "Corolla"
};