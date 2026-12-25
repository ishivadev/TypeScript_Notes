// Method Overloading and Constructor Overloading in Typescript
/*
- Constructor overloading: Multiple constructor signatures with one implementation
  to support different ways of initializing an object/instance.
- Method overloading: Multiple signatures for one method name with one implementation
  to support different argument types.
*/


class Calculator
{

    // COnstructor Overloading
    constructor();  // default constructor
    constructor(a:number, b:number) // Parametrized constructor

    // Single implementation signature (not directly exposed as a separate overload)
    constructor(a?:number, b?:number)
    {
        if(a!==undefined && b!==undefined)
        {
            console.log("Sum of 2 numbers: ", (a+b));
        }
        else {
            console.log("Default constructor called.");
        }
    }


    // Method Overloading

    add(a:number, b:number):number;
    add(a:number, b:number, c:number):number;

    // Single implementation signature handling optional 3rd argument
    add(a:number, b:number, c?:number):number
    {
        if(c!==undefined)
        {
            return (a+b+c);
        }
        return (a+b);
    }

}


// Usage 
let cal1 = new Calculator();        // Default constructor called.
let cal2 = new Calculator(10,20);   // Sum of 2 numbers:  30

// Method overloading
console.log("Adding 2 numbers from Cal1 object: ", cal1.add(10,10));
console.log("Adding 3 numbers from Cal1 object: ", cal1.add(10,20,30));

console.log("Adding 2 numbers from Cal2 object: ", cal1.add(10,10));
console.log("Adding 3 numbers from Cal2 object: ", cal1.add(10,20,30));
