function addStudent() {
    const nameInput = document.getElementById('name');
    const classSelect = document.getElementById('class');
    const resultDiv = document.getElementById('reg-result');

    const name = nameInput.value.trim();
    const className = classSelect.value;

    if (!name) {
        alert("Please enter a name.");
        return;
    }

    // Load existing students from localStorage
    const students = JSON.parse(localStorage.getItem('students')) || [];
    
    // Generate a simple ID: First letter of class + current count in that class
    const prefix = className.charAt(0).toUpperCase();
    const classCount = students.filter(s => s.class === className).length + 1;
    const id = prefix + classCount.toString().padStart(3, '0');

    // Create and save student object
    const newStudent = { id, name, class: className };
    students.push(newStudent);
    localStorage.setItem('students', JSON.stringify(students));
    
    // Display result to user
    resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
        Registered! Student ID: ${id}
    </p>`;
    
    // Clear input for next entry
    nameInput.value = '';
}

function markAttendance() {
    const idInput = document.getElementById('studentId');
    const resultDiv = document.getElementById('att-result');
    const id = idInput.value.trim().toUpperCase();

    if (!id) {
        alert("Please enter a Student ID.");
        return;
    }

    const students = JSON.parse(localStorage.getItem('students')) || [];
    const attendance = JSON.parse(localStorage.getItem('attendance')) || [];

    // Find if the student exists
    const student = students.find(s => s.id === id);

    if (!student) {
        resultDiv.innerHTML = `<p style="color: #fa3e3e; margin-top: 10px;">Error: ID ${id} not found.</p>`;
        return;
    }

    // Add attendance log entry
    const entry = {
        date: new Date().toLocaleString(),
        id: student.id,
        name: student.name,
        className: student.class
    };

    attendance.push(entry);
    localStorage.setItem('attendance', JSON.stringify(attendance));

    resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
        Success! Attendance marked for ${student.name}.
    </p>`;
    
    idInput.value = '';
}