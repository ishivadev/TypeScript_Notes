// if condition

/*
if(condition)
{
    //statements
}
*/

// Ex 1: If age is greater than or equal to 18, the message "You are eligible to vote." will be printed.

let age:number = 18;

if(age >= 18)
{
    console.log("You are eligible for vote.");
    
}

// ------------------------------------------------------

// else if

/*
if(condition)
{
    statements;
} else {
    statements;
}
*/

// Ex 2: Print number is even is odd
/*
let num:number = 10;

if(num%2 == 0)
{
    console.log(`${num} Even number`);
} else {
    console.log(`${num} Odd number`);
}
*/


// ------------------------------------------------------

// Nested if else

/*
if(condition 1)
{
    statements;
}
else if (condition 2)
{
    statements;
}
else if (condition 3)
{
    statements;
}
else 
{
    statements;    
}
*/

// Ex 3: Depending on the marks, display appropriate grade.
/*
marks >= 90     Grade A
marks >= 75     Grade B
marks >= 60     Grade C
Grade D
*/

let marks:number = 90;

if( marks >= 90 && marks <= 100)
{
    console.log("Grade A");
} 
else if( marks >= 75 && marks < 90)
{
    console.log("Grade B");
}
else if( marks >= 60 && marks < 75)
{
    console.log("Grade C");
}
else {
    console.log("Grade D");
}


// Ex 4: Browser selection (strict equality operator)

let broswer:string = "chrome";

if( broswer === "chrome")
{
    console.log("Chrome Browser");
} 
else if( broswer === "firefox")
{
    console.log("Firefox Browser");
}
else if( broswer === "edge")
{
    console.log("Edge Browser");
}
else {
    console.log("Other Browser");
}



// ------------------------------------------------------

// Switch case statement

/*
switch (exppression)
{
    case value1: statement;
                 break;
    case value2: statement;
                 break;
    case value3: statement;
                 break;
    default : statements;
}
*/

// Ex 5: Depending oon the value of day, print the corresponding day of the week.
/*
let day:number = 4;

switch(day)
{
    case 1: console.log("Monday");
            break;
    case 2: console.log("Tuesday");
            break;
    case 3: console.log("Wednesday");
            break;
    case 4: console.log("Thursday");
            break;
    case 5: console.log("Friday");
            break;
    case 6: console.log("Saturday");
            break;
    default: console.log("Sunday"); 
}
*/

// Ex 6: The Switch statement can also include an expression

let x:number=10, y:number=5;

switch(x - y)
{
    case 0: console.log("Result is Zero");
            break;
    case 5: console.log("Result is Five");
            break;
    case 10: console.log("Result is Ten");
            break;
    default: console.log("Result in negative value");
    
}