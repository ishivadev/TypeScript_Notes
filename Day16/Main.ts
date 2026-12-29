import { appname, add, Formatter } from "./Module";

console.log(appname);
console.log(add(2,2));
console.log(Formatter.toUpper("welcome")); // called the method from the class without creating an object (instance), because the static keyword is used
