/*function isEven(n){
    return n % 2 === 0;
}*/

//1
function isEven(n) {
    if (n % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

console.log(isEven(4)); // true
console.log(isEven(5)); // false

//2
const isOdd = n => n % 2 !== 0;

console.log(isOdd(4)); // false
console.log(isOdd(5)); // true

console.log({
  'isEven(1)' : isEven(1), // false
  'isEven(2)' : isEven(2), // true 
  'isOdd(1)' : isOdd(1), // true 
  'isOdd(2)' : isOdd(2), // false
});