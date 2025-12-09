// Arrays are the collection of similar datatypes and each element of an array is referenced by a particular index number.
// The total number of variables in array decide the length of an array
// The very first index or an array always starts from 0 and the last index is length-1

// const array1: number[] = [1,2,3,4,5,6,7];
// console.log(array1.length);
// console.log(array1[4]);


// This is a way of creating an array and stating that it should have 10 elements
const numbers: number[] = new Array(10);

// The below is assigning the elements manually with particular indexes to the array, after this section I will use a "for loop" to add elements into this array
// numbers[0] = 1;
// numbers[2] = 2;
// numbers[9] = 10;

// console.log(numbers);  // We get the following output   [ 1, <1 empty item>, 2, <6 empty items>, 10 ]


for(let i=0; i<numbers.length; i++){

    numbers[i] = Math.floor(Math.random()*100)+1;
    // console.log(numbers[i]);   this step will console log the numbers inside the loop
}

// The step below will console log the numbers outside the loop
// for(const number of numbers){
//     console.log(number);
// }

// Printing elemets in an array in a reverse order
for(let i=numbers.length-1; i>=0; i--){
    console.log(numbers[i])
}