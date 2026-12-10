
// ===============================
// COURSE MANAGEMENT SYSTEM
// ===============================

// GET HTML ELEMENTS

const courseModal = document.getElementById("courseModal");
const courseForm = document.getElementById("courseForm");

const addCourseBtn = document.getElementById("addCourseBtn");
const closeCourseModal = document.getElementById("closeCourseModal");
const cancelCourseBtn = document.getElementById("cancelCourseBtn");

const courseTable = document.getElementById("courseTable");

const searchCourse = document.getElementById("searchCourse");
const filterCourse = document.getElementById("filterCourse");

const totalCourses = document.getElementById("totalCourses");
const activeCourses = document.getElementById("activeCourses");
const inactiveCourses = document.getElementById("inactiveCourses");
const enrolledStudents = document.getElementById("enrolledStudents");


// ===============================
// LOCAL STORAGE
// ===============================

let courses = JSON.parse(localStorage.getItem("courses")) || [];

function saveCourses() {
    localStorage.setItem("courses", JSON.stringify(courses));
}


// ===============================
// MODAL FUNCTIONS
// ===============================

function openCourseModal() {
    courseModal.style.display = "flex";
}

function hideCourseModal() {

    courseModal.style.display = "none";

    courseForm.reset();

    document.getElementById("courseId").value = "";

    document.getElementById("courseModalTitle").textContent =
        "Add New Course";
}


// OPEN MODAL

addCourseBtn.addEventListener("click", function () {

    hideCourseModal();

    openCourseModal();

});


// CLOSE MODAL

closeCourseModal.addEventListener("click", hideCourseModal);

cancelCourseBtn.addEventListener("click", hideCourseModal);


// ===============================
// ADD AND EDIT COURSE
// ===============================

courseForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const id = document.getElementById("courseId").value;

    const name = document.getElementById("courseName").value.trim();

    const instructor = document.getElementById("instructorName").value.trim();

    const duration = document.getElementById("courseDuration").value.trim();

    const price = Number(document.getElementById("coursePrice").value);

    const status = document.getElementById("courseStatus").value;


    if (!name || !instructor || !duration || price < 0) {

        alert("Please enter valid course information.");

        return;

    }


    const duplicateCourse = courses.some(course =>

        course.name.toLowerCase() === name.toLowerCase() &&
        String(course.id) !== id

    );


    if (duplicateCourse) {

        alert("This course already exists!");

        return;

    }


    if (id) {

        // EDIT COURSE

        courses = courses.map(course => {

            if (String(course.id) === id) {

                return {
                    ...course,
                    name,
                    instructor,
                    duration,
                    price,
                    status
                };

            }

            return course;

        });

        alert("Course updated successfully!");

    } else {

        // ADD NEW COURSE

        const newCourse = {

            id: Date.now(),

            name,

            instructor,

            duration,

            price,

            status

        };

        courses.push(newCourse);

        alert("Course added successfully!");

    }


    saveCourses();

    displayCourses();

    hideCourseModal();

});


// ===============================
// ESCAPE HTML
// ===============================

function escapeCourseHTML(value) {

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
// DISPLAY COURSES
// ===============================

function displayCourses() {

    const searchValue = searchCourse.value.toLowerCase();

    const selectedStatus = filterCourse.value;


    const filteredCourses = courses.filter(course => {

        const matchesSearch =

            course.name.toLowerCase().includes(searchValue) ||

            course.instructor.toLowerCase().includes(searchValue);


        const matchesStatus =

            selectedStatus === "all" ||

            course.status === selectedStatus;


        return matchesSearch && matchesStatus;

    });


    if (filteredCourses.length === 0) {

        courseTable.innerHTML = `

            <tr>

                <td colspan="7" style="text-align:center; padding:25px;">

                    No courses found.

                </td>

            </tr>

        `;

    } else {

        courseTable.innerHTML = filteredCourses.map((course, index) => {

            return `

                <tr>

                    <td>${index + 1}</td>

                    <td>${escapeCourseHTML(course.name)}</td>

                    <td>${escapeCourseHTML(course.instructor)}</td>

                    <td>${escapeCourseHTML(course.duration)}</td>

                    <td>$${Number(course.price).toFixed(2)}</td>

                    <td>

                        <span class="status ${course.status.toLowerCase()}">

                            ${escapeCourseHTML(course.status)}

                        </span>

                    </td>

                    <td>

                        <button

                            class="action-btn edit-btn"

                            data-action="edit"

                            data-id="${course.id}">

                            Edit

                        </button>


                        <button

                            class="action-btn delete-btn"

                            data-action="delete"

                            data-id="${course.id}">

                            Delete

                        </button>

                    </td>

                </tr>

            `;

        }).join("");

    }


    updateCourseStatistics();

}


// ===============================
// EDIT AND DELETE
// ===============================

courseTable.addEventListener("click", function (e) {

    const button = e.target.closest("button[data-action]");

    if (!button) return;


    const id = button.dataset.id;

    const action = button.dataset.action;


    if (action === "edit") {

        editCourse(id);

    }


    if (action === "delete") {

        deleteCourse(id);

    }

});


// ===============================
// EDIT COURSE
// ===============================

function editCourse(id) {

    const course = courses.find(course =>

        String(course.id) === id

    );

    if (!course) return;


    document.getElementById("courseId").value = course.id;

    document.getElementById("courseName").value = course.name;

    document.getElementById("instructorName").value = course.instructor;

    document.getElementById("courseDuration").value = course.duration;

    document.getElementById("coursePrice").value = course.price;

    document.getElementById("courseStatus").value = course.status;


    document.getElementById("courseModalTitle").textContent =
        "Edit Course";


    openCourseModal();

}


// ===============================
// DELETE COURSE
// ===============================

function deleteCourse(id) {

    const confirmDelete = confirm(

        "Are you sure you want to delete this course?"

    );


    if (!confirmDelete) return;


    courses = courses.filter(course =>

        String(course.id) !== id

    );


    saveCourses();

    displayCourses();

}


// ===============================
// SEARCH AND FILTER
// ===============================

searchCourse.addEventListener("input", displayCourses);

filterCourse.addEventListener("change", displayCourses);


// ===============================
// COURSE STATISTICS
// ===============================

function updateCourseStatistics() {

    const active = courses.filter(course =>

        course.status === "Active"

    ).length;


    const inactive = courses.filter(course =>

        course.status === "Inactive"

    ).length;


    const students = JSON.parse(

        localStorage.getItem("students")

    ) || [];


    if (totalCourses) {

        totalCourses.textContent = courses.length;

    }


    if (activeCourses) {

        activeCourses.textContent = active;

    }


    if (inactiveCourses) {

        inactiveCourses.textContent = inactive;

    }


    if (enrolledStudents) {

        enrolledStudents.textContent = students.length;

    }

}


// ===============================
// INITIALIZE
// ===============================

displayCourses();

