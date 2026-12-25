/*
OBJECT
------
Object contains properties and behaviour.
Object contains variable & methods
Object is collection of key and value pairs.

Ex:

employee --  name, designation, salary, department [variables]
             bonus(), getMemberDetails(), setDetails()  [methods]

student -- name, sid, grade
           getDetails(), setDetails()

           

Different ways to create and object in JS/TS
---------------------------------------------
1. Using 'object' type - Directly define the values for variable  (JS/TS)
2. Inline Type Object - We also define the datatype of the keys (TS)
3. Using type aliases (TS)
4. Using the classes  (JS E16/TS)

*/


// ===========================================================================

// 1. using object type - directly define the values for variable
// The TypeScript 'object' type represents all values that are not in primitive types.

/*
let employee = {
    name: "John",
    age: 30,
    salary: 50000,
    job: "Engineer"
}
*/

let employee = {
    name: "John",
    age: 30,
    salary: 50000,
    job: "Engineer",
    getDetails: function():string  {
        return `${this.name} is a ${this.job} earning ${this.salary}`
    }
}

console.log(typeof employee);   // object

// accessing object - approach 1 (using dot notation)
console.log(employee.name, employee.salary, employee.job);  // John 50000 Engineer
console.log(employee.getDetails());     // John is a Engineer earning 50000

// accessing object - approach 2 (using bracket notation)
console.log(employee["name"], employee["job"], employee["salary"]);     // John Engineer 50000
console.log(employee["getDetails"]());  //John is a Engineer earning 50000

// Modify the value
employee.job = "Manager";
console.log("Modified job is: ",employee.job);  // Modified job is:  Manager


// ===========================================================================

// 2. Inline Type Object - We also define the datatype of the keys (TS)

let student1: {
    name: string,
    age: number,
    grade: string,
    getSummary: () => string
} = {
    name: "John",
    age: 30,
    grade: "A",
    getSummary: function() {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`
    }
}

console.log(student1.getSummary());  // John is 30 years old and scored grade A


let student2: {
    name: string,
    age: number,
    grade: string,
    getSummary: () => string
} = {
    name: "Marry",
    age: 25,
    grade: "A",
    getSummary: function() {
        return `${this.name} is ${this.age} years old and scored grade ${this.grade}`
    }
}

console.log(student2.getSummary());  // Marry is 25 years old and scored grade A



// ===========================================================================

// 3. Using 'type' aliases (TS): allows creating a new name for an existing type

// Example 1:

type Product = {
    name: string,
    price: number,
    getInfo: () => string
};

let book1:Product = {
    name: "Learn Java",
    price: 300,
    getInfo: function() {
        return `${this.name} costs ${this.price}`
    }
}

let book2:Product = {
    name: "Learn Python",
    price: 500,
    getInfo: function() {
        return `${this.name} costs ${this.price}`
    }
}

let book3:Product = {
    name: "Learn JS",
    price: 600,
    getInfo: function() {
        return `${this.name} costs ${this.price}`
    }
}

console.log(book1.getInfo());   // Learn Java costs 300
console.log(book2.getInfo());   // Learn Python costs 500
console.log(book3.getInfo());   // Learn JS costs 600


// Example 2: Intersection Types

type Personal={
        name:string,
        age:number
};
type Contact={
    email:string,
    phone:number
}

type Candidate = Personal & Contact & {
    getContactInfo:() => string;
}


let candid: Candidate = {
    name: "John",
    age: 25,
    email: "test@gmail.com",
    phone: 123456789,
    getContactInfo: function():string {
        return `${this.name} is ${this.age} years old and can be contacted at ${this.email} or ${this.phone}`;
    }
}

console.log(candid.getContactInfo());   // John is 25 years old and can be contacted at test@gmail.com or 123456789


// ===========================================================================


// 4. Using the classes  (JS E16/TS)

class Person{
    ssn:string;
    firstName:string;
    lastName:string;

    constructor(ssn:string, firstName:string, lastName:string) {
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;
    }

    getFullName():string {
        return `${this.firstName} ${this.lastName}`
    }

    getDetails():string {
        return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
    }
}

let person1 = new Person("111222333", "John", "Smith");
console.log( person1.getDetails() );

let person2 = new Person("222333444", "Will", "JD");
console.log( person2.getDetails() );

let person3 = new Person("333444555", "Scott", "D");
console.log( person3.getDetails() );

