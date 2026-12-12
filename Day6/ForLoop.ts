// For Loop: A for loop is typically used when the number of iterations is known beforehand.

/* Syntax

for( initilization; conditionl increment/decement)
{
    // statement or conditions
}

*/

// Ex 1: Print from 1.......10
/*
let i:number = 1;

for( i; i <= 10; i++)
{
    console.log(i);  
}
*/

// Ex 2: Print even bumbers between 1......10
/*
//Method 1
for(let i=2; i <= 10; i+=2)
{
    console.log(i);
}
*/

/*
//Method 2
for(let i=2; i <= 10; i++)
{
    if(i %2 == 0)
    {
        console.log(i);
    }
}
*/

// Ex 4: Print from 10, 9, 8......1
/*
for(let i=10; i >= 1; i--)
{
    console.log(i);
}
*/

/*
// Ex 5: 
let i:number;   // global

for(i=1; i <= 5; i++)
{
    console.log(i);
}

console.log(i);
*/