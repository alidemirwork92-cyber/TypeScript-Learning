//create a 2X3 2D array (2 rows & 3 columns)

const myArray: number[][] = [

    [10,11,12],
    [13,14,15]

];

//accessing any specific element
// console.log(myArray[1][1]); // Result is 14
// console.log(myArray[0][1]); // Result is 11
// console.log(myArray[0][2]); // Result is 12
// console.log(myArray[1][2]); // Result is 15

//getting the number of rows
// console.log(myArray.length);  // Result is 2 


//Iterating through the 2D array (VERY DIFFICULT HERE BUT IT's NOT USED MUCH IN AUTOMATION SO DON't WORRY)
// "for loop" that's nested is written for running of the columns 
// but the initial "for loop" is running for the rows
for(let i=0; i<myArray.length; i++){
    for(let j=0; j<myArray[i].length; j++){

        console.log(myArray[i][j]+" ");
    }
    console.log();
}