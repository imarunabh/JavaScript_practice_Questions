class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person{
    constructor(name,age,grade){
        super(name,age);
        this.grade = grade;
    }
    
}

const s = new Student();
s.name="Arunabh";
s.age = 23;
s.grade = "A";
console.log(s);
