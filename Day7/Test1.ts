let printVal = (...ele:(number | String)[]): void => 
{
    for(let i=0; i < ele.length; i++)
    {
        console.log(ele[i]);
        
    }
}

printVal(2, 4, 5, 6, "Test");