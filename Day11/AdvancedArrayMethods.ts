// Advanced Array Methods
/*
forEach() - Executes a function once for each array element
map()     - Create a new array with the result of calling the function on every element of an array
filter()
reduce()
some()
every()

*/



// 1. forEach() - Executes a function once for each array element
// It takes function as a parameter

// Syntax: array.forEach(function(currentValue, index, array) {} )

// currentValue - The current element being processed in the array
// index (optional) - The index of the current element being procedded in the array
// array (optional) - The array the current element belongs to.

/*
let fruitsss: string[] = [ 'apple', 'banana', 'orange', 'mango', 'papaya', 'graps' ];

//console.log("Printig fruits along index using traditional for loop...");
//for(let i in fruitsss) { console.log(`Index: ${i}, Fruit name is: ${fruitsss[i]}`); }

console.log("Printig fruits along index using forEach loop...");

//Ex1: Printing element only using forEach loop
fruitsss.forEach((element) => {
    console.log("Fruit name: ", element);
})

//Ex2: Printing index and element using forEach loop
fruitsss.forEach((element, index) => {
    console.log(`Index: ${index}, Fruit name is: ${element}`);
})

// Ex3: Convert string to Upper Case
fruitsss.forEach((element) => {
    console.log(element.toUpperCase());
})
*/



// 2. map() - Create a new array with the result of calling the function on every element of an array
// It takes function as a parameter
// Return the same number of elementss that we have in original array

// Syntax: array.map(function(currentValue, index, array) {} )

/*
// Ex1: Get square of all the numbers in an array. Ex: [1,2,3] then result should be [1,4,9]
let numArray1: number[] = [1, 2, 3];

let squareArray = numArray1.map((element) =>  element * element )

console.log("Original Array: ", numArray1);
console.log("Square Array: ", squareArray);

// Ex2: Double each number
let doubleValue = numArray1.map((element) => element * 2);
console.log("Double number: ", doubleValue);
*/



// 3. filter() - Create a neew array with all the elements that pass/satisfy the function
// IIt takes function as a parameter.
// Returns either same or fewer number of elements compared to original array.

/*
// Ex1: Get the only even numbers from an array
let numberArray: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let evenArray = numberArray.filter((element) => {
    return element%2 == 0;
})

console.log("Even Array", evenArray);

// Ex2: Get the only numbers greater than 3 from an array
let greaterArray = numberArray.filter((element) => {
    return element > 3;
})

console.log("Values greater than 3: ", greaterArray);
*/



// 4. reduce() - Applies a function on every element of an array and return a single value.

//Syntax: array.reduce(function(accumulator, currentValue, index, array) {} )

// accumulator  - The accumulator value from previous iteration
// currentValue - The current element being processed

/*
// Ex1: Get the total of all the elements in an array
let numberArray2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let calculatedValue = numberArray2.reduce((total, element) => {
    
    return (total + element);
    //total = total + element; //return total;

}, 0)   //Here 0 is the default value of accumulator

console.log("Total callculated value: ", calculatedValue);
*/



// 5. some() - Checks if any element satisfies a condition
// Returns true if atleast one element passes the condition, else false

// Syntax: array.some(function(currentValue, index, array) {} )

/*
// Ex1: Check array contains negative values
let numberArray3:number[] = [1, 2, 3, 4, 4, 5, 6, 7, 8];

let negativeStatus = numberArray3.some((element) => element < 0 )
console.log("Is Array contains Negative Value..? : ", negativeStatus);  // true

// Ex2: Check array contains negative values
let numberArray4:number[] = [1, 2, -3, -4, 4, 5, 6, -7, 8];

let positiveStatus = numberArray4.some((element) => element < 0 )
console.log("Is Array contains Positive Value..? : ", positiveStatus);  // true

let negCheckStatus = numberArray4.some((element) => element < 0 )
console.log("Is Array contains Negative Value..? : ", negCheckStatus);  // true
*/



// 6. every() - Checks if all elements satisfy a condition
// Returns true if all elements pass the condition, else false

// Syntax: array.every(function(currentValue, index, array) {} )

// Ex1: Check all elements are even
let numArray5:number[] = [ 2, 4, 4, 6, 8];
let allEven = numArray5.every((element) => element%2 == 0 );

console.log("Is all numbers are even..? :", allEven);  // true

// Ex2: Check all greater than 1
let numArray6:number[] = [ 2, 3, 4, 5];
let allGreaterThanOne = numArray6.every((element) => element > 1 );

console.log("Is all numbers are Greater than one..? :", allGreaterThanOne);  // true

// Ex3: Check all elements are Positive
let numArray7:number[] = [ 1, 2, 3, 4, 5];
let allPositive = numArray7.every((element) => element > 0 );

console.log("Is all numbers are Positive..? :", allPositive);  // true
