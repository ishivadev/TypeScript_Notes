/*
Inheritance:-
A class can reuse to properties and methods of another class.
Inheritance is a mechanism where one class (child) can inherit the properties and methods of another class (parent).
Inheritance allows you to reuse the functionality of an existing class without rewriting it.


A --- properties + method  (Parent class/ BaseClass / Super Class)
B extends A --- properties + methods  (Child class / derived class / sub class)


Method Overriding:-
A subclass/child class can provide a specific implementation of a method that is already defined in its superclass.
The method must have the same name, return type, and parameters.

*/


// Parent Class
class Car
{
    name:string;
    color:string;
    model:string;

    constructor(name:string, color:string, model:string)
    {
        this.name = name;
        this.color = color;
        this.model = model;
    }

    start()
    {
        console.log("Car Started...");
    }

    stop()
    {
        console.log("Car Stopped...");
    }

    displayInformation()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}`);
    }

}


// Honda - Child Class
class Honda extends Car
{
    year:number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name, color, model);
        this.year = year;
    }

    // Method overriding
    start()
    {
        console.log("Honda started...");
    }

    yom()
    {
        console.log(`Year: ${this.year}`);
    }
}


// Maruti - Child Class
// Child Class
class Maruti extends Car
{
    year:number;

    constructor(name:string, color:string, model:string, year:number)
    {
        super(name, color, model);
        this.year = year;
    }

    // Method overriding
    start()
    {
        console.log("Maruti started...");
    }

    yom()
    {
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, YOM: ${this.year}`);
    }
}


// Usage

// Create Honda Object
let honda = new Honda("Honda", "Black", "A1", 2026);

console.log(honda.name);      // Parent class property will be print
console.log(honda.color);      // Parent class property will be print
console.log(honda.model);      // Parent class property will be print
console.log(honda.year);      // Child class property will be print

honda.start();     // Overrided method will be invoked, because Parent class method is overrided in Child class
honda.displayInformation();    // Parent class method will be invoked
honda.yom();       // Child class method will be invoked
honda.stop();      // Parent class method will be invoked


// Create Maruti Object
let maruti = new Maruti("Maruti", "White", "B1", 2026)

console.log(maruti.name);   
console.log(maruti.color);
console.log(maruti.year);
console.log(maruti.model);

maruti.start();     // Child class method will invoke
maruti.displayInformation();    // Parent class method will be invoked
maruti.yom();   //Name: Maruti, Color: White, Model: B1    // Child class
maruti.stop();      // Parent class method will be invoked


/*
// Parent class variable is holding child class object
let car:Car = new Honda("BMW", "Red", "A8", 2028);

console.log(car.name);  // BMW
console.log(car.model); // A8

car.displayInformation();   //Name: BMW, Color: Red, Model: A8
car.start();    //Honda started...

//car.yom();  // Not accessible yom(), it is defined inside the chiild class but not here in the parent
*/