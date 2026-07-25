/* ==========================================
   MAIP Logistics Dashboard
========================================== */

// Load data from LocalStorage
let lrData = JSON.parse(localStorage.getItem("lrData")) || [
    {
        lrNo: "LR1025",
        bookingDate: "2026-07-23",
        customer: "Haryana Agro",
        vehicle: "HR55AB1234",
        status: "Delivered",
        freight: 5000
    },
    {
        lrNo: "LR1026",
        bookingDate: "2026-07-22",
        customer: "Govt School",
        vehicle: "HR63CD5678",
        status: "Transit",
        freight: 4000
    },
    {
        lrNo: "LR1027",
        bookingDate: "2026-07-21",
        customer: "Food Supply",
        vehicle: "HR26EF9012",
        status: "Pending",
        freight: 6000
    }
];

// Save
function saveData() {
    localStorage.setItem("lrData", JSON.stringify(lrData));
}

// Badge
function badge(status) {

    switch (status) {

        case "Delivered":
            return `<span class="badge delivered">Delivered</span>`;

        case "Transit":
            return `<span class="badge transit">Transit</span>`;

        default:
            return `<span class="badge pending">Pending</span>`;
    }
}

// Render Table
function renderTable() {

    const table = document.getElementById("lrTable");

    if (!table) return;

    table.innerHTML = "";

    lrData.forEach((item, index) => {

        table.innerHTML += `

        <tr>

            <td>${item.lrNo}</td>

            <td>${item.customer}</td>

            <td>${item.vehicle}</td>

            <td>${badge(item.status)}</td>

            <td>${item.bookingDate}</td>

            <td>

<div class="action-buttons">

<button
class="edit-btn"
title="Edit"
onclick="editLR(${index})">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="pdf-btn"
title="Download PDF"
onclick="generatePDF(${index})">

<i class="fa-solid fa-file-pdf"></i>

</button>

<button
class="delete-btn"
title="Delete"
onclick="deleteLR(${index})">

<i class="fa-solid fa-trash"></i>

</button>

</div>

</td>

        </tr>

        `;

    });

}

// Update Dashboard Cards
function updateCards() {

    const total = document.getElementById("totalLR");
    const pending = document.getElementById("pendingLR");
    const delivered = document.getElementById("deliveredLR");
    const revenue = document.getElementById("revenue");

    if (total)
        total.textContent = lrData.length;

    if (pending)
        pending.textContent = lrData.filter(
            x => x.status === "Pending"
        ).length;

    if (delivered)
        delivered.textContent = lrData.filter(
            x => x.status === "Delivered"
        ).length;

    if (revenue) {

        const totalRevenue = lrData.reduce(

            (sum, item) =>

                sum + Number(item.freight || 0),

            0

        );

        revenue.textContent =
            "₹" + totalRevenue.toLocaleString("en-IN");
    }

}

// Delete
function deleteLR(index) {

    if (!confirm("Delete this LR?")) return;

    lrData.splice(index, 1);

    saveData();

    renderTable();

    updateCards();

}
function editLR(index){

    localStorage.setItem(

        "editIndex",

        index

    );

    window.location.href = "add-lr.html";

}

// Live Search
const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        document.querySelectorAll("#lrTable tr").forEach(row => {

            row.style.display =

                row.innerText
                    .toLowerCase()
                    .includes(value)

                    ? ""

                    : "none";

        });

    });

}

// Initial Load
renderTable();
updateCards();
function generatePDF(index) {

    const lr = lrData[index];

    alert(
`PDF Feature

LR Number : ${lr.lrNo}

Customer : ${lr.customer}

(Real PDF generation next step.)`
    );

}