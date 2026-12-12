// Anonymous Function (Unnamed Function / Nameless Function) 

/*
    An anonymous function is a function that does not have a name.
    Instead, it is assigned to a variable, which acts as its name.

    Syntax:

    let variable = function(parameters) {
        // function body
    }

    varriable();  // calling the function

*/

// Ex 1: Anonymous function without parameters
/*
let msg = function(): void  // not returning anything, otherwise we need to use 'string' for returning the string
{
    console.log("Test ");
}

msg();
*/


// Ex 2: Anonymous function with parameters

let mutiply = function(num1:number, num2:number): void
{
    let res = num1 * num2;
    console.log(res);
    
}

mutiply(2,2);