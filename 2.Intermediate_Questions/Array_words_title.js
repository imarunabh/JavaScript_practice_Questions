function title(str){
    return str
    .toLowerCase()
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

let words = ["hello world", "javaScript is FUN", "the lord of the rings"];
 
let result = words.map(title);
console.log(result);