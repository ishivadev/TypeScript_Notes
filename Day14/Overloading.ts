// Method Overloading and Constructor Overloading in Typescript


class Calculator
{

    // COnstructor Overloading
    constructor();  // default constructor
    constructor(a:number, b:number) // Parametrized constructor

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
