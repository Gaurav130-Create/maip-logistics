// =====================================================
// MAIP LOGISTICS - VIEW LR
// =====================================================

console.log("View LR loading...");


// =====================================================
// LOAD LR
// =====================================================

let records = [];

try {

    records =
        JSON.parse(
            localStorage.getItem("lrRecords")
        ) || [];

} catch (error) {

    console.error(
        "Unable to read LR records:",
        error
    );

}


// =====================================================
// GET LR ID FROM URL
// =====================================================

const params =
    new URLSearchParams(
        window.location.search
    );

const requestedId =
    params.get("id");


// =====================================================
// FIND LR
// =====================================================

let lr = null;

if (requestedId) {

    lr =
        records.find(
            record =>
                String(record.id) ===
                String(requestedId)
        );

}


// If no ID, show last created LR

if (!lr) {

    const lastCreated =
        localStorage.getItem(
            "lastCreatedLR"
        );

    if (lastCreated) {

        try {

            lr = JSON.parse(
                lastCreated
            );

        } catch (error) {

            console.error(error);

        }

    }

}


// =====================================================
// HELPER
// =====================================================

function text(value) {

    return (
        value === undefined ||
        value === null ||
        value === ""
    )
        ? "-"
        : String(value);

}


function currency(value) {

    const number =
        Number(
            String(value || 0)
                .replace(/₹/g, "")
                .replace(/,/g, "")
        );

    return (
        "₹" +
        (isNaN(number) ? 0 : number)
            .toLocaleString("en-IN")
    );

}


function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            text(value);

    }

}


// =====================================================
// NO LR
// =====================================================

if (!lr) {

    document.getElementById(
        "lrNumber"
    ).textContent = "LR NOT FOUND";

    document.getElementById(
        "infoLRNumber"
    ).textContent = "No LR selected";

} else {


    // =================================================
    // BASIC
    // =================================================

    const number =
        lr.lrNumber ||
        lr.lrNo ||
        "-";

    const status =
        lr.status ||
        "Pending";


    setText(
        "lrNumber",
        number
    );

    setText(
        "infoLRNumber",
        number
    );

    setText(
        "bookingDate",
        lr.bookingDate
    );

    setText(
        "lrType",
        lr.lrType
    );

    setText(
        "infoStatus",
        status
    );

    setText(
        "lrStatus",
        status
    );


    // =================================================
    // CUSTOMER
    // =================================================

    setText(
        "customerName",
        lr.customer?.name
    );

    setText(
        "customerPhone",
        lr.customer?.phone
    );

    setText(
        "customerCity",
        lr.customer?.city
    );

    setText(
        "customerAddress",
        lr.customer?.address
    );


    // =================================================
    // CONSIGNEE
    // =================================================

    setText(
        "consigneeName",
        lr.consignee?.name
    );

    setText(
        "consigneePhone",
        lr.consignee?.phone
    );

    setText(
        "consigneeCity",
        lr.consignee?.city
    );

    setText(
        "consigneeAddress",
        lr.consignee?.address
    );


    // =================================================
    // ROUTE
    // =================================================

    setText(
        "origin",
        lr.route?.origin
    );

    setText(
        "destination",
        lr.route?.destination
    );


    // =================================================
    // VEHICLE
    // =================================================

    setText(
        "vehicleNumber",
        lr.vehicle?.number
    );

    setText(
        "driverName",
        lr.vehicle?.driver
    );

    setText(
        "driverPhone",
        lr.vehicle?.driverPhone
    );


    // =================================================
    // CARGO
    // =================================================

    setText(
        "goods",
        lr.cargo?.goods
    );

    setText(
        "quantity",
        lr.cargo?.quantity
    );

    setText(
        "weight",
        lr.cargo?.weight
    );


    const freight =
        document.getElementById(
            "freight"
        );

    if (freight) {

        freight.textContent =
            currency(
                lr.cargo?.freight
            );

    }


    setText(
        "paymentMode",
        lr.cargo?.paymentMode
    );

    setText(
        "ewayBill",
        lr.cargo?.ewayBill
    );


    // =================================================
    // INSTRUCTIONS
    // =================================================

    const instructions =
        document.getElementById(
            "instructions"
        );

    if (instructions) {

        instructions.textContent =
            lr.cargo?.instructions ||
            "No special instructions provided.";

    }

}


// =====================================================
// DASHBOARD
// =====================================================

const dashboardBtn =
    document.getElementById(
        "dashboardBtn"
    );

if (dashboardBtn) {

    dashboardBtn.addEventListener(
        "click",
        () => {

            window.location.href =
                "dashboard-premium.html";

        }
    );

}


// =====================================================
// BACK TO ALL LRs
// =====================================================

const backBtn =
    document.getElementById(
        "backBtn"
    );

if (backBtn) {

    backBtn.addEventListener(
        "click",
        () => {

            window.location.href =
                "all-lr.html";

        }
    );

}


// =====================================================
// PRINT
// =====================================================

function printLR() {

    window.print();

}


const printBtn =
    document.getElementById(
        "printBtn"
    );

if (printBtn) {

    printBtn.addEventListener(
        "click",
        printLR
    );

}


const bottomPrintBtn =
    document.getElementById(
        "bottomPrintBtn"
    );

if (bottomPrintBtn) {

    bottomPrintBtn.addEventListener(
        "click",
        printLR
    );

}


// =====================================================
// THEME
// =====================================================

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const savedTheme =
    localStorage.getItem(
        "theme"
    );


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark"
    );

}


if (themeToggle) {

    themeToggle.addEventListener(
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
                "theme",
                dark ? "dark" : "light"
            );

        }
    );

}


// =====================================================
// MOBILE MENU
// =====================================================

const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );

const sidebar =
    document.querySelector(
        ".sidebar"
    );


if (
    mobileMenu &&
    sidebar
) {

    mobileMenu.addEventListener(
        "click",
        () => {

            sidebar.classList.toggle(
                "show"
            );

        }
    );

}


console.log(
    "View LR loaded successfully."
);