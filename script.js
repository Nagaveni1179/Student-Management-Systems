let students = [];
let currentIndex = null;

/* 🔹 GET DATA FROM BACKEND */
function getData() {
    fetch("http://localhost:3000/students")
    .then(res => res.json())
    .then(data => {
        students = data;
        displayData();
    });
}

window.onload = getData;

/* 🔹 ADD DATA */
function addData() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    fetch("http://localhost:3000/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, roll })
    })
    .then(() => {
        showToast("Student Added ✅");
        getData();
    });
}

/* 🔹 DISPLAY DATA */
function displayData() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>
                <button onclick="editData(${index})">✏️</button>
                <button onclick="deleteData(${index})">🗑️</button>
            </td>
        </tr>`;
    });
}

/* 🔹 DELETE */
function deleteData(index) {
    let confirmDelete = confirm("Are you sure?");

    if(confirmDelete) {
        let id = students[index]._id;

        fetch(`http://localhost:3000/delete/${id}`, {
            method: "DELETE"
        })
        .then(() => {
            showToast("Deleted ❌");
            getData();
        });
    }
}

/* 🔹 EDIT POPUP */
function editData(index) {
    currentIndex = index;

    document.getElementById("editName").value = students[index].name;
    document.getElementById("editRoll").value = students[index].roll;

    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

/* 🔹 UPDATE */
function updateData() {
    let name = document.getElementById("editName").value;
    let roll = document.getElementById("editRoll").value;

    let id = students[currentIndex]._id;

    fetch(`http://localhost:3000/update/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, roll })
    })
    .then(() => {
        showToast("Updated ✏️");
        closePopup();
        getData();
    });
}

/* 🔹 SEARCH */
function searchData() {
    let searchValue = document.getElementById("search").value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(searchValue)
    );

    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    filtered.forEach((student, index) => {
        table.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.roll}</td>
            <td>
                <button onclick="editData(${index})">✏️</button>
                <button onclick="deleteData(${index})">🗑️</button>
            </td>
        </tr>`;
    });
}

/* 🔹 TOAST */
function showToast(message) {
    let toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.display = "block";

    setTimeout(() => {
        toast.style.display = "none";
    }, 2000);
}

/* 🔹 DARK MODE */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}