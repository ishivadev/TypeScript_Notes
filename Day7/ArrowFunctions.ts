// Arrow Function / Lambda Function : An arrow function in JavaScript is a shorter, 
// --------------------------------   cleaner way to write a function using the => ("fat arrow") 
//                                    symbol instead of the function keyword.
/*
    Lambda refers to anonymous functions in programming.
    Lambda functions are a conzise mechanism to represent anonymous functions.
    These functions are also called as Arrow functions.

    There are 3 parts to a Lambda function.

    1. Parameters : A function may optionally have parameters
    2. The far arrow notation/lambda (=>) : It is also called at the 'goes to operator'
    3. Statements : represents the functions instruction set

    Syntax:

        let variable = (parameters) =>
        {
            // block of code
        }

        variable();

*/




// Ex 1: Arrow function with no Parameters and no Return type
/*
let msg = ():void => 
{
    console.log("Welcome to TypeScript");
}

msg();
*/


// Ex 2: Arrow function with Parameters and a Return Type
/*
let add = (a:number, b:number):number => {
    return a+b;
}

console.log(add(2, 3));
*/


// Ex 3: Arrow function with Implicit Return
/*
let add = (a:number, b:number):number => a+b;   // We use implicit return when only one return statement is there, and no another return statement no other block of code.
let multiple = (a:number, b:number):number => a*b;

console.log(add(10,20));
console.log(multiple(10,20));
*/


// Ex 4: Arrow function with Optional Parameters ( '?' need to use for optional)
/*
let displayDetails = (id:number, name:string, emailId?:string): void => {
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


// Ex 5: Arrow function with REST Parameters
/*
// EX 5.1:
let printValues = (...elements:(number | string)[]): void => {

    let i;
    for( i=0; i < elements.length; i++)
    {
        console.log(elements[i]);
    }
}

printValues(2, "Dev", 1, "Ravi");

// Ex 5.2
let findElements = (...sampleelements:(number | string)[]):number => {
     return sampleelements.length;
}

console.log( findElements(2, "Dev", 1));
console.log( findElements(2, "Dev", 1, "Ravi"));
console.log( findElements(2, "Dev", 1, "Ravi", 4, 5));
*/



// Ex 6: Arrow function with Defailt Parameters

let discountCal = (price:number, discount:number=0.50):number => {
    return price * discount;
}

console.log( discountCal(1000, 0.30) );
console.log( discountCal(1000) );  // No discount is provide so default discount will used here


