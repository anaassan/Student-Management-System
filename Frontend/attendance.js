
// ==============================
// ATTENDANCE MANAGEMENT
// ==============================

const students = JSON.parse(localStorage.getItem("students")) || [];

let attendanceRecords =
    JSON.parse(localStorage.getItem("attendance")) || [];

const attendanceTable = document.getElementById("attendanceTable");
const attendanceDate = document.getElementById("attendanceDate");
const searchAttendance = document.getElementById("searchAttendance");

const presentCount = document.getElementById("presentCount");
const absentCount = document.getElementById("absentCount");
const lateCount = document.getElementById("lateCount");
const totalStudents = document.getElementById("attendanceTotalStudents");

const saveAttendanceBtn = document.getElementById("saveAttendanceBtn");
const attendanceMessage = document.getElementById("attendanceMessage");

// Set today's date
attendanceDate.value = new Date().toISOString().split("T")[0];

totalStudents.textContent = students.length;

// Get records for selected date
function getTodayRecords() {
    return attendanceRecords.filter(record =>
        record.date === attendanceDate.value
    );
}

// Display students
function displayAttendance() {
    const searchValue = searchAttendance.value.toLowerCase();

    const todayRecords = getTodayRecords();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.email.toLowerCase().includes(searchValue)
    );

    attendanceTable.innerHTML = "";

    if (filteredStudents.length === 0) {
        attendanceTable.innerHTML = `
            <tr>
                <td colspan="5">No students found.</td>
            </tr>
        `;
        updateStats();
        return;
    }

    filteredStudents.forEach((student, index) => {
        const record = todayRecords.find(item =>
            String(item.studentId) === String(student.id)
        );

        const status = record ? record.status : "Present";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.email)}</td>
            <td>${escapeHTML(student.course)}</td>
            <td>
                <select class="attendance-status"
                    data-student-id="${student.id}">
                    <option value="Present" ${status === "Present" ? "selected" : ""}>
                        Present
                    </option>
                    <option value="Absent" ${status === "Absent" ? "selected" : ""}>
                        Absent
                    </option>
                    <option value="Late" ${status === "Late" ? "selected" : ""}>
                        Late
                    </option>
                </select>
            </td>
        `;

        attendanceTable.appendChild(row);
    });

    updateStats();
}

// Update statistics
function updateStats() {
    const records = getTodayRecords();

    presentCount.textContent =
        records.filter(record => record.status === "Present").length;

    absentCount.textContent =
        records.filter(record => record.status === "Absent").length;

    lateCount.textContent =
        records.filter(record => record.status === "Late").length;
}

// Save attendance
saveAttendanceBtn.addEventListener("click", function () {
    const selectedDate = attendanceDate.value;

    if (!selectedDate) {
        attendanceMessage.textContent = "Please select a date.";
        return;
    }

    const statusInputs =
        document.querySelectorAll(".attendance-status");

    const otherDates = attendanceRecords.filter(record =>
        record.date !== selectedDate
    );

    const newRecords = [];

    statusInputs.forEach(input => {
        newRecords.push({
            studentId: input.dataset.studentId,
            status: input.value,
            date: selectedDate
        });
    });

    attendanceRecords = [...otherDates, ...newRecords];

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendanceRecords)
    );

    attendanceMessage.textContent =
        "Attendance saved successfully!";

    attendanceMessage.style.color = "#15803D";

    updateStats();
});

// Search students
searchAttendance.addEventListener("input", displayAttendance);

// Change date
attendanceDate.addEventListener("change", function () {
    attendanceMessage.textContent = "";
    displayAttendance();
});

// Prevent HTML injection
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Initial display
displayAttendance();
