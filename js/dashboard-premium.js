// =====================================================
// MAIP LOGISTICS — PREMIUM DASHBOARD JS
// =====================================================

console.log("MAIP Premium Dashboard loading...");


// =====================================================
// 1. FIREBASE AUTH
// =====================================================

import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";


// =====================================================
// 2. AUTH CHECK
// =====================================================

onAuthStateChanged(auth, (user) => {

    if (!user) {

        console.log("No authenticated user.");

        window.location.href = "login.html";

        return;

    }

    console.log(
        "Authenticated:",
        user.email
    );

});


// =====================================================
// 3. LOAD LOCAL STORAGE DATA
// =====================================================

function loadArray(key) {

    try {

        const data =
            JSON.parse(
                localStorage.getItem(key)
            );

        return Array.isArray(data)
            ? data
            : [];

    }

    catch (error) {

        console.error(
            `Unable to load ${key}:`,
            error
        );

        return [];

    }

}


let lrData =
    loadArray("lrRecords");


let customers =
    loadArray("customers");


let vehicles =
    loadArray("vehicles");


console.log("Premium Dashboard Data:", {

    lrData,
    customers,
    vehicles

});


// =====================================================
// 4. HELPER FUNCTIONS
// =====================================================

function money(value) {

    let number =
        Number(
            String(value ?? 0)
                .replace(/₹/g, "")
                .replace(/,/g, "")
                .trim()
        );

    if (isNaN(number)) {

        number = 0;

    }

    return (
        "₹" +
        number.toLocaleString("en-IN")
    );

}


function freight(lr) {

    if (!lr) {

        return 0;

    }

    const value =
        lr.freight ??
        lr.amount ??
        lr.totalFreight ??
        lr.totalAmount ??
        lr.price ??
        0;


    const number =
        Number(
            String(value)
                .replace(/₹/g, "")
                .replace(/,/g, "")
                .trim()
        );


    return isNaN(number)
        ? 0
        : number;

}


function statusOf(lr) {

    return String(
        lr?.status || "Pending"
    )
        .trim()
        .toLowerCase();

}


function bookingDate(lr) {

    return (
        lr?.bookingDate ||
        lr?.date ||
        ""
    );

}


