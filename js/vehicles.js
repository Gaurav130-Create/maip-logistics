document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Vehicles Loaded");


    /* ================= ELEMENTS ================= */

    const table =
        document.getElementById("vehicleTable");

    const emptyState =
        document.getElementById("emptyState");

    const searchInput =
        document.getElementById("searchInput");

    const statusFilter =
        document.getElementById("statusFilter");

    const clearFilters =
        document.getElementById("clearFilters");

    const resultCount =
        document.getElementById("resultCount");

    const totalVehicles =
        document.getElementById("totalVehicles");

    const availableVehicles =
        document.getElementById("availableVehicles");

    const onTripVehicles =
        document.getElementById("onTripVehicles");

    const maintenanceVehicles =
        document.getElementById("maintenanceVehicles");

    const addVehicleBtn =
        document.getElementById("addVehicleBtn");

    const emptyAddBtn =
        document.getElementById("emptyAddBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const sidebar =
        document.getElementById("sidebar");

    const themeBtn =
        document.getElementById("themeBtn");


    /* ================= MODAL ================= */

    const modal =
        document.getElementById("vehicleModal");

    const closeModal =
        document.getElementById("closeModal");

    const cancelBtn =
        document.getElementById("cancelBtn");

    const form =
        document.getElementById("vehicleForm");

    const modalTitle =
        document.getElementById("modalTitle");


    /* ================= FORM ================= */

    const vehicleNumberInput =
        document.getElementById("vehicleNumber");

    const vehicleTypeInput =
        document.getElementById("vehicleType");

    const driverNameInput =
        document.getElementById("driverName");

    const driverPhoneInput =
        document.getElementById("driverPhone");

    const capacityInput =
        document.getElementById("capacity");

    const vehicleStatusInput =
        document.getElementById("vehicleStatus");

    const registrationDateInput =
        document.getElementById("registrationDate");

    const insuranceExpiryInput =
        document.getElementById("insuranceExpiry");


    /* ================= DATA ================= */

    function loadVehicles() {

        try {

            return JSON.parse(
                localStorage.getItem("vehicles")
            ) || [];

        } catch {

            return [];

        }

    }


    let vehicles =
        loadVehicles();

    let editingId = null;


    /* ================= HELPERS ================= */

    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            value == null
                ? ""
                : String(value);

        return div.innerHTML;

    }


    function vehicleNumber(vehicle) {

        return (
            vehicle.vehicleNumber ||
            vehicle.number ||
            vehicle.vehicle ||
            "-"
        );

    }


    function vehicleType(vehicle) {

        return (
            vehicle.vehicleType ||
            vehicle.type ||
            "-"
        );

    }


    function driverName(vehicle) {

        return (
            vehicle.driverName ||
            vehicle.driver ||
            "-"
        );

    }


    function driverPhone(vehicle) {

        return (
            vehicle.driverPhone ||
            vehicle.phone ||
            "-"
        );

    }


    function capacity(vehicle) {

        return (
            vehicle.capacity ||
            "-"
        );

    }


    function vehicleStatus(vehicle) {

        return (
            vehicle.status ||
            "Available"
        );

    }


    function statusClass(status) {

        return String(status)
            .toLowerCase()
            .replace(/\s+/g, "-");

    }


    /* ================= STATS ================= */

    function updateStats() {

        const total =
            vehicles.length;


        const available =
            vehicles.filter(
                vehicle =>
                    vehicleStatus(vehicle) ===
                    "Available"
            ).length;


        const onTrip =
            vehicles.filter(
                vehicle =>
                    vehicleStatus(vehicle) ===
                    "On Trip"
            ).length;


        const maintenance =
            vehicles.filter(
                vehicle =>
                    vehicleStatus(vehicle) ===
                    "Maintenance"
            ).length;


        totalVehicles.textContent =
            total;

        availableVehicles.textContent =
            available;

        onTripVehicles.textContent =
            onTrip;

        maintenanceVehicles.textContent =
            maintenance;

    }


    /* ================= RENDER ================= */

    function render(data) {

        table.innerHTML = "";


        resultCount.textContent =
            `${data.length} Vehicle${data.length !== 1 ? "s" : ""}`;


        updateStats();


        if (data.length === 0) {

            emptyState.classList.add(
                "show"
            );

            return;

        }


        emptyState.classList.remove(
            "show"
        );


        data.forEach(vehicle => {

            const number =
                vehicleNumber(vehicle);

            const driver =
                driverName(vehicle);

            const status =
                vehicleStatus(vehicle);


            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>

                    <div class="vehicle-cell">

                        <div class="vehicle-icon">

                            <i class="fa-solid fa-truck"></i>

                        </div>

                        <div>

                            <strong>
                                ${escapeHTML(number)}
                            </strong>

                            <small>
                                ID:
                                ${escapeHTML(
                                    vehicle.id || "-"
                                )}
                            </small>

                        </div>

                    </div>

                </td>


                <td>

                    <div class="driver">

                        <strong>
                            ${escapeHTML(driver)}
                        </strong>

                        <small>
                            ${escapeHTML(
                                driverPhone(vehicle)
                            )}
                        </small>

                    </div>

                </td>


                <td>

                    ${escapeHTML(
                        vehicleType(vehicle)
                    )}

                </td>


                <td>

                    <span class="capacity">
                        ${escapeHTML(
                            capacity(vehicle)
                        )}
                    </span>

                </td>


                <td>

                    ${escapeHTML(
                        driverPhone(vehicle)
                    )}

                </td>


                <td>

                    <span
                        class="status ${statusClass(status)}">

                        ${escapeHTML(status)}

                    </span>

                </td>


                <td>

                    <div class="action-buttons">

                        <button
                            class="action-btn"
                            title="Edit"
                            data-edit="${vehicle.id}">

                            <i class="fa-solid fa-pen"></i>

                        </button>


                        <button
                            class="action-btn delete"
                            title="Delete"
                            data-delete="${vehicle.id}">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </td>

            `;


            table.appendChild(row);

        });

    }


    /* ================= FILTER ================= */

    function applyFilters() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        const selectedStatus =
            statusFilter.value;


        const filtered =
            vehicles.filter(vehicle => {

                const text = [

                    vehicleNumber(vehicle),

                    driverName(vehicle),

                    driverPhone(vehicle),

                    vehicleType(vehicle),

                    capacity(vehicle)

                ]
                    .join(" ")
                    .toLowerCase();


                const matchesSearch =
                    !search ||
                    text.includes(search);


                const matchesStatus =
                    !selectedStatus ||
                    vehicleStatus(vehicle) ===
                    selectedStatus;


                return (
                    matchesSearch &&
                    matchesStatus
                );

            });


        render(filtered);

    }


    searchInput.addEventListener(
        "input",
        applyFilters
    );


    statusFilter.addEventListener(
        "change",
        applyFilters
    );


    clearFilters.addEventListener(
        "click",
        () => {

            searchInput.value =
                "";

            statusFilter.value =
                "";

            render(vehicles);

        }
    );


    /* ================= MODAL ================= */

    function openModal(vehicle = null) {

        form.reset();


        if (vehicle) {

            editingId =
                vehicle.id;

            modalTitle.textContent =
                "Edit Vehicle";


            vehicleNumberInput.value =
                vehicleNumber(vehicle) === "-"
                    ? ""
                    : vehicleNumber(vehicle);


            vehicleTypeInput.value =
                vehicleType(vehicle) === "-"
                    ? ""
                    : vehicleType(vehicle);


            driverNameInput.value =
                driverName(vehicle) === "-"
                    ? ""
                    : driverName(vehicle);


            driverPhoneInput.value =
                driverPhone(vehicle) === "-"
                    ? ""
                    : driverPhone(vehicle);


            capacityInput.value =
                capacity(vehicle) === "-"
                    ? ""
                    : capacity(vehicle);


            vehicleStatusInput.value =
                vehicleStatus(vehicle);


            registrationDateInput.value =
                vehicle.registrationDate ||
                "";


            insuranceExpiryInput.value =
                vehicle.insuranceExpiry ||
                "";

        }

        else {

            editingId = null;

            modalTitle.textContent =
                "Add Vehicle";

            vehicleStatusInput.value =
                "Available";

        }


        modal.classList.add(
            "show"
        );


        vehicleNumberInput.focus();

    }


    function closeVehicleModal() {

        modal.classList.remove(
            "show"
        );

        editingId = null;

    }


    addVehicleBtn.addEventListener(
        "click",
        () => openModal()
    );


    emptyAddBtn.addEventListener(
        "click",
        () => openModal()
    );


    closeModal.addEventListener(
        "click",
        closeVehicleModal
    );


    cancelBtn.addEventListener(
        "click",
        closeVehicleModal
    );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                closeVehicleModal();

            }

        }
    );


    /* ================= SAVE ================= */

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const number =
                vehicleNumberInput.value
                    .trim()
                    .toUpperCase();


            const type =
                vehicleTypeInput.value;


            const driver =
                driverNameInput.value
                    .trim();


            if (
                !number ||
                !type ||
                !driver
            ) {

                alert(
                    "Vehicle number, type and driver are required."
                );

                return;

            }


            const duplicate =
                vehicles.find(
                    vehicle =>
                        vehicleNumber(vehicle)
                            .toLowerCase() ===
                        number.toLowerCase() &&
                        String(vehicle.id) !==
                        String(editingId)
                );


            if (duplicate) {

                alert(
                    "This vehicle number already exists."
                );

                return;

            }


            if (editingId) {

                const index =
                    vehicles.findIndex(
                        vehicle =>
                            String(vehicle.id) ===
                            String(editingId)
                    );


                if (index !== -1) {

                    vehicles[index] = {

                        ...vehicles[index],

                        vehicleNumber:
                            number,

                        vehicleType:
                            type,

                        driverName:
                            driver,

                        driverPhone:
                            driverPhoneInput.value.trim(),

                        capacity:
                            capacityInput.value.trim(),

                        status:
                            vehicleStatusInput.value,

                        registrationDate:
                            registrationDateInput.value,

                        insuranceExpiry:
                            insuranceExpiryInput.value

                    };

                }

            }

            else {

                const vehicle = {

                    id:
                        "VEH-" +
                        Date.now(),

                    vehicleNumber:
                        number,

                    vehicleType:
                        type,

                    driverName:
                        driver,

                    driverPhone:
                        driverPhoneInput.value.trim(),

                    capacity:
                        capacityInput.value.trim(),

                    status:
                        vehicleStatusInput.value,

                    registrationDate:
                        registrationDateInput.value,

                    insuranceExpiry:
                        insuranceExpiryInput.value,

                    createdAt:
                        new Date().toISOString()

                };


                vehicles.push(
                    vehicle
                );

            }


            localStorage.setItem(
                "vehicles",
                JSON.stringify(vehicles)
            );


            closeVehicleModal();

            render(vehicles);


            alert(
                editingId
                    ? "Vehicle updated successfully."
                    : "Vehicle added successfully."
            );

        }
    );


    /* ================= ACTIONS ================= */

    table.addEventListener(
        "click",
        event => {

            const editBtn =
                event.target.closest(
                    "[data-edit]"
                );


            const deleteBtn =
                event.target.closest(
                    "[data-delete]"
                );


            if (editBtn) {

                const vehicle =
                    vehicles.find(
                        item =>
                            String(item.id) ===
                            String(
                                editBtn.dataset.edit
                            )
                    );


                if (vehicle) {

                    openModal(
                        vehicle
                    );

                }

            }


            if (deleteBtn) {

                const id =
                    deleteBtn.dataset.delete;


                const vehicle =
                    vehicles.find(
                        item =>
                            String(item.id) ===
                            String(id)
                    );


                if (!vehicle) {

                    return;

                }


                const confirmed =
                    confirm(
                        `Delete ${vehicleNumber(vehicle)}?`
                    );


                if (!confirmed) {

                    return;

                }


                vehicles =
                    vehicles.filter(
                        item =>
                            String(item.id) !==
                            String(id)
                    );


                localStorage.setItem(
                    "vehicles",
                    JSON.stringify(vehicles)
                );


                applyFilters();


                alert(
                    "Vehicle deleted successfully."
                );

            }

        }
    );


    /* ================= THEME ================= */

    const savedTheme =
        localStorage.getItem(
            "maipTheme"
        );


    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }


    themeBtn.addEventListener(
        "click",
        () => {

            document.body.classList.toggle(
                "dark"
            );


            const dark =
                document.body.classList.contains(
                    "dark"
                );


            localStorage.setItem(
                "maipTheme",
                dark
                    ? "dark"
                    : "light"
            );


            themeBtn.innerHTML =
                dark
                    ? '<i class="fa-solid fa-sun"></i>'
                    : '<i class="fa-solid fa-moon"></i>';

        }
    );


    /* ================= MOBILE ================= */

    mobileMenu.addEventListener(
        "click",
        () => {

            sidebar.classList.toggle(
                "open"
            );

        }
    );


    /* ================= INITIAL ================= */

    render(vehicles);

});