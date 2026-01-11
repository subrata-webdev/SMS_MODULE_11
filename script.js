document.addEventListener("DOMContentLoaded", function () {
  let students = [];

  const form = document.getElementById("studentForm");
  const table = document.getElementById("studentTable");
  const editIndex = document.getElementById("editIndex");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const student = {
      name: document.getElementById("name").value,
      dob: document.getElementById("dob").value,
      className: document.getElementById("className").value,
      roll: document.getElementById("roll").value,
      gender: document.getElementById("gender").value,
    };

    if (editIndex.value === "") {
      students.push(student);
    } else {
      students[editIndex.value] = student;
      editIndex.value = "";
    }

    form.reset();
    displayStudents();
  });

  function displayStudents() {
    table.innerHTML = "";

    students.forEach((student, index) => {
      const row = `
                <tr>
                    <td>${index + 1}</td>
                    <td>${student.name}</td>
                    <td>${student.dob}</td>
                    <td>${student.className}</td>
                    <td>${student.roll}</td>
                    <td>${student.gender}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editStudent(${index})">Edit</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
      table.innerHTML += row;
    });
  }

  window.editStudent = function (index) {
    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("dob").value = student.dob;
    document.getElementById("className").value = student.className;
    document.getElementById("roll").value = student.roll;
    document.getElementById("gender").value = student.gender;

    editIndex.value = index;
  };

  window.deleteStudent = function (index) {
    if (confirm("Are you sure you want to delete this student?")) {
      students.splice(index, 1);
      displayStudents();
    }
  };
});
