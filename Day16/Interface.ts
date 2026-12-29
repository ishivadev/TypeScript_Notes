/*
Interface:-
1. An Interface in TypeScript is a way to define the structure of an object.
2. It tells the compiler what properties and methods an object should have.
3. It's like a blueprint for objects.

Abstract method: we only create signature of the method (there is no implementatio)

Syntax:
interface <interfaceName>
{
    properties
    abstract methods
}

1. Regular properties
2. Optional properties
3. Readonly properties & function types
4. Extending interfaces
5. Class implements interface

*/


// Example 1: Basic interface

interface Person_E
{
    name: string;
    age_val: number;
}

let student: Person_E = {
    name: "John",
    age_val: 20
}

console.log(student.name);      // John
console.log(student.age_val);   // 20
console.log(student);           // { name: 'John', age_val: 20 }



// Example 2: Optional Properties (?)

interface Employee_E
{
    id:number;
    name:string;
    department ?: string    // optional property
}

let emp1: Employee_E = {
    id: 1001,
    name: "John"
}

let emp2: Employee_E = {
    id: 1002,
    name: "Will",
    department: "accounts"
}

console.log(emp1.id, emp1.name);

console.log(emp2.id, emp2.name, emp2.department);



// Example 3: Readonly Properties (readonly to prevent modification) & Function type

interface Book
{
    title: string;
    readonly  isbn:string;

    display():void;  // abstract method
}

let b1:Book = {
    title: "Learn Playwright",
    isbn: "1123-ABC",

    display() {
        console.log(`Book name is ${this.title} and ISBN no is ${this.isbn}`);
    }
}

console.log(b1.isbn);   // 1123-ABC
console.log(b1.title);  // Book name is Learn Playwright and ISBN no is 1123-ABC
b1.display();

console.log("After changing values...!!");

b1.title = "Learn TypeScript...";
console.log("After changing title: ", b1.title);

//b1.isbn = "123-XYZ"; // Error: cannot assign to 'isbn' because it is a read-only property



// Example 4: Extending Interfaces (Inheritance is applicable)
/*
// Parent interface
interface Animal
{
    name: string;
}

//Child interface
interface Dog extends Animal 
{
    color: string;
}

let mydog: Dog = {
    name: "Buddy",
    color: "Black"
}

console.log(mydog.name, mydog.color);   // Buddy Black
*/



// Example 5:
// class can extends another class
// iterface can extends another interface


// class can implement interface

interface Animal
{
    name: string;
    sound(): void;
}

class Dog implements Animal
{
    name: string;   // inherited from interface Animal
    color: string;  // property belongs to dog

    constructor(name:string, color:string)
    {
        this.name = name;
        this.color = color;
    }

    sound() {
        console.log("Bark...");
    }
}

let pet = new Dog("Tommy", "Black");
console.log(pet.name);
console.log(pet.color);

pet.sound();