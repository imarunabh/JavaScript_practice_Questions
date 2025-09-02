async function fetchPostTitle(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const posts = await response.json();
        posts.forEach(posts=>console.log(posts.title));
    }
    catch(error){
        console.log("Error fetching posts:", error);
    }
}

fetchPostTitle();