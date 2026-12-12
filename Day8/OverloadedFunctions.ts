// Function overloading allows you to define multiple versions of a version with the same name but different parameters or return types

// Step1: write a signatures of functions
// Step2: implement a function
// Step3: calling function


// Example 1: Different Parameters Types (Data Types)
/*
function getInfo(id:number):string;
function getInfo(name:string):string;

function getInfo(value: number | string):string
{
    if( typeof value === "number" )
    {
        return `User ID is ${value}`;
    } else {
        return `User Name is ${value}`;
    }
}

console.log( getInfo(20) );
console.log( getInfo("John") );
*/



// Example 2: Different Number of Parameters
/*
function add(a:number, b:number):number;
function add(a:number, b:number, c:number):number;

function add(a:number, b:number, c?:number):number
{
    if( c !== undefined )
    {
        return a + b + c;
    }

    return a + b;
}

console.log( add(2, 3) );
console.log( add(2, 3, 4) );
*/



// Example 3: Different Return Types
/*
function processInput(str:string):string;
function processInput(num:number):number;

function processInput( value: string | number ): string | number
{
    if( typeof value === "string" )
    {
        return value;
    } else 
    {
        return value * 2;
    }
}

console.log( processInput("Hello") );
console.log( processInput(5) );
*/



// Example 4: Different params type including boolean

function greet(name:string):string;
function greet(age:number):string;
function greet(isMarried:boolean):string;

function greet( value: string | number | boolean ): string
{
    if( typeof value === "string" )
    {
        return `Hello ${value}`
    }
    else if( typeof value === "number" )
    {
        return `Age is ${value}`
    }
    else {
        let res:string = value?"Married":"Single";
        return res;
    }
}

console.log( greet("Dev") );
console.log( greet(29) );
console.log( greet(false) );
console.log( greet(true) );