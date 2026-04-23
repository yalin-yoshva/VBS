// Helper functions to manage data in localStorage
function getStudents() { return JSON.parse(localStorage.getItem('students')) || []; }
function getAttendance() { return JSON.parse(localStorage.getItem('attendance')) || []; }
function saveStudents(data) { localStorage.setItem('students', JSON.stringify(data)); }
function saveAttendance(data) { localStorage.setItem('attendance', JSON.stringify(data)); }

/**
 * Day 1: Registers a student and generates a unique ID
 * Logic: First letter of class + 3-digit incrementing number
 */
function addStudent() {
    const name = document.getElementById('name').value.trim();
    const className = document.getElementById('class').value;

    if (!name) {
        alert("Please enter a student name.");
        return;
    }

    let students = getStudents();
    
    // ID Generation (e.g., Beginner -> B001, Junior -> J001)
    const prefix = className.charAt(0).toUpperCase();
    const classCount = students.filter(s => s.class === className).length + 1;
    const studentId = prefix + classCount.toString().padStart(3, '0');

    const newStudent = { id: studentId, name: name, class: className };
    students.push(newStudent);
    saveStudents(students);

    document.getElementById('reg-result').innerHTML = 
        `<p style="color: green;">Success! ID for ${name}: <strong>${studentId}</strong></p>`;
    
    document.getElementById('name').value = '';
}

/**
 * Day 2+: Marks attendance based on ID
 */
function markAttendance() {
    const idInput = document.getElementById('studentId').value.trim().toUpperCase();
    if (!idInput) {
        alert("Please enter a student ID.");
        return;
    }

    const students = getStudents();
    const student = students.find(s => s.id === idInput);

    if (!student) {
        document.getElementById('att-result').innerHTML = 
            `<p style="color: red;">ID ${idInput} not found.</p>`;
        return;
    }

    const attendance = getAttendance();
    const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD

    // Prevent double marking for the same day
    const alreadyMarked = attendance.some(a => a.id === idInput && a.date === today);

    if (alreadyMarked) {
        document.getElementById('att-result').innerHTML = 
            `<p style="color: orange;">Attendance already marked today for ${student.name}.</p>`;
        return;
    }

    attendance.push({
        id: idInput,
        date: today,
        className: student.class,
        name: student.name
    });

    saveAttendance(attendance);

    document.getElementById('att-result').innerHTML = 
        `<p style="color: green;">Attendance marked for ${student.name} on ${today}.</p>`;
    document.getElementById('studentId').value = '';
}