function todayString() {

    const d =
        new Date();

    const year =
        d.getFullYear();

    const month =
        String(
            d.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            d.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function escapeHTML(value) {

    return String(
        value ?? ""
    )
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


// =====================================================
// 5. DATE
// =====================================================

const currentDate =
    document.getElementById(
        "currentDate"
    );


if (currentDate) {

    currentDate.textContent =
        new Date().toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );

}


// =====================================================
// 6. BASIC STATISTICS
// =====================================================

const totalLR =
    lrData.length;


const activeVehicles =
    vehicles.length;


const pendingLR =
    lrData.filter(
        lr =>
            statusOf(lr) === "pending"
    ).length;


const totalRevenue =
    lrData.reduce(
        (sum, lr) =>
            sum + freight(lr),
        0
    );


// =====================================================
// 7. TODAY STATISTICS
// =====================================================

const today =
    todayString();


const todayLRs =
    lrData.filter(
        lr =>
            bookingDate(lr) === today
    );


const todayBookings =
    todayLRs.length;


const todayDelivered =
    todayLRs.filter(
        lr =>
            statusOf(lr) === "delivered"
    ).length;


const todayTransit =
    todayLRs.filter(
        lr =>
            statusOf(lr) === "transit" ||
            statusOf(lr) === "in transit"
    ).length;


const todayRevenue =
    todayLRs.reduce(
        (sum, lr) =>
            sum + freight(lr),
        0
    );


// =====================================================
// 8. MONTH REVENUE
// =====================================================

const now =
    new Date();


const currentMonth =
    now.getMonth();


const currentYear =
    now.getFullYear();


const monthlyRevenue =
    lrData.reduce(
        (sum, lr) => {

            const date =
                bookingDate(lr);


            if (!date) {

                return sum;

            }


            const parts =
                String(date).split("-");


            if (
                parts.length !== 3
            ) {

                return sum;

            }


            const year =
                Number(parts[0]);


            const month =
                Number(parts[1]) - 1;


            if (
                year === currentYear &&
                month === currentMonth
            ) {

                return (
                    sum + freight(lr)
                );

            }


            return sum;

        },
        0
    );


// =====================================================
// 9. UPDATE ELEMENT
// =====================================================

function setText(
    id,
    value
) {

    const element =
        document.getElementById(id);


    if (element) {

        element.textContent =
            value;

    }

}


// =====================================================
// 10. UPDATE DASHBOARD NUMBERS
// =====================================================

setText(
    "totalLR",
    totalLR
);


setText(
    "activeVehicles",
    activeVehicles
);


setText(
    "pendingLR",
    pendingLR
);


setText(
    "totalRevenue",
    money(totalRevenue)
);


setText(
    "todayBookings",
    todayBookings
);


setText(
    "todayDelivered",
    todayDelivered
);


setText(
    "todayTransit",
    todayTransit
);


setText(
    "todayIncome",
    money(todayRevenue)
);


setText(
    "todayRevenue",
    money(todayRevenue)
);


setText(
    "monthlyRevenue",
    money(monthlyRevenue)
);


setText(
    "totalCollection",
    money(totalRevenue)
);


// Hero

setText(
    "heroLRCount",
    totalLR
);


setText(
    "heroRevenue",
    money(totalRevenue)
);


// Sidebar

setText(
    "sidebarLRCount",
    totalLR
);


// Status center

setText(
    "statusTotal",
    totalLR
);


// =====================================================
// 11. STATUS COUNTS
// =====================================================

const deliveredCount =
    lrData.filter(
        lr =>
            statusOf(lr) === "delivered"
    ).length;


const transitCount =
    lrData.filter(
        lr =>
            statusOf(lr) === "transit" ||
            statusOf(lr) === "in transit"
    ).length;


const pendingCount =
    lrData.filter(
        lr =>
            statusOf(lr) === "pending"
    ).length;


setText(
    "deliveredCount",
    deliveredCount
);


setText(
    "transitCount",
    transitCount
);


setText(
    "pendingCount",
    pendingCount
);


// =====================================================
// 12. RECENT LR TABLE
// =====================================================

const recentTable =
    document.getElementById(
        "recentLRTable"
    );


const emptyState =
    document.getElementById(
        "emptyState"
    );


function getStatusClass(status) {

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


function renderLRTable(
    data
) {

    if (!recentTable) {

        return;

    }


    recentTable.innerHTML = "";


    if (
        !data ||
        data.length === 0
    ) {

        if (emptyState) {

            emptyState.style.display =
                "block";

        }

        return;

    }


    if (emptyState) {

        emptyState.style.display =
            "none";

    }


    data
        .slice(-6)
        .reverse()
        .forEach(
            (lr) => {

                const status =
                    lr.status ||
                    "Pending";


                const statusClass =
                    getStatusClass(
                        status
                    );


                recentTable.innerHTML += `

                    <tr>

                        <td>
                            ${escapeHTML(
                                lr.lrNo ||
                                "-"
                            )}
                        </td>


                        <td>
                            ${escapeHTML(
                                lr.customer ||
                                "-"
                            )}
                        </td>


                        <td>
                            ${escapeHTML(
                                lr.vehicle ||
                                "-"
                            )}
                        </td>


                        <td>

                            <span class="route">

                                ${escapeHTML(
                                    lr.origin ||
                                    "-"
                                )}

                                <span class="route-arrow">
                                    →
                                </span>

                                ${escapeHTML(
                                    lr.destination ||
                                    "-"
                                )}

                            </span>

                        </td>


                        <td>
                            ${escapeHTML(
                                bookingDate(lr) ||
                                "-"
                            )}
                        </td>


                        <td>
                            <strong>
                                ${money(
                                    freight(lr)
                                )}
                            </strong>
                        </td>


                        <td>

                            <span
                                class="
                                    status-badge
                                    ${statusClass}
                                "
                            >
                                ${escapeHTML(
                                    status
                                )}
                            </span>

                        </td>

                    </tr>

                `;

            }
        );

}


renderLRTable(
    lrData
);


// =====================================================
// 13. REVENUE CHART
// =====================================================

const revenueCanvas =
    document.getElementById(
        "revenueChart"
    );


let revenueChart = null;


function createRevenueChart() {

    if (
        !revenueCanvas ||
        typeof Chart === "undefined"
    ) {

        return;

    }


    const labels = [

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

    ];


    const values =
        new Array(12).fill(0);


    lrData.forEach(
        (lr) => {

            const date =
                bookingDate(lr);


            if (!date) {

                return;

            }


            const parts =
                String(date).split("-");


            if (
                parts.length !== 3
            ) {

                return;

            }


            const month =
                Number(parts[1]) - 1;


            if (
                month >= 0 &&
                month <= 11
            ) {

                values[month] +=
                    freight(lr);

            }

        }
    );


    revenueChart =
        new Chart(
            revenueCanvas,
            {

                type: "line",

                data: {

                    labels,

                    datasets: [

                        {

                            label:
                                "Revenue",

                            data:
                                values,

                            borderWidth:
                                3,

                            tension:
                                0.4,

                            fill:
                                true,

                            pointRadius:
                                4,

                            pointHoverRadius:
                                6

                        }

                    ]

                },

                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,

                    interaction: {

                        intersect:
                            false,

                        mode:
                            "index"

                    },

                    plugins: {

                        legend: {

                            display:
                                false

                        },

                        tooltip: {

                            callbacks: {

                                label:
                                    function(
                                        context
                                    ) {

                                        return (
                                            " Revenue: " +
                                            money(
                                                context.raw
                                            )
                                        );

                                    }

                            }

                        }

                    },

                    scales: {

                        y: {

                            beginAtZero:
                                true,

                            ticks: {

                                callback:
                                    function(
                                        value
                                    ) {

                                        return money(
                                            value
                                        );

                                    }

                            },

                            grid: {

                                color:
                                    "rgba(148,163,184,0.12)"

                            }

                        },

                        x: {

                            grid: {

                                display:
                                    false

                            }

                        }

                    }

                }

            }
        );

}


createRevenueChart();


// =====================================================
// 14. STATUS CHART
// =====================================================

const statusCanvas =
    document.getElementById(
        "statusChart"
    );


let statusChart = null;


function createStatusChart() {

    if (
        !statusCanvas ||
        typeof Chart === "undefined"
    ) {

        return;

    }


    statusChart =
        new Chart(
            statusCanvas,
            {

                type:
                    "doughnut",

                data: {

                    labels: [

                        "Delivered",
                        "In Transit",
                        "Pending"

                    ],

                    datasets: [

                        {

                            data: [

                                deliveredCount,
                                transitCount,
                                pendingCount

                            ],

                            borderWidth:
                                0,

                            spacing:
                                3

                        }

                    ]

                },

                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,

                    cutout:
                        "72%",

                    plugins: {

                        legend: {

                            display:
                                false

                        }

                    }

                }

            }
        );

}


createStatusChart();


// =====================================================
// 15. GLOBAL SEARCH
// =====================================================

const globalSearch =
    document.getElementById(
        "globalSearch"
    );


if (globalSearch) {

    globalSearch.addEventListener(
        "input",
        () => {

            const query =
                globalSearch.value
                    .toLowerCase()
                    .trim();


            if (!query) {

                renderLRTable(
                    lrData
                );

                return;

            }


            const filtered =
                lrData.filter(
                    (lr) => {

                        return (

                            String(
                                lr.lrNo || ""
                            )
                                .toLowerCase()
                                .includes(query)

                            ||

                            String(
                                lr.customer || ""
                            )
                                .toLowerCase()
                                .includes(query)

                            ||

                            String(
                                lr.vehicle || ""
                            )
                                .toLowerCase()
                                .includes(query)

                            ||

                            String(
                                lr.origin || ""
                            )
                                .toLowerCase()
                                .includes(query)

                            ||

                            String(
                                lr.destination || ""
                            )
                                .toLowerCase()
                                .includes(query)

                        );

                    }
                );


            renderLRTable(
                filtered
            );

        }
    );

}


// =====================================================
// 16. NAVIGATION HELPER
// =====================================================

function goTo(
    page
) {

    window.location.href =
        page;

}


// =====================================================
// 17. ADD LR BUTTONS
// =====================================================

const heroAddLR =
    document.getElementById(
        "heroAddLR"
    );


const quickAddLR =
    document.getElementById(
        "quickAddLR"
    );


const emptyAddLR =
    document.getElementById(
        "emptyAddLR"
    );


if (heroAddLR) {

    heroAddLR.addEventListener(
        "click",
        () =>
            goTo("add-lr.html")
    );

}


if (quickAddLR) {

    quickAddLR.addEventListener(
        "click",
        () =>
            goTo("add-lr.html")
    );

}


if (emptyAddLR) {

    emptyAddLR.addEventListener(
        "click",
        () =>
            goTo("add-lr.html")
    );

}


// =====================================================
// 18. VIEW ALL LR
// =====================================================

const heroViewAll =
    document.getElementById(
        "heroViewAll"
    );


const viewAllLR =
    document.getElementById(
        "viewAllLR"
    );


if (heroViewAll) {

    heroViewAll.addEventListener(
        "click",
        () =>
            goTo("all-lr.html")
    );

}


if (viewAllLR) {

    viewAllLR.addEventListener(
        "click",
        () =>
            goTo("all-lr.html")
    );

}


// =====================================================
// 19. QUICK ACTIONS
// =====================================================

const quickCustomer =
    document.getElementById(
        "quickCustomer"
    );


const quickVehicle =
    document.getElementById(
        "quickVehicle"
    );


const quickReports =
    document.getElementById(
        "quickReports"
    );


if (quickCustomer) {

    quickCustomer.addEventListener(
        "click",
        () =>
            goTo("customers.html")
    );

}


if (quickVehicle) {

    quickVehicle.addEventListener(
        "click",
        () =>
            goTo("vehicles.html")
    );

}


if (quickReports) {

    quickReports.addEventListener(
        "click",
        () =>
            goTo("reports.html")
    );

}


// =====================================================
// 20. REFRESH DATA
// =====================================================

const refreshLR =
    document.getElementById(
        "refreshLR"
    );


if (refreshLR) {

    refreshLR.addEventListener(
        "click",
        () => {

            lrData =
                loadArray("lrData");


            customers =
                loadArray("customers");


            vehicles =
                loadArray("vehicles");


            location.reload();

        }
    );

}


// =====================================================
// 21. STATUS CHART REFRESH
// =====================================================

const statusRefresh =
    document.getElementById(
        "statusRefresh"
    );


if (statusRefresh) {

    statusRefresh.addEventListener(
        "click",
        () => {

            location.reload();

        }
    );

}


// =====================================================
// 22. NOTIFICATIONS
// =====================================================

const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );


