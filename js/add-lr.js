document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const form = document.getElementById("lrForm");

    const lrNumber = document.getElementById("lrNumber");
    const lrPreview = document.getElementById("lrPreview");

    const bookingDate = document.getElementById("bookingDate");

    const freight = document.getElementById("freight");
    const freightPreview = document.getElementById("freightPreview");

    const resetBtn = document.getElementById("resetBtn");
    const cancelBtn = document.getElementById("cancelBtn");
    const printBtn = document.getElementById("printBtn");

    const backDashboard =
        document.getElementById("backDashboard");

    const themeBtn =
        document.getElementById("themeBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const successModal =
        document.getElementById("successModal");

    const generatedLR =
        document.getElementById("generatedLR");

    const modalPrint =
        document.getElementById("modalPrint");

    const modalDashboard =
        document.getElementById("modalDashboard");


    /* =====================================================
       DASHBOARD REDIRECT
    ===================================================== */

    function goToDashboard() {

       window.location.href = "./dashboard-premium.html";
    }


    /* =====================================================
       DATE
    ===================================================== */

    const today = new Date();

    const year =
        today.getFullYear();

    const month =
        String(today.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(today.getDate())
            .padStart(2, "0");

    const todayString =
        `${year}-${month}-${day}`;


    if (bookingDate) {

        bookingDate.value =
            todayString;

    }


    /* =====================================================
       GENERATE LR NUMBER
    ===================================================== */

    function generateLRNumber() {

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

            records = [];

        }


        let maxNumber = 0;


        records.forEach(record => {

            if (!record || !record.lrNumber) {
                return;
            }


            const lr =
                String(record.lrNumber);


            const match =
                lr.match(/LR-(\d+)/i);


            if (match) {

                const number =
                    parseInt(
                        match[1],
                        10
                    );


                if (
                    !isNaN(number) &&
                    number > maxNumber
                ) {

                    maxNumber = number;

                }

            }

        });


        const nextNumber =
            maxNumber + 1;


        return `LR-${String(nextNumber).padStart(4, "0")}`;

    }


    function setLRNumber() {

        if (!lrNumber) {
            return;
        }


        const number =
            generateLRNumber();


        lrNumber.value =
            number;


        if (lrPreview) {

            lrPreview.textContent =
                number;

        }

    }


    setLRNumber();


    /* =====================================================
       FREIGHT PREVIEW
    ===================================================== */

    function updateFreight() {

        if (!freight) {
            return;
        }


        const value =
            parseFloat(freight.value) || 0;


        if (freightPreview) {

            freightPreview.textContent =
                "₹" +
                value.toLocaleString("en-IN");

        }

    }


    if (freight) {

        freight.addEventListener(
            "input",
            updateFreight
        );

    }


    updateFreight();


    /* =====================================================
       GET INPUT VALUE
    ===================================================== */

    function getValue(id) {

        const element =
            document.getElementById(id);


        if (!element) {
            return "";
        }


        return String(
            element.value ?? ""
        ).trim();

    }


    /* =====================================================
       SAVE LR
    ===================================================== */

    if (form) {

        form.addEventListener(
            "submit",
            (event) => {

                event.preventDefault();


                if (!form.checkValidity()) {

                    form.reportValidity();

                    return;

                }


                const record = {

                    id: Date.now(),

                    lrNumber:
                        getValue("lrNumber"),

                    bookingDate:
                        getValue("bookingDate"),

                    status:
                        getValue("status") ||
                        "Pending",

                    lrType:
                        getValue("lrType"),


                    /* ================= CUSTOMER ================= */

                    customer: {

                        name:
                            getValue("customerName"),

                        phone:
                            getValue("customerPhone"),

                        city:
                            getValue("customerCity"),

                        address:
                            getValue("customerAddress")

                    },


                    /* ================= CONSIGNEE ================= */

                    consignee: {

                        name:
                            getValue("consigneeName"),

                        phone:
                            getValue("consigneePhone"),

                        city:
                            getValue("consigneeCity"),

                        address:
                            getValue("consigneeAddress")

                    },


                    /* ================= ROUTE ================= */

                    route: {

                        origin:
                            getValue("origin"),

                        destination:
                            getValue("destination")

                    },


                    /* ================= VEHICLE ================= */

                    vehicle: {

                        number:
                            getValue("vehicleNumber"),

                        driver:
                            getValue("driverName"),

                        driverPhone:
                            getValue("driverPhone"),

                        mode:
                            getValue("transportMode")

                    },


                    /* ================= CARGO ================= */

                    cargo: {

                        goods:
                            getValue("goods"),

                        quantity:
                            getValue("quantity"),

                        weight:
                            getValue("weight"),

                        freight:
                            getValue("freight"),

                        paymentMode:
                            getValue("paymentMode"),

                        ewayBill:
                            getValue("ewayBill"),

                        instructions:
                            getValue("instructions")

                    },


                    createdAt:
                        new Date().toISOString()

                };


                /* =================================================
                   GET EXISTING RECORDS
                ================================================= */

                let records = [];


                try {

                    records =
                        JSON.parse(
                            localStorage.getItem("lrRecords")
                        ) || [];


                    if (!Array.isArray(records)) {

                        records = [];

                    }

                } catch (error) {

                    console.error(
                        "Error reading LR records:",
                        error
                    );

                    records = [];

                }


                /* =================================================
                   ADD NEW RECORD
                ================================================= */

                records.push(record);


                /* =================================================
                   SAVE ALL LRs
                ================================================= */

                localStorage.setItem(
                    "lrRecords",
                    JSON.stringify(records)
                );


                /* =================================================
                   SAVE LAST CREATED LR
                ================================================= */

                localStorage.setItem(
                    "lastCreatedLR",
                    JSON.stringify(record)
                );


                /* =================================================
                   SAVE CUSTOMER
                ================================================= */

                saveCustomer(record);


                /* =================================================
                   SAVE VEHICLE
                ================================================= */

                saveVehicle(record);


                /* =================================================
                   SHOW SUCCESS MODAL
                ================================================= */

                if (generatedLR) {

                    generatedLR.textContent =
                        record.lrNumber;

                }


                if (successModal) {

                    successModal.classList.add(
                        "show"
                    );

                }


                console.log(
                    "LR Created Successfully:",
                    record
                );

            }
        );

    }


    /* =====================================================
       SAVE CUSTOMER
    ===================================================== */

    function saveCustomer(record) {

        const customer =
            record?.customer;


        if (!customer?.name) {
            return;
        }


        let customers = [];


        try {

            customers =
                JSON.parse(
                    localStorage.getItem("customers")
                ) || [];


            if (!Array.isArray(customers)) {

                customers = [];

            }

        } catch (error) {

            console.error(
                "Error reading customers:",
                error
            );

            customers = [];

        }


        const newName =
            String(customer.name)
                .trim()
                .toLowerCase();


        const exists =
            customers.some(item => {

                const existingName =
                    String(
                        item?.name ?? ""
                    )
                        .trim()
                        .toLowerCase();


                return (
                    existingName !== "" &&
                    existingName === newName
                );

            });


        if (!exists) {

            customers.push({

                id: Date.now(),

                name:
                    customer.name,

                phone:
                    customer.phone,

                city:
                    customer.city,

                address:
                    customer.address

            });


            localStorage.setItem(
                "customers",
                JSON.stringify(customers)
            );

        }

    }


    /* =====================================================
       SAVE VEHICLE
    ===================================================== */

    function saveVehicle(record) {

        const vehicle =
            record?.vehicle;


        if (!vehicle?.number) {
            return;
        }


        let vehicles = [];


        try {

            vehicles =
                JSON.parse(
                    localStorage.getItem("vehicles")
                ) || [];


            if (!Array.isArray(vehicles)) {

                vehicles = [];

            }

        } catch (error) {

            console.error(
                "Error reading vehicles:",
                error
            );

            vehicles = [];

        }


        const newNumber =
            String(
                vehicle.number ?? ""
            )
                .trim()
                .toLowerCase();


        if (!newNumber) {
            return;
        }


        const exists =
            vehicles.some(item => {

                const existingNumber =
                    String(
                        item?.number ??
                        item?.vehicleNumber ??
                        item?.registrationNumber ??
                        ""
                    )
                        .trim()
                        .toLowerCase();


                return (
                    existingNumber !== "" &&
                    existingNumber === newNumber
                );

            });


        if (!exists) {

            vehicles.push({

                id: Date.now(),

                number:
                    vehicle.number,

                driver:
                    vehicle.driver,

                driverPhone:
                    vehicle.driverPhone,

                mode:
                    vehicle.mode

            });


            localStorage.setItem(
                "vehicles",
                JSON.stringify(vehicles)
            );

        }

    }


    /* =====================================================
       RESET
    ===================================================== */

    if (resetBtn) {

        resetBtn.addEventListener(
            "click",
            () => {

                const confirmReset =
                    confirm(
                        "Are you sure you want to reset all LR details?"
                    );


                if (!confirmReset) {
                    return;
                }


                if (form) {

                    form.reset();

                }


                if (bookingDate) {

                    bookingDate.value =
                        todayString;

                }


                setLRNumber();

                updateFreight();

            }
        );

    }


    /* =====================================================
       CANCEL
    ===================================================== */

    if (cancelBtn) {

        cancelBtn.addEventListener(
            "click",
            () => {

                const hasData =

                    getValue("customerName") ||

                    getValue("consigneeName") ||

                    getValue("origin") ||

                    getValue("destination") ||

                    getValue("goods");


                if (hasData) {

                    const confirmCancel =
                        confirm(
                            "Discard this LR and return to Dashboard?"
                        );


                    if (!confirmCancel) {
                        return;
                    }

                }


                goToDashboard();

            }
        );

    }


    /* =====================================================
       TOP DASHBOARD BUTTON
    ===================================================== */

    if (backDashboard) {

        backDashboard.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                goToDashboard();

            }
        );

    }


    /* =====================================================
       PRINT BUTTON
    ===================================================== */

    if (printBtn) {

        printBtn.addEventListener(
            "click",
            () => {

                window.print();

            }
        );

    }


    /* =====================================================
       MODAL PRINT
    ===================================================== */

    if (modalPrint) {

        modalPrint.addEventListener(
            "click",
            () => {

                window.print();

            }
        );

    }


    /* =====================================================
       MODAL DASHBOARD
    ===================================================== */

    if (modalDashboard) {

        modalDashboard.addEventListener(
            "click",
            (event) => {

                event.preventDefault();

                goToDashboard();

            }
        );

    }


    /* =====================================================
       CLOSE SUCCESS MODAL
    ===================================================== */

    if (successModal) {

        successModal.addEventListener(
            "click",
            (event) => {

                if (
                    event.target ===
                    successModal
                ) {

                    successModal.classList.remove(
                        "show"
                    );

                }

            }
        );

    }


    /* =====================================================
       THEME
    ===================================================== */

    const savedTheme =
        localStorage.getItem("maipTheme");


    if (
        savedTheme === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );


        if (themeBtn) {

            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

    }


    if (themeBtn) {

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

    }


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    if (mobileMenu) {

        mobileMenu.addEventListener(
            "click",
            () => {

                const sidebar =
                    document.querySelector(
                        ".sidebar"
                    );


                if (sidebar) {

                    sidebar.classList.toggle(
                        "open"
                    );

                }

            }
        );

    }


    /* =====================================================
       CLOSE MOBILE SIDEBAR
    ===================================================== */

    document
        .querySelectorAll(
            ".sidebar-nav a"
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                () => {

                    const sidebar =
                        document.querySelector(
                            ".sidebar"
                        );


                    if (sidebar) {

                        sidebar.classList.remove(
                            "open"
                        );

                    }

                }
            );

        });


    /* =====================================================
       VEHICLE NUMBER UPPERCASE
    ===================================================== */

    const vehicleInput =
        document.getElementById(
            "vehicleNumber"
        );


    if (vehicleInput) {

        vehicleInput.addEventListener(
            "input",
            () => {

                vehicleInput.value =
                    vehicleInput.value.toUpperCase();

            }
        );

    }


    /* =====================================================
       PHONE VALIDATION
    ===================================================== */

    const phoneInputs =
        document.querySelectorAll(
            'input[type="tel"]'
        );


    phoneInputs.forEach(input => {

        input.addEventListener(
            "input",
            () => {

                input.value =
                    input.value.replace(
                        /[^0-9+ ]/g,
                        ""
                    );

            }
        );

    });


    /* =====================================================
       FINAL
    ===================================================== */

    console.log(
        "MAIP Add LR System Loaded Successfully"
    );

});
const resetBtn = document.getElementById("resetBtn");

if (resetBtn) {

    resetBtn.addEventListener("click", () => {

        const confirmReset = confirm(
            "Are you sure you want to reset all LR details?"
        );

        if (!confirmReset) return;

        document.getElementById("lrForm").reset();

        // New LR number
        setLRNumber();

        // Today's date
        const today = new Date();

        const year = today.getFullYear();
        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        document.getElementById("bookingDate").value =
            `${year}-${month}-${day}`;

        // Freight preview reset
        const freightPreview =
            document.getElementById("freightPreview");

        if (freightPreview) {
            freightPreview.textContent = "₹0";
        }

    });

}