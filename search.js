let donors = JSON.parse(localStorage.getItem("donors")) || [];

const tableBody = document.getElementById("tableBody");
const bloodFilter = document.getElementById("bloodFilter");
const branchFilter = document.getElementById("branchFilter");
const genderFilter = document.getElementById("genderFilter");

function display(data) {
    tableBody.innerHTML = "";

    data.forEach(d => {
        tableBody.innerHTML += `
        <tr>
            <td>${d.name}</td>
            <td>${d.email}</td>
            <td>${d.blood}</td>
            <td>${d.branch}</td>
            <td>${d.phone}</td>
            <td>${d.gender}</td>
        </tr>`;
    });
}

function filterData() {
    let filtered = donors;

    if (bloodFilter.value)
        filtered = filtered.filter(d => d.blood === bloodFilter.value);

    if (branchFilter.value)
        filtered = filtered.filter(d => d.branch === branchFilter.value);

    if (genderFilter.value)
        filtered = filtered.filter(d => d.gender === genderFilter.value);

    display(filtered);
}

bloodFilter.onchange = filterData;
branchFilter.onchange = filterData;
genderFilter.onchange = filterData;

display(donors);