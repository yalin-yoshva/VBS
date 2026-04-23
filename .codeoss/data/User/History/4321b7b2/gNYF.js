// TODO: Replace with your actual Firebase project config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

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

    // Get a reference to students to calculate ID
    db.ref('students').once('value', (snapshot) => {
    db.ref('students').once('value').then((snapshot) => {
        const students = snapshot.val() || {};
        const studentList = Object.values(students);
        
        const prefix = className.charAt(0).toUpperCase();
        const classCount = studentList.filter(s => s.class === className).length + 1;
        const id = prefix + classCount.toString().padStart(3, '0');

        // Save to Firebase
        db.ref('students/' + id).set({ id, name, class: className });

        // Display result
        resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
        Registered! Student ID: ${id}
    </p>`;
        nameInput.value = '';
        return db.ref('students/' + id).set({ id, name, class: className }).then(() => {
            // Display result
            resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
                Registered! Student ID: ${id}
            </p>`;
            nameInput.value = '';
        });
    }).catch(error => {
        console.error("Firebase Error:", error);
        resultDiv.innerHTML = `<p style="color: #fa3e3e; margin-top: 10px;">
            Error: ${error.message}. Check console for details.
        </p>`;
    });
}

function markAttendance() {
    const idInput = document.getElementById('studentId');
    const resultDiv = document.getElementById('att-result');
    const id = idInput.value.trim().toUpperCase();

    if (!id) {
        alert("Please enter a Student ID.");
        return;
    }

    // Check if student exists
    db.ref('students/' + id).once('value', (snapshot) => {
    db.ref('students/' + id).once('value').then((snapshot) => {
        const student = snapshot.val();

        if (!student) {
            resultDiv.innerHTML = `<p style="color: #fa3e3e; margin-top: 10px;">Error: ID ${id} not found.</p>`;
            return;
        }

        // Add attendance entry
        db.ref('attendance').push({
        return db.ref('attendance').push({
            date: new Date().toLocaleString(),
            id: student.id,
            name: student.name,
            className: student.class
        }).then(() => {
            resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
                Success! Attendance marked for ${student.name}.
            </p>`;
            idInput.value = '';
        });

        resultDiv.innerHTML = `<p style="color: #28a745; font-weight: bold; margin-top: 10px;">
            Success! Attendance marked for ${student.name}.
        </p>`;
        idInput.value = '';
    }).catch(error => {
        console.error("Firebase Error:", error);
        resultDiv.innerHTML = `<p style="color: #fa3e3e; margin-top: 10px;">Error connecting to database.</p>`;
    });
}