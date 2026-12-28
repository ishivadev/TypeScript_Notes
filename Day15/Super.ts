// super() - used to invoke immediate parent class constructor
// super - used to invoke immediatte parent class method

// super - cannot be used to invoke the parent class property. (In Java, it is possible)


//Generated from Gemini
/*
`super` in TypeScript inheritance:
- super(...) : Invokes the immediate parent class constructor. Required inside a subclass
  constructor before using `this` (omitting the subclass constructor auto-calls `super()`).
- super.method() : Invokes the immediate parent class method.
- super.property : Not supported for accessing/shadowing parent class fields in TypeScript
  (unlike `super.field` in Java).
*/



class Parent
{
    num:number = 10;

    constructor()
    {
        console.log("This is Parent class constructor.");
    }

    display()
    {
        console.log("This is display() method from Parent class.");
    }
}

class Child extends Parent
{
    num:number = 20;    // overridden

    constructor()
    {
        super();    // this will call parent class constructor (must be called) 
        console.log("This is Child class constructor.");
    }

    show()
    {
        //console.log(super.num); // JS/TS does not support to call Parent class property directly. It is possible only in Java.
        
        console.log(`Number from Child class: ${this.num}`);
        console.log("This is show() from the Child class.");
    }

    display()   // overrided method
    {
        super.display();    // invoke the Parent class method
        console.log("This is display() method from Child class...");
    }
}


let c1 = new Child();

// once the object is created, the constructor will be invoked and below 2 lines will be printed
//This is Parent class constructor.
//This is Child class constructor.


c1.show();  // Child class
c1.display();   // Calls Parent.display(), then Child.display()
console.log(c1.num);   // Child class

