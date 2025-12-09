/*
Loops - the way of repeating lines of codes until the loop condition is met

While loop
Do-while loop
For Loop
Nested loop
ForEach


*/

//while loop - repeats a block of code until the condition is true, usually used when the number of iterations are unknown

// let i = 1;
// while(i <=10){
//     console.log(i);
//     i++;
// }


// do-while loops --> at least for one time irrespective of the condition

// let i = 1;
// do{
//     console.log("Count is: "+i);
//     i++
// }while(i<=10)


// for loop ---> number of iterations are known

// for(let i=1; i<=10; i++){
//     console.log(i);
// }



// Nesting of loops is the placing of one loop inside another loop is known as nesting of loops.
// When working with nesting loops, the outloop will change only when the inner loop is completely finished.
// let numA = 0;

// while (numA < 3){
    
//     for(let numB = 0; numB < 4; numB++){
        
//         let numC = 0;
        
//         do{
//             console.log(`numA--->${numA} numB--->${numB}  numC--->${numC}`)
//             numC++    
                
//         } while (numC < 5);
//     }
//     numA++;
// }

// Output will be the following basically 
// numA--->0 numB--->0  numC--->0
// numA--->0 numB--->0  numC--->1
// numA--->0 numB--->0  numC--->2
// numA--->0 numB--->0  numC--->3
// numA--->0 numB--->0  numC--->4
// numA--->0 numB--->1  numC--->0
// numA--->0 numB--->1  numC--->1
// numA--->0 numB--->1  numC--->2
// numA--->0 numB--->1  numC--->3
// numA--->0 numB--->1  numC--->4
// numA--->0 numB--->2  numC--->0
//...


const fruits = ["Apple","Banana","Mango"];

// fruits.forEach((fruit) => {
//     console.log(" I like ", fruit)
// });

fruits.forEach((fruit,index) => {
    console.log(index+1+" I like ", fruit)
});






