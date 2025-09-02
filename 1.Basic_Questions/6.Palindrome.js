let str = "madam";
console.log(isPalindrome(str));

function isPalindrome(s){
    for(let i = 0;i<str.length/2;i++){
        if(str[i]!=str[str.length-1-i]){
            return false;
        }
    }
    return true;
}