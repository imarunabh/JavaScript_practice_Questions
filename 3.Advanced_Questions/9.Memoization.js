function memoize(fn) {
    const cache = new Map();

    return function(...args){
        const key = JSON.stringify(args);
        if(cache.has(key)){
            console.log("Fetching from cache for :",args);
            return cache.get(key);
        }

        console.log("Computing result for:",args);
        const result = fn(...args);
         cache.set(key, result);
    return result;
    }
}