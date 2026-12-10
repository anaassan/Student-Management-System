
// ===============================
// STUDENT MANAGEMENT SYSTEM
// ===============================

// GET HTML ELEMENTS

const studentModal = document.getElementById("studentModal");
const studentForm = document.getElementById("studentForm");

const addStudentBtn = document.getElementById("addStudentBtn");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");

const studentTable = document.getElementById("studentTable");

const searchStudent = document.getElementById("searchStudent");
const filterStatus = document.getElementById("filterStatus");

const totalStudents = document.getElementById("totalStudents");
const activeStudents = document.getElementById("activeStudents");
const pendingStudents = document.getElementById("pendingStudents");


// ===============================
// LOCAL STORAGE
// ===============================

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}


// ===============================
// OPEN MODAL
// ===============================

function openModal() {
    studentModal.style.display = "flex";
}

function closeStudentModal() {
    studentModal.style.display = "none";
    studentForm.reset();

    document.getElementById("studentId").value = "";
    document.getElementById("modalTitle").textContent = "Add New Student";
}


// ADD BUTTON

addStudentBtn.addEventListener("click", function () {

    closeStudentModal();
    openModal();

});


// CLOSE BUTTONS

closeModal.addEventListener("click", closeStudentModal);
cancelBtn.addEventListener("click", closeStudentModal);


// ===============================
// ADD AND EDIT STUDENT
// ===============================

studentForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("studentId").value;

    const name = document.getElementById("studentName").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const course = document.getElementById("studentCourse").value;

    const status = document.getElementById("studentStatus").value;

    if (!name || !email || !course) {
        alert("Please fill in all required fields.");
        return;
    }

    const emailExists = students.some(student =>
        student.email.toLowerCase() === email.toLowerCase() &&
        String(student.id) !== id
    );

    if (emailExists) {
        alert("This email is already registered!");
        return;
    }

    if (id) {

        // EDIT STUDENT

        students = students.map(student => {

            if (String(student.id) === id) {

                return {
                    ...student,
                    name,
                    email,
                    course,
                    status
                };

            }

            return student;

        });

        alert("Student updated successfully!");

    } else {

        // ADD NEW STUDENT

        const newStudent = {
            id: Date.now(),
            name,
            email,
            course,
            status
        };

        students.push(newStudent);

        alert("Student added successfully!");

    }

    saveStudents();

    displayStudents();

    closeStudentModal();

});


// ===============================
// DISPLAY STUDENTS
// ===============================

function displayStudents() {

    const searchValue = searchStudent.value.toLowerCase();

    const selectedStatus = filterStatus.value;

    const filteredStudents = students.filter(student => {

        const matchesSearch =
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue);

        const matchesStatus =
            selectedStatus === "all" ||
            student.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });


    if (filteredStudents.length === 0) {

        studentTable.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:25px;">
                    No students found.
                </td>
            </tr>
        `;

    } else {

        studentTable.innerHTML = filteredStudents.map((student, index) => {

            return `
                <tr>

                    <td>${index + 1}</td>

                    <td>${escapeHTML(student.name)}</td>

                    <td>${escapeHTML(student.email)}</td>

                    <td>${escapeHTML(student.course)}</td>

                    <td>
                        <span class="status ${student.status.toLowerCase()}">
                            ${escapeHTML(student.status)}
                        </span>
                    </td>

                    <td>

                        <button
                            class="action-btn edit-btn"
                            data-action="edit"
                            data-id="${student.id}">
                            Edit
                        </button>

                        <button
                            class="action-btn delete-btn"
                            data-action="delete"
                            data-id="${student.id}">
                            Delete
                        </button>

                    </td>

                </tr>
            `;

        }).join("");

    }

    updateStatistics();

}


// ===============================
// ESCAPE HTML
// ===============================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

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
// EDIT AND DELETE
// ===============================

studentTable.addEventListener("click", function (e) {

    const button = e.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    const action = button.dataset.action;

    if (action === "edit") {

        editStudent(id);

    }

    if (action === "delete") {

        deleteStudent(id);

    }

});


// EDIT STUDENT

function editStudent(id) {

    const student = students.find(student =>
        String(student.id) === id
    );

    if (!student) return;

    document.getElementById("studentId").value = student.id;

    document.getElementById("studentName").value = student.name;

    document.getElementById("studentEmail").value = student.email;

    document.getElementById("studentCourse").value = student.course;

    document.getElementById("studentStatus").value = student.status;

    document.getElementById("modalTitle").textContent = "Edit Student";

    openModal();

}


// DELETE STUDENT

function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(student =>
        String(student.id) !== id
    );

    saveStudents();

    displayStudents();

}


// ===============================
// SEARCH STUDENTS
// ===============================

searchStudent.addEventListener("input", displayStudents);


// ===============================
// FILTER STUDENTS
// ===============================

filterStatus.addEventListener("change", displayStudents);


// ===============================
// UPDATE STATISTICS
// ===============================

function updateStatistics() {

    totalStudents.textContent = students.length;

    activeStudents.textContent = students.filter(student =>
        student.status === "Active"
    ).length;

    pendingStudents.textContent = students.filter(student =>
        student.status === "Pending"
    ).length;

}


// ===============================
// INITIALIZE
// ===============================

displayStudents();
