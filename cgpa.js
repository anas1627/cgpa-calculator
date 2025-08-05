function addSubject() {
  const table = document.getElementById('subjectsTable');
  const newRow = table.insertRow();
  newRow.innerHTML = `
    <td><input type="text" placeholder="Subject"></td>
    <td><input type="number" min="1" value="3" class="credit"></td>
    <td>
      <select class="grade">
        <option value="10">O</option>
        <option value="9">A+</option>
        <option value="8">A</option>
        <option value="7">B+</option>
        <option value="6">B</option>
        <option value="0">U</option>
      </select>
    </td>
  `;
}

function calculateCGPA() {
  const credits = document.querySelectorAll('.credit');
  const grades = document.querySelectorAll('.grade');

  let totalCredits = 0;
  let totalPoints = 0;

  for (let i = 0; i < credits.length; i++) {
    const credit = parseFloat(credits[i].value);
    const grade = parseFloat(grades[i].value);

    totalCredits += credit;
    totalPoints += grade * credit;
  }

  const cgpa = (totalPoints / totalCredits).toFixed(2);
  document.getElementById('result').textContent = `🎓 Your CGPA is: ${cgpa}`;
}
