// Array of Student Objects
const students = [
    {
        id: 1,
        name: "Rahul",
        department: "CSE",
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Priya",
        department: "IT",
        course: "HTML"
    },
    {
        id: 3,
        name: "Kiran",
        department: "CSE",
        course: "JavaScript"
    },
    {
        id: 4,
        name: "Anjali",
        department: "IT",
        course: "CSS"
    },
    {
        id: 5,
        name: "Arjun",
        department: "CSE",
        course: "JavaScript"
    }
];

// Get HTML Elements
const departmentSelect = document.getElementById("department");
const studentRecords = document.getElementById("studentRecords");
const studentNames = document.getElementById("studentNames");
const courseStudents = document.getElementById("courseStudents");
const totalEnrolled = document.getElementById("totalEnrolled");

// Display Student Records
function displayStudents() {

    const selectedDepartment = departmentSelect.value;

    // Using filter()
    const filteredStudents = students.filter(function(student) {
        return selectedDepartment === "All" ||
               student.department === selectedDepartment;
    });

    studentRecords.innerHTML = "";

    filteredStudents.forEach(function(student) {

        studentRecords.innerHTML += `
            <div class="record">
                ID: ${student.id}<br>
                Name: ${student.name}<br>
                Department: ${student.department}<br>
                Course: ${student.course}
            </div>
        `;

    });

    // Using map()
    const names = filteredStudents.map(function(student) {
        return student.name;
    });

    studentNames.innerHTML = names.join(", ");

    // Filter JavaScript Students
    const jsStudents = students.filter(function(student) {
        return student.course === "JavaScript";
    });

    // Using map()
    const jsNames = jsStudents.map(function(student) {
        return student.name;
    });

    courseStudents.innerHTML = jsNames.join(", ");

    // Using reduce()
    const count = jsStudents.reduce(function(total, student) {
        return total + 1;
    }, 0);

    totalEnrolled.innerHTML = count;
}

// Department Selection Event
departmentSelect.addEventListener("change", displayStudents);

// Initial Display
displayStudents();