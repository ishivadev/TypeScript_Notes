/*
public: Accessible from anywhere—inside the class, inside subclasses, and on instances from outside code. (This is TypeScript's default when no modifier is written.)

protected: Accessible inside the declaring class and its subclasses, not directly on an instance from outside code. (Instance like, emp.age)

private: Accessible only inside the declaring class, not in subclasses and not on instances from outside code.

*/


// Parent Class
class Person
{
    public name: string;   // public property -- accessible anywhere
    protected age: number;    // protected property - accessible within the class and its subclass
    private ssn: number;    // private property - accessible only within this class

    constructor(name:string, age:number, ssn:number)
    {
        this.name = name;
        this.age = age;
        this.ssn = ssn;
    }

    displayInfo()
    {
        console.log("Name: ", this.name);
        console.log("Age: ", this.age);
        console.log("SSN: ", this.ssn);
    }

}


// Child class
class Employee extends Person
{
    private employeeId:number;

    constructor(name:string, age:number, ssn:number, employeeId:number)
    {
        super(name, age, ssn)
        this.employeeId = employeeId;
    }

    showEmployeeDetails()
    {
        console.log(this.name); // protected - accessible 
        console.log(this.age);  // protected - accessible in class and subclass
        //console.log(this.ssn);  // private   - not accessible, 'ssn' is private and only accessible within class 'Person'
        console.log(this.employeeId);   // private - accessible in the class
        
    }
}


let emp = new Employee("John", 30, 1211221, 101);

emp.displayInfo();
emp.showEmployeeDetails();

console.log(emp.name);        // OK: public
// console.log(emp.age);      // TS error: protected (not accessible on instance outside class/subclass)
// console.log(emp.ssn);      // TS error: private (only accessible inside Person)