document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP LR Print Page Loaded");


    /* ================= DATA ================= */

    let lrData = [];


    try {

        lrData =
            JSON.parse(
                localStorage.getItem("lrData")
            ) || [];

    } catch {

        lrData = [];

    }


    /* ================= GET SELECTED LR ================= */

    const params =
        new URLSearchParams(
            window.location.search
        );


    const requestedLR =
        params.get("lr");


    let selectedLR = null;


    if (requestedLR) {

        selectedLR =
            lrData.find(
                lr =>
                    String(lr.lrNo) ===
                    String(requestedLR)
            );

    }


    /*
     * Fallback:
     * If no LR number is passed,
     * use the latest LR.
     */

    if (!selectedLR && lrData.length > 0) {

        selectedLR =
            lrData[lrData.length - 1];

    }


    /* ================= HELPERS ================= */

    function setText(id, value) {

        const element =
            document.getElementById(id);


        if (element) {

            element.textContent =
                value || "-";

        }

    }


    function money(value) {

        return (
            "₹" +
            Number(value || 0)
                .toLocaleString("en-IN")
        );

    }


    /* ================= NO DATA ================= */

    if (!selectedLR) {

        setText(
            "lrNumber",
            "NO LR DATA"
        );

        setText(
            "lrNoMeta",
            "-"
        );

        setText(
            "bookingDate",
            "-"
        );

        setText(
            "vehicleNo",
            "-"
        );

        setText(
            "consignor",
            "-"
        );

        setText(
            "consignee",
            "-"
        );

        setText(
            "origin",
            "-"
        );

        setText(
            "destination",
            "-"
        );

        setText(
            "freight",
            "₹0"
        );

        setText(
            "totalFreight",
            "₹0"
        );


        console.warn(
            "No LR record available for printing."
        );

    }


    /* ================= POPULATE ================= */

    if (selectedLR) {

        const status =
            selectedLR.status ||
            "Pending";


        const freight =
            Number(
                selectedLR.freight || 0
            );


        setText(
            "lrNumber",
            selectedLR.lrNo ||
            "LR-0000"
        );


        setText(
            "lrNoMeta",
            selectedLR.lrNo ||
            "-"
        );


        setText(
            "bookingDate",
            selectedLR.bookingDate ||
            selectedLR.date ||
            "-"
        );


        setText(
            "lrStatus",
            status
        );


        setText(
            "vehicleNo",
            selectedLR.vehicle ||
            selectedLR.vehicleNo ||
            "-"
        );


        setText(
            "consignor",
            selectedLR.consignor ||
            selectedLR.customer ||
            "-"
        );


        setText(
            "consignorAddress",
            selectedLR.consignorAddress ||
            "Address not available"
        );


        setText(
            "consignee",
            selectedLR.consignee ||
            "-"
        );


        setText(
            "consigneeAddress",
            selectedLR.consigneeAddress ||
            "Address not available"
        );


        setText(
            "origin",
            selectedLR.origin ||
            "-"
        );


        setText(
            "destination",
            selectedLR.destination ||
            "-"
        );


        setText(
            "goods",
            selectedLR.goods ||
            selectedLR.description ||
            "General Goods"
        );


        setText(
            "quantity",
            selectedLR.quantity ||
            "-"
        );


        setText(
            "weight",
            selectedLR.weight ||
            "-"
        );


        setText(
            "freight",
            money(freight)
        );


        setText(
            "totalFreight",
            money(freight)
        );


        setText(
            "remarks",
            selectedLR.remarks ||
            "Goods received in good condition."
        );


        setText(
            "paymentStatus",
            selectedLR.paymentStatus ||
            "Pending"
        );

    }


    /* ================= GENERATED DATE ================= */

    const now =
        new Date();


    setText(
        "generatedDate",
        now.toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        )
    );


    /* ================= COMPANY ================= */

    try {

        const company =
            JSON.parse(
                localStorage.getItem(
                    "maipCompany"
                )
            ) || {};


        if (
            company.companyName
        ) {

            const companyHeading =
                document.querySelector(
                    ".company h1"
                );


            if (companyHeading) {

                companyHeading.textContent =
                    company.companyName
                        .toUpperCase();

            }

        }


        if (
            company.companyAddress
        ) {

            setText(
                "companyAddress",
                company.companyAddress
            );

        }

    } catch {

        console.log(
            "Company data unavailable."
        );

    }


    /* ================= PRINT ================= */

    const printBtn =
        document.getElementById(
            "printBtn"
        );


    printBtn.addEventListener(
        "click",
        () => {

            window.print();

        }
    );


    /* ================= DOWNLOAD / PRINT ================= */

    const downloadBtn =
        document.getElementById(
            "downloadBtn"
        );


    downloadBtn.addEventListener(
        "click",
        () => {

            window.print();

        }
    );


    /* ================= BACK ================= */

    const backBtn =
        document.getElementById(
            "backBtn"
        );


    backBtn.addEventListener(
        "click",
        () => {

            if (
                document.referrer &&
                document.referrer.includes(
                    "all-lr"
                )
            ) {

                window.history.back();

            }

            else {

                window.location.href =
                    "all-lr.html";

            }

        }
    );


    console.log(
        "LR Print initialized successfully."
    );

});