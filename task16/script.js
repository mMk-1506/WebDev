const students = [
    { name: "Salmaan Ahmed", marks: "38%", className: "3rd", address: "India" },
    { name: "Riya Sharma", marks: "85%", className: "10th", address: "123, ABC Colony, Delhi" },
    { name: "Rohan Patel", marks: "70%", className: "12th", address: "456, XYZ Street, Mumbai" },
    { name: "Priya Singh", marks: "95%", className: "8th", address: "789, PQR Nagar, Bangalore" },
    { name: "Ankit Gupta", marks: "60%", className: "9th", address: "101, LMN Road, Kolkata" },
    { name: "Neha Verma", marks: "80%", className: "11th", address: "222, DEF Avenue, Chennai" },
    { name: "Manoj Kumar", marks: "75%", className: "10th", address: "333, GHI Lane, Hyderabad" },
    { name: "Pooja Mishra", marks: "88%", className: "12th", address: "444, STU Colony, Pune" },
    { name: "Rajesh Singhania", marks: "92%", className: "9th", address: "555, VWX Street, Jaipur" },
    { name: "Hari", marks: "92%", className: "12th", address: "555, VWX Street, Bidar" },
    { name: "Sneha Reddy", marks: "92%", className: "9th", address: "Bhel layot , Indore" },
    { name: "Amitabh Bachchan", marks: "92%", className: "10th", address: "Navi Mumbai" },
];

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cardsGrid = document.getElementById("cardsGrid");

function renderStudents(records) {
    if (!records.length) {
        cardsGrid.innerHTML = `<div class="empty-state">No matching student records found.</div>`;
        return;
    }

    const cardMarkup = records
        .map(
            (student) => `
        <article class="student-card">
          <p class="student-row">Student Name: <strong>${student.name}</strong></p>
          <p class="student-row">Marks: <strong>${student.marks}</strong></p>
          <p class="student-row">Class: <strong>${student.className}</strong></p>
          <p class="student-row">Address: <strong>${student.address}</strong></p>
        </article>
      `
        )
        .join("");

    cardsGrid.innerHTML = cardMarkup;
}

function handleFilter() {
    const query = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter((student) =>
        student.name.toLowerCase().includes(query)
    );

    renderStudents(filteredStudents);
}

searchInput.addEventListener("input", handleFilter);
searchBtn.addEventListener("click", handleFilter);

// Initial render
renderStudents(students);