const notificationPanel =
    document.getElementById(
        "notificationPanel"
    );


const clearNotifications =
    document.getElementById(
        "clearNotifications"
    );


const notificationList =
    document.getElementById(
        "notificationList"
    );


if (
    notificationBtn &&
    notificationPanel
) {

    notificationBtn.addEventListener(
        "click",
        (event) => {

            event.stopPropagation();

            notificationPanel.classList.toggle(
                "show"
            );

        }
    );

}


if (
    clearNotifications &&
    notificationList
) {

    clearNotifications.addEventListener(
        "click",
        () => {

            notificationList.innerHTML = `

                <div
                    style="
                        text-align:center;
                        padding:30px;
                        color:#94a3b8;
                        font-size:10px;
                    "
                >

                    No notifications

                </div>

            `;


            const dot =
                document.getElementById(
                    "notificationDot"
                );


            if (dot) {

                dot.style.display =
                    "none";

            }

        }
    );

}


// =====================================================
// 23. THEME
// =====================================================

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const savedTheme =
    localStorage.getItem(
        "premiumTheme"
    );


function updateThemeIcon() {

    if (!themeToggle) {

        return;

    }


    const dark =
        document.body.classList.contains(
            "dark"
        );


    themeToggle.innerHTML =
        dark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

}


