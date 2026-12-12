// Variable : Container which can hold/store some data

// var, let, const

// Syntax:      keywword variableName : data type(optional) = value
// Ex:          var age:number = 20
// Ex:          var age = 20


/*
    1) Scope
    2) Declaration/value Assignment
    3) Re-declaration
    4) Re-initialization / Re-assignment
    5) Hoisting
*/

// var - We don not use this Modern JS/TS. Avoid var bacause it has functionn scope and can lead to unexpected behaviour
// let - Use let when you need a variable that can changes
// const - Use const when the variable value should not change


// 1) Scope - Accessible area (Functional Scope (var) & Block Scope (let, const))

    // Ex 1: var (Functional Scope)
    /*
    function varScope()
    {
        if(true)
        {
            var msg = "Hello World";
            //console.log(msg);     //will access
        }
        console.log(msg);   // will also access
    }

    varScope();
    */

    // Ex 2: let and const (Block Scope)
    /*
    function blockScope()
    {
        if(true)
        {
            let msg = "Hello World";
            const greet = "Welcome";
            console.log(msg);       //will access
            console.log(greet);     //will access
        }
        //console.log(msg);       // cannot access
        //console.log(greet);     // cannot access
    }

    blockScope();
    */


    // Ex 3: Scope Difference
    /*
    function scopeDiff()
    {
        if(true)
        {
            var num1 = 10;
            let num2 = 20;
            const num3 = 30;
            console.log(num1);     //will access
            console.log(num2);     //will access
            console.log(num3);     //will access
        }
        console.log(num1);     //will access
        // console.log(num2);     // cannot access
        // console.log(num3);     // cannot access
    }

    scopeDiff();
    */


// 2) Declaration/value Assignment

    // Ex 1: var can be decalred without initialization
    /*
    var x;  // declaration
    console.log(x); //undefined
    x=10;   // initilization   
    console.log(x); 
    */

    // Ex 2 : let can be declared without initialization
    /*
    let y;  // declaration
    console.log(y); //undefined
    y=20;   // initilization 
    console.log(y);
    */
    
    // Ex 3; const must be initilized at the time of declaration
    /*
    //const z; // incorrect
    const z=3;
    console.log(30);
    */


// 3) Re-declaration
// var - allows the Re-declaration
// let and const - not allows the Re-declaration (making code safer)


    // Ex 1 : var allows the re-declaration
    /*
    var city = "New York";
    var city = "Los Angeles";
    console.log(city);
    */

    // Ex 2 : let - not allowed re-declaration
    /*
    let country = "India";
    let country = "US";
    console.log(country);
    */

    // Ex 3 : const - not allowed re-declaration
    /*
    const planet = "Earth";
    const planet = "Mars";
    console.log(planet);
    */



// 4) Re-initialization / Re-assignment
// var and let - Re-assignment Allowed
// const - re-assignment Not allowed (Only constants allowed - cannot change the value)

    // Ex 1 : var allows re-assignment
    /*
    var age = 25;
    age = 30; // allowed
    console.log(age);
    */

    // Ex 2 : let allows re-assignment
    /*
    let age = 25;
    age = 20;   // allowed
    console.log(age);
    */

    // Ex 3 : const not allows re-assignment
    /*
    const age = 30;
    age = 30;   // not allowed
    */



// 5) Hoisting - var (Hointed with undefined)

/*
console.log(a); // undefined
var a = 10;
console.log(a);
*/

/*
console.log(a); // Not initilized
let a = 10;
console.log(a);
*/

/*
console.log(a); // Not initilized
const a = 10;
console.log(a);
*/
