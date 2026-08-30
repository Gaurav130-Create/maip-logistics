document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Reports Loaded");


    /* ================= DATA ================= */

    let lrData = [];

    let customers = [];

    let vehicles = [];


    try {

        lrData =
            JSON.parse(
                localStorage.getItem("lrData")
            ) || [];

        customers =
            JSON.parse(
                localStorage.getItem("customers")
            ) || [];

        vehicles =
            JSON.parse(
                localStorage.getItem("vehicles")
            ) || [];

    } catch (error) {

        console.error(
            "Unable to load local data",
            error
        );

    }


    let filteredData = [...lrData];


    /* ================= ELEMENTS ================= */

    const fromDate =
        document.getElementById("fromDate");

    const toDate =
        document.getElementById("toDate");

    const applyFilter =
        document.getElementById("applyFilter");

    const resetFilter =
        document.getElementById("resetFilter");

    const themeBtn =
        document.getElementById("themeBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const sidebar =
        document.getElementById("sidebar");

    const reportTable =
        document.getElementById("reportTable");

    const customerRanking =
        document.getElementById("customerRanking");


    /* ================= HELPERS ================= */

    function money(value) {

        return (
            "₹" +
            Number(value || 0)
                .toLocaleString("en-IN")
        );

    }


    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            value == null
                ? ""
                : String(value);

        return div.innerHTML;

    }


    function getStatus(lr) {

        return (
            lr.status ||
            "Pending"
        );

    }


    function getCustomer(lr) {

        return (
            lr.customer ||
            "Unknown Customer"
        );

    }


    function getVehicle(lr) {

        return (
            lr.vehicle ||
            "-"
        );

    }


    function getDate(lr) {

        return (
            lr.bookingDate ||
            lr.date ||
            ""
        );

    }


    function statusClass(status) {

        const value =
            String(status)
                .toLowerCase();

        if (
            value === "delivered"
        ) {

            return "delivered";

        }

        if (
            value === "pending"
        ) {

            return "pending";

        }

        return "transit";

    }


    /* ================= FILTER ================= */

    function filterData() {

        const from =
            fromDate.value;

        const to =
            toDate.value;


        filteredData =
            lrData.filter(lr => {

                const date =
                    getDate(lr);


                if (
                    from &&
                    date < from
                ) {

                    return false;

                }


                if (
                    to &&
                    date > to
                ) {

                    return false;

                }


                return true;

            });


        updateEverything();

    }


    applyFilter.addEventListener(
        "click",
        filterData
    );


    resetFilter.addEventListener(
        "click",
        () => {

            fromDate.value = "";

            toDate.value = "";

            filteredData =
                [...lrData];

            updateEverything();

        }
    );


    /* ================= KPI ================= */

    function updateKPIs() {

        const total =
            filteredData.length;


        const delivered =
            filteredData.filter(
                lr =>
                    getStatus(lr) ===
                    "Delivered"
            ).length;


        const pending =
            filteredData.filter(
                lr =>
                    getStatus(lr) ===
                    "Pending"
            ).length;


        const revenue =
            filteredData.reduce(
                (sum, lr) =>
                    sum +
                    Number(
                        lr.freight || 0
                    ),
                0
            );


        document.getElementById(
            "reportTotalLR"
        ).textContent = total;


        document.getElementById(
            "reportDelivered"
        ).textContent = delivered;


        document.getElementById(
            "reportPending"
        ).textContent = pending;


        document.getElementById(
            "reportRevenue"
        ).textContent =
            money(revenue);


        document.getElementById(
            "chartRevenue"
        ).textContent =
            money(revenue);

    }


    /* ================= STATUS ================= */

    function getStatusCounts() {

        const delivered =
            filteredData.filter(
                lr =>
                    getStatus(lr) ===
                    "Delivered"
            ).length;


        const pending =
            filteredData.filter(
                lr =>
                    getStatus(lr) ===
                    "Pending"
            ).length;


        const transit =
            filteredData.filter(
                lr =>
                    getStatus(lr) ===
                    "Transit" ||
                    getStatus(lr) ===
                    "In Transit"
            ).length;


        return {
            delivered,
            pending,
            transit
        };

    }


    /* ================= REVENUE CHART ================= */

    let revenueChart;

    function buildRevenueChart() {

        const canvas =
            document.getElementById(
                "revenueChart"
            );


        if (!canvas) return;


        const monthly =
            new Array(12).fill(0);


        filteredData.forEach(lr => {

            const date =
                getDate(lr);


            if (!date) return;


            const month =
                new Date(date)
                    .getMonth();


            monthly[month] +=
                Number(
                    lr.freight || 0
                );

        });


        if (revenueChart) {

            revenueChart.destroy();

        }


        revenueChart =
            new Chart(
                canvas,
                {

                    type: "line",

                    data: {

                        labels: [

                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Sep",
                            "Oct",
                            "Nov",
                            "Dec"

                        ],

                        datasets: [

                            {

                                label:
                                    "Revenue",

                                data:
                                    monthly,

                                borderWidth:
                                    3,

                                tension:
                                    .4,

                                fill:
                                    true

                            }

                        ]

                    },

                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        plugins: {

                            legend: {
                                display: false
                            }

                        },

                        scales: {

                            y: {

                                beginAtZero:
                                    true,

                                ticks: {

                                    callback:
                                        value =>
                                            "₹" +
                                            Number(
                                                value
                                            )
                                                .toLocaleString(
                                                    "en-IN"
                                                )

                                }

                            }

                        }

                    }

                }
            );

    }


    /* ================= STATUS CHART ================= */

    let statusChart;

    function buildStatusChart() {

        const canvas =
            document.getElementById(
                "statusChart"
            );


        if (!canvas) return;


        const counts =
            getStatusCounts();


        if (statusChart) {

            statusChart.destroy();

        }


        statusChart =
            new Chart(
                canvas,
                {

                    type: "doughnut",

                    data: {

                        labels: [

                            "Delivered",
                            "Transit",
                            "Pending"

                        ],

                        datasets: [

                            {

                                data: [

                                    counts.delivered,
                                    counts.transit,
                                    counts.pending

                                ]

                            }

                        ]

                    },

                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        cutout:
                            "70%",

                        plugins: {

                            legend: {
                                display: false
                            }

                        }

                    }

                }
            );


        document.getElementById(
            "statusDelivered"
        ).textContent =
            counts.delivered;


        document.getElementById(
            "statusTransit"
        ).textContent =
            counts.transit;


        document.getElementById(
            "statusPending"
        ).textContent =
            counts.pending;

    }


    /* ================= MONTHLY CHART ================= */

    let monthlyChart;

    function buildMonthlyChart() {

        const canvas =
            document.getElementById(
                "monthlyChart"
            );


        if (!canvas) return;


        const monthly =
            new Array(12).fill(0);


        filteredData.forEach(lr => {

            const date =
                getDate(lr);


            if (!date) return;


            const month =
                new Date(date)
                    .getMonth();


            monthly[month]++;

        });


        if (monthlyChart) {

            monthlyChart.destroy();

        }


        monthlyChart =
            new Chart(
                canvas,
                {

                    type: "bar",

                    data: {

                        labels: [

                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Sep",
                            "Oct",
                            "Nov",
                            "Dec"

                        ],

                        datasets: [

                            {

                                label:
                                    "LRs",

                                data:
                                    monthly,

                                borderRadius:
                                    6

                            }

                        ]

                    },

                    options: {

                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        plugins: {

                            legend: {
                                display: false
                            }

                        },

                        scales: {

                            y: {

                                beginAtZero:
                                    true,

                                ticks: {
                                    precision: 0
                                }

                            }

                        }

                    }

                }
            );

    }


    /* ================= TOP CUSTOMERS ================= */

    function buildCustomerRanking() {

        customerRanking.innerHTML =
            "";


        if (
            filteredData.length === 0
        ) {

            customerRanking.innerHTML = `

                <div class="empty-ranking">

                    No customer data available.

                </div>

            `;

            return;

        }


        const customerMap = {};


        filteredData.forEach(lr => {

            const name =
                getCustomer(lr);


            if (!customerMap[name]) {

                customerMap[name] = {

                    count: 0,
                    revenue: 0

                };

            }


            customerMap[name].count++;


            customerMap[name].revenue +=
                Number(
                    lr.freight || 0
                );

        });


        const ranking =
            Object.entries(
                customerMap
            )
                .sort(
                    (a,b) =>
                        b[1].revenue -
                        a[1].revenue
                )
                .slice(0,5);


        ranking.forEach(
            ([name,data],index) => {

                customerRanking.innerHTML += `

                    <div class="rank-item">

                        <div class="rank-number">
                            ${index + 1}
                        </div>

                        <div class="rank-name">

                            <strong>
                                ${escapeHTML(name)}
                            </strong>

                            <small>
                                ${data.count}
                                LR${data.count !== 1 ? "s" : ""}
                            </small>

                        </div>

                        <div class="rank-value">

                            ${money(
                                data.revenue
                            )}

                        </div>

                    </div>

                `;

            }
        );

    }


    /* ================= TABLE ================= */

    function buildTable() {

        reportTable.innerHTML =
            "";


        document.getElementById(
            "recordCount"
        ).textContent =
            `${filteredData.length} Record${filteredData.length !== 1 ? "s" : ""}`;


        if (
            filteredData.length === 0
        ) {

            reportTable.innerHTML = `

                <tr>

                    <td
                        colspan="6"
                        style="
                            text-align:center;
                            padding:35px;
                            color:#94a3b8;
                        "
                    >

                        No LR records found.

                    </td>

                </tr>

            `;

            return;

        }


        [...filteredData]
            .reverse()
            .slice(0,20)
            .forEach(lr => {

                const status =
                    getStatus(lr);


                reportTable.innerHTML += `

                    <tr>

                        <td>
                            <strong>
                                ${escapeHTML(
                                    lr.lrNo || "-"
                                )}
                            </strong>
                        </td>

                        <td>
                            ${escapeHTML(
                                getCustomer(lr)
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                getVehicle(lr)
                            )}
                        </td>

                        <td>
                            ${escapeHTML(
                                getDate(lr) || "-"
                            )}
                        </td>

                        <td>

                            <span
                                class="status ${statusClass(status)}">

                                ${escapeHTML(status)}

                            </span>

                        </td>

                        <td>

                            <strong>
                                ${money(
                                    lr.freight
                                )}
                            </strong>

                        </td>

                    </tr>

                `;

            });

    }


    /* ================= EXPORT ================= */

    document.getElementById(
        "exportReport"
    ).addEventListener(
        "click",
        () => {

            if (
                typeof XLSX ===
                "undefined"
            ) {

                alert(
                    "Excel library is not loaded."
                );

                return;

            }


            if (
                filteredData.length === 0
            ) {

                alert(
                    "No report data available."
                );

                return;

            }


            const data =
                filteredData.map(
                    lr => ({

                        "LR Number":
                            lr.lrNo || "",

                        "Customer":
                            lr.customer || "",

                        "Vehicle":
                            lr.vehicle || "",

                        "Origin":
                            lr.origin || "",

                        "Destination":
                            lr.destination || "",

                        "Booking Date":
                            getDate(lr),

                        "Status":
                            getStatus(lr),

                        "Freight":
                            Number(
                                lr.freight || 0
                            )

                    })
                );


            const worksheet =
                XLSX.utils.json_to_sheet(
                    data
                );


            const workbook =
                XLSX.utils.book_new();


            XLSX.utils.book_append_sheet(
                workbook,
                worksheet,
                "MAIP Report"
            );


            XLSX.writeFile(
                workbook,
                "MAIP_Logistics_Report.xlsx"
            );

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


    /* ================= UPDATE ALL ================= */

    function updateEverything() {

        updateKPIs();

        buildRevenueChart();

        buildStatusChart();

        buildMonthlyChart();

        buildCustomerRanking();

        buildTable();

    }


    /* ================= INITIAL ================= */

    updateEverything();


    console.log(
        "MAIP Reports initialized successfully."
    );

});