if (
    savedTheme === "dark"
) {

    document.body.classList.add(
        "dark"
    );

}


updateThemeIcon();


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
                "premiumTheme",
                dark
                    ? "dark"
                    : "light"
            );


            updateThemeIcon();

        }
    );

}


// =====================================================
// 24. MOBILE SIDEBAR
// =====================================================

const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );


const sidebar =
    document.getElementById(
        "sidebar"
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


// Close sidebar after nav click

if (sidebar) {

    sidebar
        .querySelectorAll(
            ".nav-item"
        )
        .forEach(
            (link) => {

                link.addEventListener(
                    "click",
                    () => {

                        sidebar.classList.remove(
                            "show"
                        );

                    }
                );

            }
        );

}


// =====================================================
// 25. USER MENU
// =====================================================

const userMenu =
    document.getElementById(
        "userMenu"
    );


const sidebarProfileBtn =
    document.getElementById(
        "sidebarProfileBtn"
    );


if (userMenu) {

    userMenu.addEventListener(
        "click",
        () => {

            alert(
                "Logged in as Admin"
            );

        }
    );

}


if (sidebarProfileBtn) {

    sidebarProfileBtn.addEventListener(
        "click",
        () => {

            alert(
                "MAIP Logistics Administrator"
            );

        }
    );

}


// =====================================================
// 26. CLOSE NOTIFICATIONS OUTSIDE
// =====================================================

document.addEventListener(
    "click",
    (event) => {

        if (
            notificationPanel &&
            notificationBtn &&
            !notificationPanel.contains(
                event.target
            ) &&
            !notificationBtn.contains(
                event.target
            )
        ) {

            notificationPanel.classList.remove(
                "show"
            );

        }

    }
);


// =====================================================
// 27. KEYBOARD SHORTCUT
// =====================================================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            (event.metaKey ||
             event.ctrlKey) &&
            event.key.toLowerCase() === "k"
        ) {

            event.preventDefault();

            if (globalSearch) {

                globalSearch.focus();

            }

        }

    }
);


