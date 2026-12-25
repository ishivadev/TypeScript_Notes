// String - Text value or a combination of characters
/*
1. Single Quote - String Litreal ('SingleQuote')
2. Double Quote - String Literal ("DoubleQuote")
3. backtick (``) - String template - `when we try to yse a string variable isnide another string valye $(variable)`

// index in string starts with 0

'' or "" or `` (backtick)

*/

// Declaration of strings
let str1:string = 'This is a string with single quote';
let str2:string = "This is a string with single quote";
let str3:string = `This is a string with backtick`;

console.log(str1);
console.log(str2);
console.log(str3);


// When to use backtick
/*
let num:number = 10;

console.log("Number is: ", num);    // valid
console.log("Number is: ${num}");   // not valid
console.log('Number is: ${num}');   // not valid
console.log(`Number is: ${num}`);   // valid
*/

// =================================================================

// String Methods
//----------------

let str:string = "Hello, TypeScript";

//1. length - find the length of a string (how many number of characters)
console.log("Length of a string: ", str.length);    // 18


//2. toUppercase() and toLowerCase()
console.log("Applying the Upper Case Method: ", str.toUpperCase() );    // HELLO, TYPESCRIPT
console.log("Applying the Lower Case Method: ", str.toLowerCase() );    // hello, typescript


//3. charAt(index) and indexOf(string)
console.log(str.charAt(4) );        // o
console.log(str.indexOf("Type"));   // 7


//4. substring(starting index, ending index)
// ending index is exclusive
console.log("Subsrting: ", str.substring(2,5));     // llo


//5. include() - retur true or false (boolean)
// "Hello, TypeScript"
console.log(str.includes("Type"));      // ture
console.log(str.includes("Script"));    // ture
console.log(str.includes("Llo"));       // false
console.log(str.includes("llo"));       // ture


//6. startsWith() and endsWith() - return a boolean value(true/false)
console.log("Starts with: ", str.startsWith("Hello"));      // ture
console.log("Ends with: ", str.endsWith("pt"));             // ture
console.log("Ends with abc: ", str.endsWith("abc"));        // false


//7. replace()
// "Hello, TypeScript"
console.log("Replaced string: ", str.replace("TypeScript","World"));   // Hello, World


//8. split() - break the string into multiple parts based on the delimeter, returns an array

//Ex1:
let word:string[] = str.split(" ");
console.log("After splitting string: ", word);

//Ex2:
let mystring:string = "abc@gmail.cpm,xyzabc";

let arr = mystring.split(",");

console.log("Email: ", arr[0]);
console.log("Password: ", arr[1]);


//9. trim(), trimStart(), trimEnd()

mystring = "    welcome to typescript      ";

console.log("Original string: ", mystring);     // "     welcome to typescript     "
console.log("trim string: ", mystring.trim());  // "welcome to typescript"
console.log("trimStart string: ", mystring.trimStart());    // welcome to typescript    "
console.log("trimEnd string: ", mystring.trimEnd());    // "   welcome to typescript


//10. concat()

str1 = "welcome";
str2 = " to typescript";
str3 = " and javascript";

console.log("After concatenationn: ", str1.concat(str2));   // welcome to typescript
console.log("After concatenation: ", str1+str2);    // welcome to typescript
console.log("welcome".concat(" to typescript"));    // welcome to typescript
console.log(str1.concat(str2).concat(str3));      // welcome to typescript and javascript



// Concept of string imutability ( immutable: cannot change original )


let num = 10;
let res = num+5;
console.log(res);   // 15
console.log(num);   // 10

str1 = "welcome";
let modifiedString = str1.concat(" to typescript"); // the original string will not overide
console.log(str1);


