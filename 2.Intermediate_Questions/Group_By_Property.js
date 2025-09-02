let students = [
  { name: "Alice", grade: "A" },
  { name: "Bob", grade: "B" },
  { name: "Charlie", grade: "A" },
  { name: "David", grade: "C" },
  { name: "Eve", grade: "B" }
];

students.reduce((acc,student)=>{
    let grade = student.grade;
    if(!acc[grade]){
        acc[grade] = [];
    }
    acc[grade].push(student);
    return acc;
},{});


console.log(students);