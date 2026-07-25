const vehicleForm = document.getElementById("vehicleForm");
const vehicleTable = document.getElementById("vehicleTable");

let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];

renderVehicles();

vehicleForm.addEventListener("submit", function(e){

    e.preventDefault();

    const vehicle = {

        number: document.getElementById("vehicleNumber").value,
        driver: document.getElementById("driverName").value,
        mobile: document.getElementById("driverMobile").value

    };

    vehicles.push(vehicle);

    localStorage.setItem("vehicles", JSON.stringify(vehicles));

    vehicleForm.reset();

    renderVehicles();

});

function renderVehicles(){

    vehicleTable.innerHTML="";

    vehicles.forEach((vehicle,index)=>{

        vehicleTable.innerHTML += `

        <tr>

            <td>${vehicle.number}</td>

            <td>${vehicle.driver}</td>

            <td>${vehicle.mobile}</td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editVehicle(${index})">
                    Edit
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteVehicle(${index})">
                    Delete
                </button>

            </td>

        </tr>

        `;

    });

}

function deleteVehicle(index){

    if(confirm("Delete this vehicle?")){

        vehicles.splice(index,1);

        localStorage.setItem("vehicles", JSON.stringify(vehicles));

        renderVehicles();

    }

}

function editVehicle(index){

    const vehicle = vehicles[index];

    document.getElementById("vehicleNumber").value = vehicle.number;
    document.getElementById("driverName").value = vehicle.driver;
    document.getElementById("driverMobile").value = vehicle.mobile;

    vehicles.splice(index,1);

    localStorage.setItem("vehicles", JSON.stringify(vehicles));

    renderVehicles();

}