const loadButton = document.querySelector("#load-data");
const studentsList = document.querySelector("#students");
const jsonOutput = document.querySelector("#json-output");

const students = [
  { name: "Anna", score: 92, active: true },
  { name: "David", score: 78, active: true },
  { name: "Klára", score: 64, active: false },
];

function renderStudents() {
  studentsList.innerHTML = "";

  students.forEach((student, index) => {
    const item = document.createElement("li");
    item.textContent = `${index + 1}. ${student.name} má ${student.score} bodů. Aktivní: ${student.active ? "ano" : "ne"}`;
    studentsList.append(item);
  });

  jsonOutput.textContent = JSON.stringify(students, null, 2);
}

loadButton.addEventListener("click", renderStudents);

