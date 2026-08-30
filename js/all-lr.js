document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP All LRs Loaded");


    /* ================= ELEMENTS ================= */

    const table =
        document.getElementById("lrTable");

    const emptyState =
        document.getElementById("emptyState");

    const searchInput =
        document.getElementById("searchInput");

    const statusFilter =
        document.getElementById("statusFilter");

    const dateFilter =
        document.getElementById("dateFilter");

    const clearFilters =
        document.getElementById("clearFilters");

    const resultCount =
        document.getElementById("resultCount");

    const totalLR =
        document.getElementById("totalLR");

    const pendingLR =
        document.getElementById("pendingLR");

    const transitLR =
        document.getElementById("transitLR");

    const deliveredLR =
        document.getElementById("deliveredLR");

    const totalRevenue =
        document.getElementById("totalRevenue");

    const addLRBtn =
        document.getElementById("addLRBtn");

    const emptyAddBtn =
        document.getElementById("emptyAddBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const sidebar =
        document.getElementById("sidebar");

    const themeBtn =
        document.getElementById("themeBtn");


    /* ================= MODAL ================= */

    const viewModal =
        document.getElementById("viewModal");

    const closeModal =
        document.getElementById("closeModal");

    const modalCloseBtn =
        document.getElementById("modalCloseBtn");

    const modalBody =
        document.getElementById("modalBody");

    const modalLRNumber =
        document.getElementById("modalLRNumber");

    const modalPrintBtn =
        document.getElementById("modalPrintBtn");


    /* ================= LOAD DATA ================= */

    function loadRecords() {

        try {

            return JSON.parse(
                localStorage.getItem("lrRecords")
            ) || [];

        } catch (error) {

            console.error(
                "Unable to load LR records",
                error
            );

            return [];

        }

    }


    let records =
        loadRecords();


    /* ================= FORMAT MONEY ================= */

    function money(value) {

        return (
            "₹" +
            (Number(value) || 0)
                .toLocaleString("en-IN")
        );

    }


    /* ================= STATUS ================= */

    function statusClass(status) {

        const value =
            String(status || "")
                .toLowerCase();

        if (
            value.includes("deliver")
        ) {
            return "delivered";
        }

        if (
            value.includes("transit")
        ) {
            return "transit";
        }

        if (
            value.includes("cancel")
        ) {
            return "cancelled";
        }

        return "pending";

    }


    /* ================= GET CUSTOMER ================= */

    function customerName(record) {

        if (
            typeof record.customer === "object"
        ) {

            return (
                record.customer.name ||
                "-"
            );

        }

        return record.customer || "-";

    }


    /* ================= GET VEHICLE ================= */

    function vehicleNumber(record) {

        if (
            typeof record.vehicle === "object"
        ) {

            return (
                record.vehicle.number ||
                "-"
            );

        }

        return record.vehicle || "-";

    }


    /* ================= GET ORIGIN ================= */

    function origin(record) {

        if (record.route) {

            return record.route.origin || "-";

        }

        return record.origin || "-";

    }


    /* ================= GET DESTINATION ================= */

    function destination(record) {

        if (record.route) {

            return (
                record.route.destination ||
                "-"
            );

        }

        return record.destination || "-";

    }


    /* ================= GET FREIGHT ================= */

    function freight(record) {

        if (record.cargo) {

            return (
                Number(record.cargo.freight) ||
                0
            );

        }

        return Number(record.freight) || 0;

    }


    /* ================= UPDATE STATS ================= */

    function updateStats(data) {

        const total =
            data.length;

        const pending =
            data.filter(
                record =>
                    String(
                        record.status
                    ).toLowerCase() ===
                    "pending"
            ).length;

        const transit =
            data.filter(
                record =>
                    String(
                        record.status
                    ).toLowerCase()
                        .includes("transit")
            ).length;

        const delivered =
            data.filter(
                record =>
                    String(
                        record.status
                    ).toLowerCase()
                        .includes("deliver")
            ).length;

        const revenue =
            data.reduce(
                (sum, record) =>
                    sum + freight(record),
                0
            );


        totalLR.textContent =
            total;

        pendingLR.textContent =
            pending;

        transitLR.textContent =
            transit;

        deliveredLR.textContent =
            delivered;

        totalRevenue.textContent =
            money(revenue);

    }


    /* ================= RENDER ================= */

    function render(data) {

        table.innerHTML = "";


        resultCount.textContent =
            `${data.length} Record${data.length !== 1 ? "s" : ""}`;


        updateStats(records);


        if (data.length === 0) {

            emptyState.classList.add("show");

            return;

        }


        emptyState.classList.remove("show");


        data.forEach((record, index) => {

            const row =
                document.createElement("tr");


            const status =
                record.status ||
                "Pending";


            row.innerHTML = `

                <td>

                    <div class="lr-number">
                        ${escapeHTML(
                            record.lrNumber ||
                            "-"
                        )}
                    </div>

                </td>


                <td>

                    <div class="customer-name">
                        ${escapeHTML(
                            customerName(record)
                        )}
                    </div>

                </td>


                <td>

                    <div class="route">

                        <span>
                            ${escapeHTML(
                                origin(record)
                            )}
                        </span>

                        <i class="fa-solid fa-arrow-right"></i>

                        <span>
                            ${escapeHTML(
                                destination(record)
                            )}
                        </span>

                    </div>

                </td>


                <td>

                    <span class="vehicle">
                        ${escapeHTML(
                            vehicleNumber(record)
                        )}
                    </span>

                </td>


                <td>

                    ${escapeHTML(
                        record.bookingDate ||
                        "-"
                    )}

                </td>


                <td>

                    <span
                        class="status ${statusClass(status)}">

                        ${escapeHTML(status)}

                    </span>

                </td>


                <td>

                    <span class="freight">
                        ${money(
                            freight(record)
                        )}
                    </span>

                </td>


                <td>

                    <div class="action-buttons">

                        <button
                            class="table-action"
                            title="View"
                            data-view="${record.id}">

                            <i class="fa-solid fa-eye"></i>

                        </button>


                        <button
                            class="table-action"
                            title="Print"
                            data-print="${record.id}">

                            <i class="fa-solid fa-print"></i>

                        </button>


                        <button
                            class="table-action delete"
                            title="Delete"
                            data-delete="${record.id}">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </td>

            `;


            table.appendChild(row);

        });

    }


    /* ================= ESCAPE HTML ================= */

    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            value == null
                ? ""
                : String(value);

        return div.innerHTML;

    }


    /* ================= FILTER ================= */

    function applyFilters() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        const selectedStatus =
            statusFilter.value;


        const selectedDate =
            dateFilter.value;


        const filtered =
            records.filter(record => {

                const customer =
                    customerName(record)
                        .toLowerCase();


                const vehicle =
                    vehicleNumber(record)
                        .toLowerCase();


                const lr =
                    String(
                        record.lrNumber || ""
                    ).toLowerCase();


                const matchesSearch =
                    !search ||
                    lr.includes(search) ||
                    customer.includes(search) ||
                    vehicle.includes(search);


                const matchesStatus =
                    !selectedStatus ||
                    record.status ===
                    selectedStatus;


                const matchesDate =
                    !selectedDate ||
                    record.bookingDate ===
                    selectedDate;


                return (
                    matchesSearch &&
                    matchesStatus &&
                    matchesDate
                );

            });


        render(filtered);

    }


    /* ================= SEARCH ================= */

    searchInput.addEventListener(
        "input",
        applyFilters
    );


    statusFilter.addEventListener(
        "change",
        applyFilters
    );


    dateFilter.addEventListener(
        "change",
        applyFilters
    );


    /* ================= CLEAR ================= */

    clearFilters.addEventListener(
        "click",
        () => {

            searchInput.value =
                "";

            statusFilter.value =
                "";

            dateFilter.value =
                "";

            render(records);

        }
    );


    /* ================= ADD LR ================= */

    function openAddLR() {

        window.location.href =
            "add-lr.html";

    }


    addLRBtn.addEventListener(
        "click",
        openAddLR
    );


    emptyAddBtn.addEventListener(
        "click",
        openAddLR
    );


    /* ================= TABLE ACTIONS ================= */

    table.addEventListener(
        "click",
        event => {

            const viewButton =
                event.target.closest(
                    "[data-view]"
                );


            const printButton =
                event.target.closest(
                    "[data-print]"
                );


            const deleteButton =
                event.target.closest(
                    "[data-delete]"
                );


            if (viewButton) {

                viewRecord(
                    viewButton.dataset.view
                );

            }


            if (printButton) {

                printRecord(
                    printButton.dataset.print
                );

            }


            if (deleteButton) {

                deleteRecord(
                    deleteButton.dataset.delete
                );

            }

        }
    );


    /* ================= VIEW RECORD ================= */

    function viewRecord(id) {

        const record =
            records.find(
                item =>
                    String(item.id) ===
                    String(id)
            );


        if (!record) {

            alert("LR record not found.");

            return;

        }


        modalLRNumber.textContent =
            record.lrNumber || "LR";


        modalBody.innerHTML = `

            <div class="detail-section">

                <h3>
                    Booking Information
                </h3>

                <div class="detail-grid">

                    <div class="detail-item">

                        <span>LR NUMBER</span>

                        <strong>
                            ${escapeHTML(
                                record.lrNumber || "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>DATE</span>

                        <strong>
                            ${escapeHTML(
                                record.bookingDate || "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>STATUS</span>

                        <strong>
                            ${escapeHTML(
                                record.status || "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>LR TYPE</span>

                        <strong>
                            ${escapeHTML(
                                record.lrType || "-"
                            )}
                        </strong>

                    </div>

                </div>

            </div>


            <div class="detail-section">

                <h3>
                    Customer & Consignee
                </h3>

                <div class="detail-grid">

                    <div class="detail-item">

                        <span>CONSIGNOR</span>

                        <strong>
                            ${escapeHTML(
                                customerName(record)
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>CONSIGNEE</span>

                        <strong>
                            ${escapeHTML(
                                record.consignee?.name ||
                                "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>ORIGIN</span>

                        <strong>
                            ${escapeHTML(
                                origin(record)
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>DESTINATION</span>

                        <strong>
                            ${escapeHTML(
                                destination(record)
                            )}
                        </strong>

                    </div>

                </div>

            </div>


            <div class="detail-section">

                <h3>
                    Vehicle & Cargo
                </h3>

                <div class="detail-grid">

                    <div class="detail-item">

                        <span>VEHICLE</span>

                        <strong>
                            ${escapeHTML(
                                vehicleNumber(record)
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>DRIVER</span>

                        <strong>
                            ${escapeHTML(
                                record.vehicle?.driver ||
                                "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>GOODS</span>

                        <strong>
                            ${escapeHTML(
                                record.cargo?.goods ||
                                "-"
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>WEIGHT</span>

                        <strong>
                            ${escapeHTML(
                                record.cargo?.weight ||
                                "0"
                            )}
                            KG
                        </strong>

                    </div>

                </div>

            </div>


            <div class="detail-section">

                <h3>
                    Freight
                </h3>

                <div class="detail-grid">

                    <div class="detail-item">

                        <span>TOTAL FREIGHT</span>

                        <strong>
                            ${money(
                                freight(record)
                            )}
                        </strong>

                    </div>

                    <div class="detail-item">

                        <span>PAYMENT MODE</span>

                        <strong>
                            ${escapeHTML(
                                record.cargo?.paymentMode ||
                                "-"
                            )}
                        </strong>

                    </div>

                </div>

            </div>

        `;


        viewModal.classList.add("show");


        modalPrintBtn.onclick =
            () => printRecord(id);

    }


    /* ================= CLOSE MODAL ================= */

    function closeViewModal() {

        viewModal.classList.remove(
            "show"
        );

    }


    closeModal.addEventListener(
        "click",
        closeViewModal
    );


    modalCloseBtn.addEventListener(
        "click",
        closeViewModal
    );


    viewModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                viewModal
            ) {

                closeViewModal();

            }

        }
    );


    /* ================= DELETE ================= */

    function deleteRecord(id) {

        const record =
            records.find(
                item =>
                    String(item.id) ===
                    String(id)
            );


        if (!record) {

            return;

        }


        const confirmed =
            confirm(
                `Delete ${record.lrNumber || "this LR"}?`
            );


        if (!confirmed) {

            return;

        }


        records =
            records.filter(
                item =>
                    String(item.id) !==
                    String(id)
            );


        localStorage.setItem(
            "lrRecords",
            JSON.stringify(records)
        );


        applyFilters();


        alert(
            "LR deleted successfully."
        );

    }


    /* ================= PRINT ================= */

    function printRecord(id) {

        const record =
            records.find(
                item =>
                    String(item.id) ===
                    String(id)
            );


        if (!record) {

            alert("LR record not found.");

            return;

        }


        const printWindow =
            window.open(
                "",
                "_blank",
                "width=900,height=700"
            );


        if (!printWindow) {

            alert(
                "Please allow pop-ups to print the LR."
            );

            return;

        }


        const html = `

            <!DOCTYPE html>

            <html>

            <head>

                <title>
                    ${escapeHTML(
                        record.lrNumber
                    )} | MAIP Logistics
                </title>

                <style>

                    * {
                        box-sizing: border-box;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        padding: 35px;
                        color: #111827;
                    }

                    .header {
                        display: flex;
                        justify-content: space-between;
                        border-bottom: 3px solid #2563eb;
                        padding-bottom: 18px;
                        margin-bottom: 25px;
                    }

                    h1 {
                        margin: 0;
                        font-size: 26px;
                    }

                    h2 {
                        margin: 0;
                        color: #2563eb;
                    }

                    .section {
                        margin-bottom: 25px;
                    }

                    .section h3 {
                        background: #eff6ff;
                        padding: 10px;
                        font-size: 14px;
                    }

                    .grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 12px;
                    }

                    .item {
                        border: 1px solid #ddd;
                        padding: 12px;
                    }

                    .label {
                        display: block;
                        color: #777;
                        font-size: 10px;
                        margin-bottom: 5px;
                    }

                    .value {
                        font-weight: bold;
                    }

                    .freight {
                        font-size: 22px;
                        color: #2563eb;
                    }

                    @media print {
                        body {
                            padding: 20px;
                        }
                    }

                </style>

            </head>

            <body>

                <div class="header">

                    <div>
                        <h1>MAIP LOGISTICS</h1>
                        <p>Transport Management System</p>
                    </div>

                    <div>
                        <h2>
                            ${escapeHTML(
                                record.lrNumber
                            )}
                        </h2>

                        <p>
                            ${escapeHTML(
                                record.bookingDate || "-"
                            )}
                        </p>
                    </div>

                </div>


                <div class="section">

                    <h3>
                        CUSTOMER DETAILS
                    </h3>

                    <div class="grid">

                        <div class="item">

                            <span class="label">
                                CONSIGNOR
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    customerName(record)
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                CONSIGNEE
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.consignee?.name ||
                                    "-"
                                )}
                            </span>

                        </div>

                    </div>

                </div>


                <div class="section">

                    <h3>
                        ROUTE & VEHICLE
                    </h3>

                    <div class="grid">

                        <div class="item">

                            <span class="label">
                                ORIGIN
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    origin(record)
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                DESTINATION
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    destination(record)
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                VEHICLE
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    vehicleNumber(record)
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                DRIVER
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.vehicle?.driver ||
                                    "-"
                                )}
                            </span>

                        </div>

                    </div>

                </div>


                <div class="section">

                    <h3>
                        CARGO & PAYMENT
                    </h3>

                    <div class="grid">

                        <div class="item">

                            <span class="label">
                                GOODS
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.cargo?.goods ||
                                    "-"
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                WEIGHT
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.cargo?.weight ||
                                    "0"
                                )} KG
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                STATUS
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.status ||
                                    "Pending"
                                )}
                            </span>

                        </div>

                        <div class="item">

                            <span class="label">
                                PAYMENT MODE
                            </span>

                            <span class="value">
                                ${escapeHTML(
                                    record.cargo?.paymentMode ||
                                    "-"
                                )}
                            </span>

                        </div>

                    </div>

                </div>


                <div class="section">

                    <h3>
                        FREIGHT
                    </h3>

                    <div class="item">

                        <span class="label">
                            TOTAL FREIGHT
                        </span>

                        <span class="freight">
                            ${money(
                                freight(record)
                            )}
                        </span>

                    </div>

                </div>

            </body>

            </html>

        `;


        printWindow.document.write(
            html
        );

        printWindow.document.close();

        printWindow.focus();

        setTimeout(() => {

            printWindow.print();

        }, 300);

    }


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


            const isDark =
                document.body.classList.contains(
                    "dark"
                );


            localStorage.setItem(
                "maipTheme",
                isDark
                    ? "dark"
                    : "light"
            );


            themeBtn.innerHTML =
                isDark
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

    render(records);

});
// =====================================================
// CLEAR FILTERS
// =====================================================

const clearFilters = document.getElementById("clearFilters");

if (clearFilters) {

    clearFilters.addEventListener("click", () => {

        // Search clear
        const searchInput =
            document.getElementById("searchInput");

        if (searchInput) {
            searchInput.value = "";
        }

        // Status reset
        const statusFilter =
            document.getElementById("statusFilter");

        if (statusFilter) {
            statusFilter.value = "";
        }

        // Date reset
        const dateFilter =
            document.getElementById("dateFilter");

        if (dateFilter) {
            dateFilter.value = "";
        }

        // Show all records again
        renderLRs(lrRecords);

    });

}