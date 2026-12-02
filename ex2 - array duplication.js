const STUDENTS_DATA = [
  { firstName: "An", lastName: "Tinh", batch: 2, age: 20 },
  { firstName: "Bình", lastName: "ngork", batch: 1, age: 22 },
  { firstName: "Cẩm", lastName: "jea", batch: 2, age: 21 },
  { firstName: "An", lastName: "leang", batch: 1, age: 19 }, // Duplicate first name !
];

function updateStudentAge(firstName, lastName, batch, newAge) {
  let student = STUDENTS_DATA.find(
    (s) =>
      s.firstName === firstName &&
      s.lastName === lastName &&
      s.batch === batch
  );

  if (student) {
    student.age = newAge;
  }
  return STUDENTS_DATA;
}

// 1 - Update An age to 30
updateStudentAge("An", "Tinh", 2, 30);

// 2 - Print the updated data
console.log(JSON.stringify(STUDENTS_DATA));