// =====================================================
// 28. LOGOUT
// =====================================================

const logoutExisting =
    document.getElementById(
        "logoutBtn"
    );


if (logoutExisting) {

    logoutExisting.addEventListener(
        "click",
        async (event) => {

            event.preventDefault();


            const confirmLogout =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!confirmLogout) {

                return;

            }


            try {

                await signOut(
                    auth
                );


                window.location.href =
                    "login.html";

            }

            catch (error) {

                console.error(
                    "Logout error:",
                    error
                );


                alert(
                    "Logout failed: " +
                    error.message
                );

            }

        }
    );

}


// =====================================================
// 29. FINAL
// =====================================================

console.log(
    "================================="
);

console.log(
    "MAIP PREMIUM DASHBOARD READY"
);

console.log(
    "Total LRs:",
    totalLR
);

console.log(
    "Total Revenue:",
    money(totalRevenue)
);

console.log(
    "Active Vehicles:",
    activeVehicles
);

console.log(
    "Pending LRs:",
    pendingLR
);

console.log(
    "================================="
);
// =====================================================
// LOAD ADMIN PROFILE NAME
// =====================================================

const savedProfile = JSON.parse(
    localStorage.getItem("maipAdminProfile")
) || {};

const adminName = savedProfile.name || "Admin";


// HERO
const heroGreeting = document.querySelector(".hero-content h2");

if (heroGreeting) {
    heroGreeting.textContent =
        `Good Morning, ${adminName} 👋`;
}


// TOP RIGHT PROFILE
const topProfileName = document.querySelector(
    "#userMenu .user-text strong"
);

if (topProfileName) {
    topProfileName.textContent = adminName;
}


// SIDEBAR PROFILE
const sidebarProfileName = document.querySelector(
    "#sidebarProfileBtn .profile-info strong"
);

if (sidebarProfileName) {
    sidebarProfileName.textContent = adminName;
}


// AVATARS
const initial =
    adminName.trim().charAt(0).toUpperCase();

document.querySelectorAll(
    ".top-avatar, .profile-avatar"
).forEach(avatar => {
    avatar.textContent = initial;
});


console.log("Dashboard Admin Name:", adminName);