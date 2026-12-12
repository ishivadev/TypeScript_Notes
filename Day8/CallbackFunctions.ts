// A Callback Function: A function passed as an argument to another function and executed later.



// Example 1:
/*
// Function that takes callback as an parameter
function showDisplay(a:number, callback:(message:string)=> void)
{
    console.log(a);
    callback("Hello");  // executing callback function
}

function greet(message:string): void    // Callback function
{
    console.log(message);
}

showDisplay(2, greet);      // calling the function by passing the callback function
*/



// Exampl 2:

function sum(a:number, b:number, callback:(result:number)=>void)
{
    let res = a + b;
    callback(res);
}

function displayResult(result:number):void
{
    console.log(result);
}

sum(2, 4, displayResult); 