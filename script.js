
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const department = document.getElementById("department").value;

    const li = document.createElement("li");

    li.textContent = name + " - " + email + " - " + department;

    document.getElementById("studentList").appendChild(li);

    form.reset();
});
