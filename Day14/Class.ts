/*
1. Class 
    - A class is a blueprint which has properties and methods. OR, A blueprint that defines properties (data) and methods (behavior) for creating objects.
2. Read only properties
3. Optional property

4. Static variable and methods
    i). static properties/mehods are common/shared across all the objects
    ii). static properties/methods can be accesse through class name directly
    iii). static properties/methods can be modified using any object
    iv). we cannot use 'this' for static properties, instead we can use class name.
*/


class Student
{
    readonly studendId:number;  // Read-only property (can only be assigned once, inside constructor)
    name:string;    // Regular property
    email?:string;  // Optional property (can be undefined)
    static schoolName:string = "Greenwood High School";  // Static variable shared among all instance/objects


    // Constructor
    constructor(sid:number, name:string, email?:string)
    {
        this.studendId = sid;
        this.name = name;
        this.email = email;     // If we don't pass email then it is undefined
    }


    // Methods
    displayInfo(): void
    {
        console.log("Student ID: ", this.studendId);
        console.log("Student Name: ", this.name);
        
        if(this.email)
        {
            console.log("Student Email: ", this.email);
        }
        else {
            console.log("Email is not provided.");
        }

        console.log("School Name: ", Student.schoolName);   // access static property using class directly
        
    }

    // static method
    static changeSchoolname(newName:string):void 
    {
        Student.schoolName = newName;
    }

}


// Usage (Creating object)
let std1 = new Student(1122, "Ravi");
let std2 = new Student(2233, "Raja", "test@gmail.com");


// Display student info
console.log("Printing Student1 Details......");
std1.displayInfo();

console.log("Printing Student2 Details......");
std2.displayInfo();


// Attempt to modify a read-only property on an instance
// std1.studentId = 111; // TS error: Cannot assign to 'studentId' because it is a read-only property.

// Attempt to access/modify a static member via an instance
// std1.schoolName = "Other"; // TS error: Property 'schoolName' does not exist on type 'Student'.


// Modified school name by directly calling method using class
Student.changeSchoolname("Career Path Academy");

// Display student info after changing School name
console.log("Printing Student Details After Changing th School Name......");
std1.displayInfo();
std2.displayInfo();