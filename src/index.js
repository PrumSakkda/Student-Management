let students = [
      { name: "Prum Sakkda", grade: "A" },
      { name: "Kim Seak", grade: "A" }
    ];

    function displayStudents(list) {
      const studentListDiv = document.getElementById('studentList');
      studentListDiv.innerHTML = "";
      list.forEach(s => {
        const card = document.createElement('div');
        card.className = "bg-white border rounded-xl shadow p-4";
        card.innerHTML = `
          <h2 class="text-lg font-bold">${s.name}</h2>
          <p class="text-gray-600">Grade: ${s.grade}</p>
        `;
        studentListDiv.appendChild(card);
      });
      document.getElementById('studentCount').innerText = list.length;
    }

    function addStudent() {
      const name = document.getElementById('nameInput').value.trim();
      const grade = document.getElementById('gradeInput').value.trim().toUpperCase();
      if (name && grade) {
        students.push({ name, grade });
        displayStudents(students);
        document.getElementById('nameInput').value = "";
        document.getElementById('gradeInput').value = "";
      } else {
        alert("Please enter both name and grade.");
      }
    }

    function filterStudents() {
      const grade = document.getElementById('filterGradeInput').value.trim().toUpperCase();
      if (grade) {
        const filtered = students.filter(s => s.grade === grade);
        displayStudents(filtered);
      } else {
        alert("Please enter a grade to filter.");
      }
    }

    function showAllStudents() {
      document.getElementById('filterGradeInput').value = "";
      displayStudents(students);
    }

    displayStudents(students);