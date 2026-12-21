
// SAMPLE STUDENT RECORDS (ARRAY OF OBJECTS)

const sampleStudents = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
    { id: 3, name: "Priya", subject: "Physics", mark: 76 },
    { id: 4, name: "Arjun", subject: "Chemistry", mark: 65 },
    { id: 5, name: "Meera", subject: "Computer Science", mark: 88 }
];

let students = sampleStudents.map(student => ({ ...student }));

// GET HTML ELEMENTS

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const highestMarks = document.getElementById("highestMarks");
const message = document.getElementById("message");
const importFile = document.getElementById("importFile");
const emptyMessage = document.getElementById("emptyMessage");

// FUNCTION TO CALCULATE GRADE

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

// FUNCTION TO DISPLAY MESSAGE

function showMessage(text, success = true) {
    message.textContent = text;
    message.style.color = success ? "green" : "red";
}

// FUNCTION TO DISPLAY STUDENT RECORDS

function renderStudents(records = students) {
    studentTable.replaceChildren();

    records.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });

    emptyMessage.style.display =
        records.length === 0 ? "block" : "none";

    updateStatistics();
}

// FUNCTION TO UPDATE STATISTICS

function updateStatistics() {
    const count = students.length;

    const total = students.reduce(
        (sum, student) => sum + student.mark, 0
    );

    const average = count > 0 ? total / count : 0;

    const highest = count > 0
        ? Math.max(...students.map(student => student.mark))
        : 0;

    totalStudents.textContent = count;
    averageMarks.textContent = average.toFixed(2);
    highestMarks.textContent = highest;
}

// ADD NEW STUDENT

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const subject = document.getElementById("studentSubject").value.trim();
    const mark = Number(document.getElementById("studentMark").value);

    if (!name || !subject || !Number.isFinite(mark) ||
        mark < 0 || mark > 100) {
        alert("Please enter valid student details and marks between 0 and 100.");
        return;
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(student => student.id)) + 1
            : 1,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    studentForm.reset();
    searchInput.value = "";

    renderStudents();

    showMessage("Student added successfully!");
});

// SEARCH STUDENTS

searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.trim().toLowerCase();

    const foundStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.subject.toLowerCase().includes(searchText)
    );

    renderStudents(foundStudents);
});

// DELETE STUDENT

function deleteStudent(id) {
    students = students.filter(student => student.id !== id);

    renderStudents(
        students.filter(student => {
            const query = searchInput.value.trim().toLowerCase();

            return student.name.toLowerCase().includes(query) ||
                   student.subject.toLowerCase().includes(query);
        })
    );

    showMessage("Student record deleted successfully!");
}

// EXPORT STUDENT RECORDS AS JSON

document.getElementById("exportButton").addEventListener("click", function() {
    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "student-records.json";

    link.click();

    URL.revokeObjectURL(url);

    showMessage("Student records exported successfully!");
});

// VALIDATE IMPORTED DATA

function isValidStudentData(records) {
    return Array.isArray(records) &&
        records.every(student =>
            student &&
            Number.isSafeInteger(student.id) &&
            student.id > 0 &&
            typeof student.name === "string" &&
            student.name.trim().length > 0 &&
            typeof student.subject === "string" &&
            student.subject.trim().length > 0 &&
            typeof student.mark === "number" &&
            Number.isFinite(student.mark) &&
            student.mark >= 0 &&
            student.mark <= 100
        );
}

// IMPORT STUDENT RECORDS FROM JSON

importFile.addEventListener("change", async function(event) {
    const file = event.target.files[0];

    if (!file) return;

    try {
        const text = await file.text();
        const records = JSON.parse(text);

        if (!isValidStudentData(records)) {
            throw new Error("Invalid student record format.");
        }

        students = records;
        searchInput.value = "";

        renderStudents();

        showMessage("Student records imported successfully!");

    } catch (error) {
        showMessage("Invalid JSON file. Please select a valid student records file.", false);
    }

    importFile.value = "";
});

// RESET SAMPLE DATA

document.getElementById("resetButton").addEventListener("click", function() {
    students = sampleStudents.map(student => ({ ...student }));

    searchInput.value = "";

    renderStudents();

    showMessage("Sample student data restored!");
});

// INITIAL DISPLAY

renderStudents();

// SINGLE PAGE DASHBOARD NAVIGATION

const pages = {
    dashboard: {
        element: "dashboardPage",
        title: "Dashboard",
        subtitle: "Welcome! Manage your student records here."
    },

    students: {
        element: "studentsPage",
        title: "Students",
        subtitle: "View, search and manage student records."
    },

    addStudent: {
        element: "addStudentPage",
        title: "Add Student",
        subtitle: "Register a new student in the system."
    },

    reports: {
        element: "reportsPage",
        title: "Reports & Data",
        subtitle: "Import, export and manage student data."
    }
};

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedPage = this.dataset.page;
        const page = pages[selectedPage];

        if (!page) return;

        // Hide all pages
        document.querySelectorAll(".page-view").forEach(view => {
            view.classList.remove("active");
        });

        // Display selected page
        document.getElementById(page.element)
            .classList.add("active");

        // Update heading
        document.getElementById("pageTitle").textContent = page.title;
        document.getElementById("pageSubtitle").textContent = page.subtitle;

        // Update active sidebar link
        navigationLinks.forEach(nav => {
            nav.classList.remove("active");
        });

        this.classList.add("active");

        // Display the complete student list when opening Students
        if (selectedPage === "students") {
            searchInput.value = "";
            renderStudents();
        }

        // Start at the top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});
