let arr = [10,222,33,467,556,64,73,877,945,140];
let largest = Number.MIN_VALUE;
for(let i=0;i<arr.length;i++){
    if(arr[i]>largest){
        largest = arr[i];
    }
}

console.log(largest);