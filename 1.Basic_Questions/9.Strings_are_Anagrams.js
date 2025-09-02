let str1="listen";
let str2="silent";

console.log(areAnagrams(str1,str2));

function areAnagrams(s1,s2){
    let var1 = new Array(26).fill(0);
    var1.fill(0,26);
    for(let i=0;i<s1.length;i++){
        var1[s1.charCodeAt(i)-'a'.charCodeAt(0)]++;
    }

    for(let i=0;i<s2.length;i++){
        var1[s2.charCodeAt(i)-'a'.charCodeAt(0)]--;
    }

    for(let i=0;i<26;i++){
        if(var1[i]!==0){
            return false;
        }
    }
    return true;
    
}