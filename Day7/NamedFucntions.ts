// Named Function: A function that is declared witth a name.

/* Syntax

function functionName(parameter): returnType
{
    // block of ccode
}

functionName(); // calling the function/involking the function

*/

// -----------------------------------------------------------


// Ex 1: Name Function with no parameters and no return type
/*
function display(): void
{
    console.log("Welcome to TypeScript.");
}

display();
*/



// Ex 2: Named function with parameters and return type
/*
function addNumbers(x:number, y:number):number 
{
    return x+y;
}

// let res:number = addNumbers(2,3);
// console.log(res);

//console.log(addNumbers(3,4));
//console.log(addNumbers(3,4,5));     // Compile Error: Expected 2 arguments, but got 3
//console.log(addNumbers(3,));     // Compile Error: Expected 2 arguments, but got 1
*/



// Ex 3: Name function with Rest Parameters
// // Rest Parameters: Rest parameters don't restrict the number of values that you can pass of a function.
/*
function addNumbers(...nums:number[])
{
    let i;
    let sum:number = 0;

    for(i=0; i < nums.length; i++)
    {
        sum = sum + nums[i];
    }

    console.log(sum);
    
}

addNumbers(2, 1, 4, 5, 2);
addNumbers(4, 5, 2);
addNumbers(2, 1, 4, 5, 2, 3, 2);
*/



// Ex 4: Named function with Rest parameters - multiple types
/*
function findElements(...sampleelements:(number | string)[]):number
{
     return sampleelements.length;
}

console.log( findElements(2, "Dev", 1));
console.log( findElements(2, "Dev", 1, "Ravi"));
console.log( findElements(2, "Dev", 1, "Ravi", 4, 5));
*/



// Ex 5: Named function with Optional Parameters
/*
function displayDetails(id:number, name:string, emailId?:string): void 
{
    console.log("Id: ", id);
    console.log("Name: ", name);
    //console.log("Email ID: ", emailId); // If emailId is not provide then it will print 'undefined'

    // To avoid the 'undefined' value to print
    if( emailId !== undefined )
    {
        console.log("Email ID: ", emailId);
    }
}

displayDetails(2, "Scott");
displayDetails(2, "Scott", "scott@gmail.com");
*/



// EX 6: Named functions with Default Parameters

function discountCalculations(price:number, discount:number=0.50):number 
{
    return price * discount;
}

//console.log( discountCalculations(1000, 0.30) );
console.log( discountCalculations(1000) );  // No discount is provide so default discount will used here


