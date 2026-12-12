//let a:number = 10, b:number = 20;

// Arthmetic operations
/*
console.log(a+b);
console.log(b-a);
console.log(a*b);
console.log(b/a);
console.log(a%b);
console.log(5**2);
*/


// Assignment operators

let a=10;
let b=5

//a+=b;   // a=a+b
//console.log(a);


// console.log(a+=b);      // a=a+b --> 15
// console.log(a-=b);      // a=a-b --> 10
// console.log(a*=b);      // a=a*b --> 50
console.log(a/=b);      // a=a/b --> 2
console.log(a%=b);      // a=a%b --> 0



// Relational Operators
// Returs boolean -> true/false
// > < >= <= == != ===(strict equality)

//a=10;
//b=20;
/*
console.log(a>b);   // false
console.log(a<b);   // true
console.log(a<=b);  // true
console.log(a>=b);  // false
console.log(a==b);  // false
console.log(a!=b);  // true
*/



// Difference between ==(equality)   ===(struct equality)

let num1:any = 10;
let num2:any = "10";

console.log(num1 == num2);  // true (only compare values)
console.log(num1 === num2); // false (compares the values & Type)



// Logical Operatoors  &&  ||  !
// returns true/false (boolean)
// works between boolean variables
/*
b1       b2      &&      ||      !b1
true    true    true    true    false
true    false   false   true    
false   true    false   true    true
false   false   false   false
*/

let b1:boolean = true;
let b2:boolean = false;

console.log(b1 && b2);  // false
console.log(b1 || b2);  // true
console.log(!b1);   // false
console.log(!b2);   // true



// Combination of Logical & Relational Operators

console.log(20>10 && 10>5);     // true
console.log(10<20 || 5>10);     // true

