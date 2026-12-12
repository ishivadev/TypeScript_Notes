/*
Tuple is TypeScript
-------------------
- A tuple is a fixed-length arrays each element has a specific type.
- It helps in storing multiple fields of different data types together.
*/

/*
// Example 1: tuple with 2 values
let person:[string, number] = ["John", 101];

console.log(person[0]);
console.log(person[1]);
*/



// Example 2: Tuple with multiple values
let users:[string,number,boolean,string,number] = ["Will",102,true,"Smith",105];
//console.log(users);

/*
// Example 3: Iterating over a tuple using a traditional for loop (index-based iteration)
console.log("Printing using tradition for loop...");
for(let i=0; i < users.length; i++)
{
    console.log(users[i]);
}
*/

/*
// Example 4: Interating using a 'for...in' loop (index-based iteration)
console.log("Printing using 'for...in' loop...");
for(let i in users)
{
    console.log(users[i]);
}
*/

/*
// Example 5: Interating using a 'for...of' loop (value-based iteration)
console.log("Printing using 'for...of' loop...");
for(let value of users)
{
    console.log(value);
}
*/


// Example 6: Tuple Arrays (Array of Tuple)

let students:[string,number][] = [ ["John",101], ["Will",102], ["Scott",103] ];
console.log(students);
console.log(students[1]);

// Storing students[1] values to another array

let tp = students[1];
console.log( tp[0] );
console.log( tp[1] );
