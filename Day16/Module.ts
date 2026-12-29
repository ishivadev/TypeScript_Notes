
export let appname = "Calculator";

export function add(a:number, b:number){
    return a+b;
}


export class Formatter
{
    // A static member belongs to the class itself rather than to any instance, allowing you to call it directly via the class name without creating an object
    static toUpper(str:string):string {
        return str.toUpperCase();
    }
}