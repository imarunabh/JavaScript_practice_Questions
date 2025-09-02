let arr = [1,2,3,4,5];
//if we are not using curly braces then we dont need to use return keyword
//if we are using curly braces then we need to use return keyword
let sum = arr.reduce((accumulator,currentValue)=>accumulator+currentValue,0)
console.log(sum);