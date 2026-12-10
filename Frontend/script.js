
// ===============================
// DASHBOARD - STUDENT DATA
// ===============================

// GET STUDENTS FROM LOCAL STORAGE

const students = JSON.parse(
    localStorage.getItem("students")
) || [];


// ===============================
// UPDATE STATISTICS
// ===============================

function updateDashboardStats() {

    const totalElement = document.getElementById("totalStudents");
    const activeElement = document.getElementById("activeStudents");

    const total = students.length;

    const active = students.filter(student =>
        student.status === "Active"
    ).length;

    if (totalElement) {
        totalElement.textContent = total;
    }

    if (activeElement) {
        activeElement.textContent = active;
    }

}


// ===============================
// ESCAPE HTML
// ===============================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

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


// ===============================
// DISPLAY RECENT STUDENTS
// ===============================

function displayRecentStudents() {

    const table = document.getElementById("studentTable");

    if (!table) return;

    const recentStudents = [...students]
        .sort((a, b) => Number(b.id) - Number(a.id))
        .slice(0, 5);

    if (recentStudents.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    No students registered yet.
                </td>
            </tr>
        `;

        return;

    }

    table.innerHTML = recentStudents.map(student => {

        return `
            <tr>

                <td>${escapeHTML(student.name)}</td>

                <td>${escapeHTML(student.email)}</td>

                <td>${escapeHTML(student.course)}</td>

                <td>
                    <span class="status ${student.status.toLowerCase()}">
                        ${escapeHTML(student.status)}
                    </span>
                </td>

            </tr>
        `;

    }).join("");

}


// ===============================
// INITIALIZE DASHBOARD
// ===============================

updateDashboardStats();
displayRecentStudents();


// ===============================
// AUTO UPDATE
// ===============================

window.addEventListener("storage", function(event) {

    if (event.key === "students") {

        window.location.reload();

    }

});
