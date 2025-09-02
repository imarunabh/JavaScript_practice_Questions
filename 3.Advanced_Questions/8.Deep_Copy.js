//[1, [2, 3], 4]
function deepClone(obj){
    if(obj == null || typeof obj != "object"){
        return obj;
    }

    if(obj instanceof Date){
        return new Date(obj.getTime());
    }

    if(Array.isArray(obj)){
        return obj.map(item => deepClone(item));
    }

    let cloneObj = {};
    for(let key in obj){
        if(obj.hasOwnProperty(key)){
            cloneObj[key] = deepClone(obj[key]);
        }
    }
    return cloneObj;
}