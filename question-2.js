const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
const passingStudents = students.filter((student) => student.score > 50);

const studentScores = passingStudents.map((student) => student.score * 1.1);

const totalScore = studentScores.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0,
);

const result = `Total score is ${totalScore}`;
console.log(result);
