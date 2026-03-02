// Clear old data ONLY first time
if (!localStorage.getItem("initialized")) {
    localStorage.removeItem("donors");
    localStorage.setItem("initialized", "true");
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let gender = document.querySelector('input[name="gender"]:checked').value;

    let donor = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        branch: document.getElementById("branch").value,
        blood: document.getElementById("blood").value,
        gender: gender
    };

    let donors = JSON.parse(localStorage.getItem("donors")) || [];
    donors.push(donor);
    localStorage.setItem("donors", JSON.stringify(donors));

    alert("Registered Successfully!");
    this.reset();
});