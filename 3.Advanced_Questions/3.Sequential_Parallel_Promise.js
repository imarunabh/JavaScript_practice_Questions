async function sequential(){
    const result1 = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data1 = await result1.json();

    const result2 = await fetch("https://jsonplaceholder.typicode.com/posts/2");
    const data2 = await result2.json();
    console.log(data1,data2);
}

// sequential();

async function parallel(){
    const result1 =  fetch("https://jsonplaceholder.typicode.com/posts/1");
    const result2 =  fetch("https://jsonplaceholder.typicode.com/posts/2");
    const [response1,response2] = await Promise.all([result1,result2]);
    const data1 = await response1.json();
    const data2 = await response2.json();
    console.log(data1);
    console.log(data2);
}

parallel();