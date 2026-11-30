// Get the table body
const tableBody = document.getElementById('studentTable');

// Calculate total score
function calculateTotal(student) {
  return student.midterm + student.final;
}

// Calculate grade
function calculateGrade(total) {
  if (total >= 80) {
    return 'A';
  } else if (total >= 70) {
    return 'B';
  } else if (total >= 60) {
    return 'C';
  } else if (total >= 50) {
    return 'D';
  } else {
    return 'F';
  }
}

// Display all students
function displayStudents() {
  tableBody.innerHTML = '';

  students.forEach(function (student, index) {
    const total = calculateTotal(student);
    const grade = calculateGrade(total);

    const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>

                <td class="score-cell"
                    data-index="${index}"
                    data-field="midterm">
                    ${student.midterm}
                </td>

                <td class="score-cell"
                    data-index="${index}"
                    data-field="final">
                    ${student.final}
                </td>

                <td>${total}</td>
                <td>${grade}</td>
            </tr>
        `;

    tableBody.innerHTML += row;
  });
}

// Click a score cell to edit
tableBody.addEventListener('click', function (event) {
  const cell = event.target.closest('.score-cell');

  if (!cell || cell.querySelector('input')) {
    return;
  }

  const index = Number(cell.dataset.index);
  const field = cell.dataset.field;

  const oldScore = students[index][field];

  // Create number input
  const input = document.createElement('input');

  input.type = 'number';
  input.min = 0;
  input.max = 50;
  input.step = 'any';
  input.value = oldScore;
  input.className = 'score-input';

  // Replace score text with input
  cell.textContent = '';
  cell.appendChild(input);

  input.focus();
  input.select();
});

// Handle Enter and Escape keys
tableBody.addEventListener('keydown', function (event) {
  const input = event.target;

  if (!input.classList.contains('score-input')) {
    return;
  }

  const cell = input.closest('.score-cell');

  const index = Number(cell.dataset.index);
  const field = cell.dataset.field;

  // Press Enter to save
  if (event.key === 'Enter') {
    const newScore = Number(input.value);

    // Validate score
    if (
      input.value.trim() === '' ||
      !Number.isFinite(newScore) ||
      newScore < 0 ||
      newScore > 50
    ) {
      alert('Please enter a score between 0 and 50.');
      input.focus();
      return;
    }

    // Update student data
    students[index][field] = newScore;

    // Refresh table and recalculate total and grade
    displayStudents();
  }

  // Press Escape to cancel
  else if (event.key === 'Escape') {
    displayStudents();
  }
});

// Show students when page loads
displayStudents();
