const user = {
    name:"Arunabh",
    age:25,
    address:{
        city:"Kathmandu",
        zip:446000
    }
}

const {name,age} = user;
console.log(name);
console.log(age);

const {address,address :{city,zip}} = user;
console.log(address);
