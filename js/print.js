// Get selected LR index
const printIndex = localStorage.getItem("printIndex");

// Get all LR data
const lrData = JSON.parse(localStorage.getItem("lrData")) || [];

// Selected LR
const lr = lrData[printIndex];

if (lr) {

    document.getElementById("lrNo").textContent = lr.lrNo || "";
    document.getElementById("bookingDate").textContent = lr.bookingDate || "";
    document.getElementById("customer").textContent = lr.customer || "";
    document.getElementById("vehicle").textContent = lr.vehicle || "";
    document.getElementById("driver").textContent = lr.driver || "";
    document.getElementById("driverMobile").textContent = lr.driverMobile || "";
    document.getElementById("origin").textContent = lr.origin || "";
    document.getElementById("destination").textContent = lr.destination || "";
    document.getElementById("material").textContent = lr.material || "";
    document.getElementById("weight").textContent = lr.weight || "";
    document.getElementById("freight").textContent = lr.freight || "";
    document.getElementById("status").textContent = lr.status || "";
    document.getElementById("remarks").textContent = lr.remarks || "";
    document.getElementById("tableMaterial").textContent = lr.material || "";
document.getElementById("tableWeight").textContent = lr.weight || "";
document.getElementById("tableFreight").textContent = lr.freight || "";
document.getElementById("tableStatus").textContent = lr.status || "";

} else {

    alert("LR not found!");

}