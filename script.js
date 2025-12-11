// P1: Check Even or Odd Write a function checkEvenOdd(num) that prints:

// "Even" if the number is even

// "Odd" if the number is odd
// ------------------------------------------------------
function checkEvenOdd(num) {
    if (num % 2===0) {
        console.log("Even number");
        
    } else {
        console.log("Odd number");
        
    }
    
}
checkEvenOdd(20)
checkEvenOdd(55)
// ------------------------------------------------------


// P2: Calculate Square 

// Create a function square(n) that returns the square of a number.
// --------------------------------------------------------

function square(n){
    return n*n
}
console.log(square(5));
console.log(square(6));
// --------------------------------------------------------

// P3: Print Table of a Number
//  Create a function printTable(n) that prints the multiplication table of the number up to 10.  
// -----------------------------------------------------
function printTable(n) {
    for (let i = 1; i <=10 ; i++){
1       
console.log(`${n} X ${i} = ${i*n}`);
    }
    
}
printTable(80)
// -----------------------------------------------------

// P4: Find the Maximum of Two NumbersCreate a function findMax(a, b) that returns the larger of two numbers.
// ---------------------------------------------------
function findMax(a,b){
    if (a>b) {
        return a;
        
    } else {
    return b;
        
    }
}
console.log(findMax(20,30));
console.log(findMax(20,10));
// ---------------------------------------------------

// P5: Check if Number is Positive, Negative, or ZeroWrite a function checkNumber(num) that logs



// "Positive" if the number is greater than 0

// "Negative" if less than 0

// "Zero" if equal to 0
function checkNumber(num) {
    if (num>0) {
        console.log("positive");
        
    }else if(num<0) {
console.log("negative");
    }else{
        console.log("zero");
        
    }
    
}
checkNumber(50)
checkNumber(-50)
checkNumber(0)