// We used "void" to indicate that the function does NOT return a  value
// The funtion runs and performs an action (logging)
// But it returns nothing

function printHello(): void {
    console.log('Hello'); 
}
printHello();


function log(msg: string): void{
    console.log(msg);
}
log("Hello Message");


function greet(name: string): string{
    return `Hello", ${name}!`    
}
console.log(greet("Rahul"));


function addition(a: number, b: number) {
    return a + b;
}
console.log(addition(10,20));


function welcome(name: string, age?: number): string{
    //Condtion?          valueIfTrue         : valueIfFalse
    return age? `Hello, ${name}, age ${age}` : `Hello, ${name}`
}
console.log(welcome("Rahul"));
console.log(welcome("Rahul", 30));


// Arrow Functions
const multiplyarrow = (x: number, y:number): number => x * y;
console.log(multiplyarrow(10,10));

//function overloading
function combine(a:string, b:string): string;
function combine(a:number, b:number): number;
function combine(a:number, b:string): string;
function combine(a:number, b:number, c?:string): string;
function combine(a:any, b:any): any{
    return a + b;
}

combine("Rahul", "Arora");
combine(1,10);
combine(1,1,"Rahul");
combine(1,10,"Rahul");