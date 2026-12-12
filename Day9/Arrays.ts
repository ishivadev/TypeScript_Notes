/*
Arrays in TypeScript
--------------------
- An array is a special type of variable that stores multipe values.
- The values can be of the same data type or different data types.
- Arrays are declared using '[]' or the Generic 'Array<Type>' type.
- Including starts from 0.
- Arrays are an ordered collection of elements.
*/


// Approach 1: using leteral (letareal likes let, string etc)
/*
let names:string[]=[];  // Declaration

// Initialization/assigning values
names[0]="John";
names[1]="Smith";
names[2]="Peter";
names[3]="Scott";


let names:string[] = ["John", "Smith", "Peter", "Scott"];

console.log(names[1]);
console.log(names[0]);
*/



// Approach 2: Using the Generic Array<T> type

let empNames: Array<string> = ["John", "Smith", "Peter", "Scott"];
let empIds: Array<number> = [100, 101, 102, 103];
let empData: Array<string | number> = ["John", 101, 102, "Scott", "Peter"];
let mixedData: Array<any> = [10, "John", null, true, "Will"];


// For loop types used for arrays
// -------------------------------
/*
// Example 1: Iterating over an array using a traditional for loop (index-based iteration)
console.log("Printing EmpNames using Tradiotional For Loop.....");

for(let i=0; i < empNames.length; i++)
{
    console.log(empNames[i]);
}
*/

/*
// Example 2: Printing values using 'For...In' loop (index-based iteration)
console.log("Printing Data using For In Loop.....");

for( let i in empData)
{
    console.log(empData[i]);
}
*/

/*
// Example 3: Printing values using 'For...Of' loop (value-based iteration) 
console.log("Printing Data using For Of Loop.....");

for(let value of mixedData)
{
    console.log(value);
}
*/

// Example 4: Passing an Array to the function
/*
// Search an element in a array using function
function search(ele:number, arr:number[]): boolean
{
    for(let i=0; i < arr.length; i++)
    {
        if( arr[i] === ele)
        {
            return true;
        }
    }
    return false;
} 

let arr:number[] = [10, 20, 34, 30, 11];
console.log(search(30, arr));   // true
console.log(search(50, arr));   // false
*/


// Example 5: A funcion takes and Arrays and returns an array

/* Example 5.1
function capitalizeWords(arr:string[]):string[]
{
    let result:string[] = [];

    for(let i=0; i < arr.length; i++)
    {
        result[i] = arr[i].toUpperCase();
    }
    return result;
}

let arr:string[]=["abc","xyz","mno"];
console.log(capitalizeWords(arr));
*/

// Example 5.2: Storing the changes string to same array

function capitalizeConverstion(arr:string[]):string[]
{
    for(let i=0; i < arr.length; i++)
    {
        arr[i] = arr[i].toUpperCase();
    }
    return arr;
}

let arr:string[]=["js","ts","docker"];
console.log(capitalizeConverstion(arr));