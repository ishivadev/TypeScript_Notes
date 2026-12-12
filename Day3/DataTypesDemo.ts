/*

1). Premitive Data Types (Build-In)
    Number
    String
    Boolean
    Null
    Undefined
    Any
    Union
    Type

2). Non-Premitive Data Types (Object)
    Array
    Class
    Function
    Interface
    Touple etc

*/


// 1. NUMBER Type
// Represents both integers and floating-point numbers
/*
let age:number = 25;
let price = 25.5;
let big = 234234;

console.log("Age: ", age);
console.log("Price: ", price);
console.log("Big Number:", big);

console.log(typeof(age));
console.log(typeof(price));
console.log(typeof(big));
*/


// 2. STRING Type 
// Represents Textual data

/*
Can be define
1. SingleQuote ('')
2. DoubleQuote ("")
3. Backtick (``)
*/
/*
let firstName:string = "John";
let lastName:string = "Wick";

let greeting:string = `Hello ${firstName} ${lastName}`;

console.log(greeting);
*/


// 3. BOOLEAN Type
// Represents true/false values
/*
let isStudent:boolean = true;
let hasPresent:boolean = false;

console.log("Is student? ", isStudent);
console.log("Is present? ", hasPresent);
*/


// 4. BOOLEAN Type
// Special types for absence of value
/*
let emptyValue:null = null;
let notAssigned:undefined = undefined;

console.log(emptyValue);
console.log(notAssigned);

let price:number;  // we use this usally when we dont have the value for the variable
console.log(price);     // Output: undefined
*/


// 5. ANY Type
// Loses TypeScript benefits
/*
let value :any = "Welcome";
console.log(typeof(value));

value = 100;
console.log(typeof(value));

value = true;
console.log(typeof(value));
*/


// 6. UNION Type - Combine multiple types
/*
let id:number | string | boolean;

id = "ABC"
console.log(id);

id = 1234;
console.log(id);

id = true;
console.log(id);
*/


// 7. VOID Type
// Used for functions that don't return anything

function show():void
{
    console.log("Welcome");
}

show();

function sum(x:number, y:number):number
{
    return(x+y);
}

// let res = sum(10, 20);
// console.log(res);
