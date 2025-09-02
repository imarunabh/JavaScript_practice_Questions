let arr = [1,2,[3,4,5],[87,4,5,]];

// let result = arr.flat();
// console.log(result);


let result = arr.reduce((acc,next)=>acc.concat(next),[]);
console.log(result);