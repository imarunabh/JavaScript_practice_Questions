const person = {name:"Alice"};

function greet(greeting,punctuation){
    console.log(`${greeting},${this.name}${punctuation}`);
}

const greetAlice = greet.bind(person,"Hello");
greetAlice("!");