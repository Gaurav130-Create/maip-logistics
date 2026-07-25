/* ==========================================
   MAIP Logistics - Add / Edit LR
========================================== */

const form = document.getElementById("lrForm");

let lrData = JSON.parse(localStorage.getItem("lrData")) || [];

const editIndex = localStorage.getItem("editIndex");

// ===============================
// Edit Mode
// ===============================

if (editIndex !== null) {

    const lr = lrData[editIndex];

    if (lr) {

        document.getElementById("lrNo").value = lr.lrNo || "";
        document.getElementById("bookingDate").value = lr.bookingDate || "";
        document.getElementById("customer").value = lr.customer || "";
        document.getElementById("vehicle").value = lr.vehicle || "";
        document.getElementById("driver").value = lr.driver || "";
        document.getElementById("driverMobile").value = lr.driverMobile || "";
        document.getElementById("origin").value = lr.origin || "";
        document.getElementById("destination").value = lr.destination || "";
        document.getElementById("material").value = lr.material || "";
        document.getElementById("weight").value = lr.weight || "";
        document.getElementById("freight").value = lr.freight || "";
        document.getElementById("status").value = lr.status || "Pending";
        document.getElementById("remarks").value = lr.remarks || "";

        form.querySelector("button[type='submit']").textContent = "Update LR";
    }

}

// ===============================
// Submit Form
// ===============================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const lr = {

        lrNo: document.getElementById("lrNo").value.trim(),
        bookingDate: document.getElementById("bookingDate").value,
        customer: document.getElementById("customer").value.trim(),
        vehicle: document.getElementById("vehicle").value.trim(),
        driver: document.getElementById("driver").value.trim(),
        driverMobile: document.getElementById("driverMobile").value.trim(),
        origin: document.getElementById("origin").value.trim(),
        destination: document.getElementById("destination").value.trim(),
        material: document.getElementById("material").value.trim(),
        weight: document.getElementById("weight").value,
        freight: document.getElementById("freight").value,
        status: document.getElementById("status").value,
        remarks: document.getElementById("remarks").value.trim()

    };

    // -----------------------------
    // UPDATE
    // -----------------------------

    if (editIndex !== null) {

        lrData[editIndex] = lr;

        localStorage.setItem(
            "lrData",
            JSON.stringify(lrData)
        );

        localStorage.removeItem("editIndex");

        alert("LR Updated Successfully!");

    }

    // -----------------------------
    // ADD NEW
    // -----------------------------

    else {

        const duplicate = lrData.some(
            item => item.lrNo === lr.lrNo
        );

        if (duplicate) {

            alert("LR Number already exists!");

            return;

        }

        lrData.push(lr);

        localStorage.setItem(
            "lrData",
            JSON.stringify(lrData)
        );

        alert("LR Saved Successfully!");

    }

    form.reset();

    window.location.href = "dashboard.html";

});
function loadCustomers() {

    const customers = JSON.parse(localStorage.getItem("customers")) || [];

    const customerDropdown = document.getElementById("customer");

    customerDropdown.innerHTML = `
        <option value="">Select Customer</option>
    `;

    customers.forEach(customer => {

        customerDropdown.innerHTML += `
            <option value="${customer.name}">
                ${customer.name}
            </option>
        `;

    });

}
loadCustomers();
function loadVehicles() {

    const vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];

    const vehicleDropdown = document.getElementById("vehicle");

    vehicleDropdown.innerHTML = `
        <option value="">Select Vehicle</option>
    `;

    vehicles.forEach(vehicle => {

        vehicleDropdown.innerHTML += `
            <option value="${vehicle.number}">
                ${vehicle.number}
            </option>
        `;

    });

}
document.getElementById("vehicle").addEventListener("change", function () {

    const vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];

    const selected = vehicles.find(
        vehicle => vehicle.number === this.value
    );

    if (selected) {

        document.getElementById("driver").value = selected.driver;

        document.getElementById("driverMobile").value = selected.mobile;

    } else {

        document.getElementById("driver").value = "";

        document.getElementById("driverMobile").value = "";

    }

});
loadVehicles();