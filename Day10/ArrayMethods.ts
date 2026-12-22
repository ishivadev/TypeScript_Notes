// Array Methods
/*
length - attribute (not a method)
1. push() - Adds single/multiple elements to the end of an array
2. pop() - Remove the LAST element from an array
3. shift() - Remove the FIRST element from an array
4. unshift() - Adds single/multiple elements to the beginning of an array
5. concat() - Combines two or more arrays. (Returns a new combine array)
6. slice() - Extracts a section of an array (Returns a new arrays)
7. splice() - Adds/removes elements from an arrays from everywhere
8. indexOf() - Finds the index of an element, if element not found then return -1
9. includes() - Checks if an element exists [ returs, True or False ]
10. toString() - Converts array to string

*/


let numbers: number[] = [1, 2, 3, 4];
let fruits: string[] = ["apple", "banana", "orange", "mango", "papaya", "graps"];

console.log("Original Numbers Arrays: ", numbers);
console.log("Original Fruits Arrays: ", fruits);


// length - attribute (not a method)

//console.log("Size of the number array: ", numbers.length);
//console.log("Size of the fruits arrays: ", fruits.length);



// 1. push() - Adds single/multiple elements to the end of an array
// Syntax: array.push(element1, ..., elementN)
/*
numbers.push(5,6);
console.log("Number Arrays after PUSH new elements: ", numbers);
*/


// 2. pop() - Remove the LAST element from an array
// Syntax: array.pop()

//numbers.pop();
//console.log("Number Arrays after remove last element: ", numbers);



// 3. shift() - Remove the FIRST element from an array
// Syntax: array.shift()
/*
let firstNumber = numbers.shift();
console.log("Removed Number: ", firstNumber);
console.log("Number Arrays after remove first element: ", numbers);
*/



// 4. unshift() - Adds single/multiple elements to the beginning of an array
// Syntax: array.unshift(element1, ..., elementN)
/*
fruits.unshift("kiwi", "pear");
console.log("After adding elementing in the beginning using UNSHIFT method: ", fruits);
*/



// 5. concat() - Combines two or more arrays. (Returns a new combine array)
// Syntax: array.concat(array1, ..., arrayN)
/*
let combineArrays =  numbers.concat( [7,8], [9] );
console.log("Concatenated Array: ", combineArrays);
*/



// 6. slice() - Extracts a section of an array (Returns a new arrays)
// Starting index starts from zero
// Ending Index will be exclusive. Ex: If 3 is Ending Index It will consider 2  (3-1=2)
// Syntax: arrays.slice(start, end)
/*
let extractedArray1 = fruits.slice(1,3);
let extractedArray2 = fruits.slice(1,5);
console.log("Extracted Array1 after using SLICE: ", extractedArray1);
console.log("Extracted Array2 after using SLICE: ", extractedArray2);
*/



// 7. splice() - Adds/removes elements from an arrays from everywhere
// Syntax: array.splice(start, deleteCount, item1, ..., itemN)  
// start: start index, 
// deleteCount: how many element to delete from starting index
// item: addition of element in the place from where the element are ddeleted

/*
// Ex: 1
let removedElements = fruits.splice(1, 2); // here 1 is starting index, 2 is represnt how many elements to be removed
console.log("Fruit Arrays after splice: ", fruits);  // [ 'apple', 'mango', 'papaya', 'graps' ]
console.log("Removed elements: ", removedElements);  // [ 'banana', 'orange' ]
*/
/*
// Ex: 2 [Both addition and removal]
let removedElements2 = fruits.splice(1, 3, "f1", "f2");
console.log("Fruit Arrays after splice: ", fruits);  // [ 'apple', 'f1', 'f2', 'papaya', 'graps' ]
console.log("Removed elements: ", removedElements2);
*/



// 8. indexOf() - Finds the index of an element, if element not found then return -1
// Syntax: array.indexOf(searchElement)  OR  array.indexOf(searchElement, Starting index)
/*
// Ex1
let bananaIndex = fruits.indexOf("banana");
console.log("Index of Banana: ", bananaIndex);

// Ex2
let papayaIndex = fruits.indexOf("sugarcan");
console.log("Index of Papaya: ", papayaIndex);

// Ex3
let papayaIndex2 = fruits.indexOf("papaya", 3);
console.log("Index of Banana: ", papayaIndex2); // it will start searching "papaya "from 3rd index
*/


// 9. includes() - Checks if an element exists [ returs, True or False ]
// Syntax: array.includes(searchElement, fromIndex)
/*
let isMangoExists = fruits.includes("mango");
console.log("Does fruits includes Mango: ", isMangoExists); // true
*/


// 10. toString() - Converts array to string
// Syntax: array.toString

/*
// Ex1
let numberString = numbers.toString();
console.log("Converted Array to String: ", numberString);

// Ex2
let fruitsString = fruits.toString();
console.log("Converted Array to String: ", fruitsString);
*/