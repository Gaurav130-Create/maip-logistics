// =====================================================
// MAIP LOGISTICS - DASHBOARD
// =====================================================

console.log("MAIP Dashboard loading...");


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

    console.log("Logged in:", user.email);

});


// =====================================================
// 3. LOAD DATA
// =====================================================

function loadArray(key) {

    try {

        return JSON.parse(
            localStorage.getItem(key)
        ) || [];

    } catch (error) {

        console.error(
            "Unable to load " + key,
            error
        );

        return [];

    }

}


let lrData = loadArray("lrRecords");
let customers = loadArray("customers");
let vehicles = loadArray("vehicles");


console.log("LR Records:", lrData);
console.log("Customers:", customers);
console.log("Vehicles:", vehicles);


// =====================================================
// 4. HELPER FUNCTIONS
// =====================================================

function getFreight(lr) {

    const value =
        lr?.cargo?.freight ??
        lr?.freight ??
        lr?.amount ??
        lr?.price ??
        lr?.totalFreight ??
        0;

    const number = Number(
        String(value)
            .replace(/₹/g, "")
            .replace(/,/g, "")
            .trim()
    );

    return isNaN(number) ? 0 : number;

}


function formatCurrency(value) {

    return "₹" + Number(value || 0)
        .toLocaleString("en-IN");

}


function getBookingDate(lr) {

    return (
        lr?.bookingDate ||
        lr?.date ||
        ""
    );

}


function getCustomer(lr) {

    return (
        lr?.customer?.name ||
        lr?.customer ||
        "-"
    );

}


function getVehicle(lr) {

    return (
        lr?.vehicle?.number ||
        lr?.vehicle ||
        "-"
    );

}


function getOrigin(lr) {

    return (
        lr?.route?.origin ||
        lr?.origin ||
        "-"
    );

}


function getDestination(lr) {

    return (
        lr?.route?.destination ||
        lr?.destination ||
        "-"
    );

}


function getLRNumber(lr) {

    return (
        lr?.lrNumber ||
        lr?.lrNo ||
        "-"
    );

}


function escapeHTML(value) {

    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


function getTodayString() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// =====================================================
// 5. CURRENT DATE
// =====================================================

const currentDate =
    document.getElementById("currentDate");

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
// 6. BASIC COUNTS
// =====================================================

const totalLR = lrData.length;

const activeVehicles =
    vehicles.length;

const pendingLR =
    lrData.filter(lr => {

        return String(
            lr?.status || ""
        ).toLowerCase() === "pending";

    }).length;


const totalRevenue =
    lrData.reduce(
        (sum, lr) =>
            sum + getFreight(lr),
        0
    );


// =====================================================
// 7. UPDATE KPI
// =====================================================

const totalLRElement =
    document.getElementById("totalLR");

if (totalLRElement) {
    totalLRElement.textContent = totalLR;
}


const activeVehiclesElement =
    document.getElementById("activeVehicles");

if (activeVehiclesElement) {
    activeVehiclesElement.textContent =
        activeVehicles;
}


const pendingElement =
    document.getElementById("pendingLR");

if (pendingElement) {
    pendingElement.textContent =
        pendingLR;
}


const totalRevenueElement =
    document.getElementById("totalRevenue");

if (totalRevenueElement) {
    totalRevenueElement.textContent =
        formatCurrency(totalRevenue);
}


// Hero stats

const heroLRCount =
    document.getElementById("heroLRCount");

if (heroLRCount) {
    heroLRCount.textContent = totalLR;
}


const heroRevenue =
    document.getElementById("heroRevenue");

if (heroRevenue) {
    heroRevenue.textContent =
        formatCurrency(totalRevenue);
}


// Sidebar count

const sidebarLRCount =
    document.getElementById("sidebarLRCount");

if (sidebarLRCount) {
    sidebarLRCount.textContent = totalLR;
}


// =====================================================
// 8. TODAY DATA
// =====================================================

const today =
    getTodayString();


const todayLRs =
    lrData.filter(lr =>
        getBookingDate(lr) === today
    );


const todayBookings =
    todayLRs.length;


const todayDelivered =
    todayLRs.filter(lr =>
        String(lr?.status || "")
            .toLowerCase() === "delivered"
    ).length;


const todayTransit =
    todayLRs.filter(lr => {

        const status =
            String(lr?.status || "")
                .toLowerCase();

        return (
            status === "transit" ||
            status === "in transit"
        );

    }).length;


const todayRevenue =
    todayLRs.reduce(
        (sum, lr) =>
            sum + getFreight(lr),
        0
    );


// =====================================================
// 9. UPDATE TODAY CARDS
// =====================================================

const todayBookingsElement =
    document.getElementById("todayBookings");

if (todayBookingsElement) {
    todayBookingsElement.textContent =
        todayBookings;
}


const todayDeliveredElement =
    document.getElementById("todayDelivered");

if (todayDeliveredElement) {
    todayDeliveredElement.textContent =
        todayDelivered;
}


const todayTransitElement =
    document.getElementById("todayTransit");

if (todayTransitElement) {
    todayTransitElement.textContent =
        todayTransit;
}


const todayIncomeElement =
    document.getElementById("todayIncome");

if (todayIncomeElement) {
    todayIncomeElement.textContent =
        formatCurrency(todayRevenue);
}


const todayRevenueElement =
    document.getElementById("todayRevenue");

if (todayRevenueElement) {
    todayRevenueElement.textContent =
        formatCurrency(todayRevenue);
}


// =====================================================
// 10. MONTHLY REVENUE
// =====================================================

const now = new Date();

const currentMonth =
    now.getMonth();

const currentYear =
    now.getFullYear();


const monthlyRevenue =
    lrData.reduce(
        (sum, lr) => {

            const date =
                getBookingDate(lr);

            if (!date) {
                return sum;
            }

            const parts =
                String(date).split("-");

            if (parts.length !== 3) {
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

                return sum + getFreight(lr);

            }

            return sum;

        },
        0
    );


const monthlyRevenueElement =
    document.getElementById("monthlyRevenue");

if (monthlyRevenueElement) {

    monthlyRevenueElement.textContent =
        formatCurrency(monthlyRevenue);

}


const totalCollectionElement =
    document.getElementById("totalCollection");

if (totalCollectionElement) {

    totalCollectionElement.textContent =
        formatCurrency(totalRevenue);

}


// =====================================================
// 11. STATUS COUNTS
// =====================================================

const deliveredCount =
    lrData.filter(lr =>
        String(lr?.status || "")
            .toLowerCase() === "delivered"
    ).length;


const transitCount =
    lrData.filter(lr => {

        const status =
            String(lr?.status || "")
                .toLowerCase();

        return (
            status === "transit" ||
            status === "in transit"
        );

    }).length;


const pendingCount =
    lrData.filter(lr =>
        String(lr?.status || "")
            .toLowerCase() === "pending"
    ).length;


const statusTotal =
    document.getElementById("statusTotal");

if (statusTotal) {
    statusTotal.textContent =
        totalLR;
}


const deliveredElement =
    document.getElementById("deliveredCount");

if (deliveredElement) {
    deliveredElement.textContent =
        deliveredCount;
}


const transitElement =
    document.getElementById("transitCount");

if (transitElement) {
    transitElement.textContent =
        transitCount;
}


const pendingCountElement =
    document.getElementById("pendingCount");

if (pendingCountElement) {
    pendingCountElement.textContent =
        pendingCount;
}


// =====================================================
// 12. RECENT LR TABLE
// =====================================================

const tbody =
    document.getElementById(
        "recentLRTable"
    );


function renderRecentLRs(data) {

    if (!tbody) {
        return;
    }

    tbody.innerHTML = "";

    if (!data || data.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="7"
                    style="
                        text-align:center;
                        padding:40px;
                        color:#888;
                    ">
                    No LRs Found
                </td>
            </tr>
        `;

        return;
    }


    data
        .slice(-5)
        .reverse()
        .forEach(lr => {

            const status =
                String(
                    lr?.status || "Pending"
                );


            const lowerStatus =
                status.toLowerCase();


            let badge = "transit";

            if (lowerStatus === "delivered") {
                badge = "delivered";
            }

            else if (lowerStatus === "pending") {
                badge = "pending";
            }


            tbody.innerHTML += `
                <tr>

                    <td>
                        ${escapeHTML(
                            getLRNumber(lr)
                        )}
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
                            getOrigin(lr)
                        )}
                        →
                        ${escapeHTML(
                            getDestination(lr)
                        )}
                    </td>

                    <td>
                        ${escapeHTML(
                            getBookingDate(lr)
                        )}
                    </td>

                    <td>
                        ${formatCurrency(
                            getFreight(lr)
                        )}
                    </td>

                    <td>
                        <span class="status ${badge}">
                            ${escapeHTML(status)}
                        </span>
                    </td>

                </tr>
            `;

        });

}


renderRecentLRs(lrData);


// =====================================================
// 13. REFRESH BUTTON
// =====================================================

const refreshLR =
    document.getElementById("refreshLR");

if (refreshLR) {

    refreshLR.addEventListener(
        "click",
        () => {

            lrData =
                loadArray("lrRecords");

            renderRecentLRs(lrData);

            location.reload();

        }
    );

}


// =====================================================
// 14. VIEW ALL
// =====================================================

const viewAllLR =
    document.getElementById("viewAllLR");

if (viewAllLR) {

    viewAllLR.addEventListener(
        "click",
        () => {

            window.location.href =
                "all-lr.html";

        }
    );

}


// =====================================================
// 15. CREATE LR BUTTONS
// =====================================================

const createLRButtons = [

    "heroAddLR",
    "quickAddLR",
    "emptyAddLR"

];


createLRButtons.forEach(id => {

    const button =
        document.getElementById(id);

    if (button) {

        button.addEventListener(
            "click",
            () => {

                window.location.href =
                    "add-lr.html";

            }
        );

    }

});


// =====================================================
// 16. VIEW ALL HERO
// =====================================================

const heroViewAll =
    document.getElementById(
        "heroViewAll"
    );

if (heroViewAll) {

    heroViewAll.addEventListener(
        "click",
        () => {

            window.location.href =
                "all-lr.html";

        }
    );

}


// =====================================================
// 17. QUICK ACTIONS
// =====================================================

const quickCustomer =
    document.getElementById(
        "quickCustomer"
    );

if (quickCustomer) {

    quickCustomer.addEventListener(
        "click",
        () => {

            window.location.href =
                "customers.html";

        }
    );

}


const quickVehicle =
    document.getElementById(
        "quickVehicle"
    );

if (quickVehicle) {

    quickVehicle.addEventListener(
        "click",
        () => {

            window.location.href =
                "vehicles.html";

        }
    );

}


const quickReports =
    document.getElementById(
        "quickReports"
    );

if (quickReports) {

    quickReports.addEventListener(
        "click",
        () => {

            window.location.href =
                "reports.html";

        }
    );

}


// =====================================================
// 18. SEARCH
// =====================================================

const searchInput =
    document.getElementById(
        "globalSearch"
    );


if (searchInput) {

    searchInput.addEventListener(
        "input",
        () => {

            const search =
                searchInput.value
                    .toLowerCase()
                    .trim();


            if (!search) {

                renderRecentLRs(
                    lrData
                );

                return;

            }


            const filtered =
                lrData.filter(lr => {

                    return (

                        getLRNumber(lr)
                            .toLowerCase()
                            .includes(search)

                        ||

                        getCustomer(lr)
                            .toLowerCase()
                            .includes(search)

                        ||

                        getVehicle(lr)
                            .toLowerCase()
                            .includes(search)

                        ||

                        getOrigin(lr)
                            .toLowerCase()
                            .includes(search)

                        ||

                        getDestination(lr)
                            .toLowerCase()
                            .includes(search)

                    );

                });


            renderRecentLRs(filtered);

        }
    );

}


// =====================================================
// 19. RECENT ACTIVITY
// =====================================================

const activityList =
    document.getElementById(
        "activityList"
    );


function renderActivity() {

    if (!activityList) {
        return;
    }


    activityList.innerHTML = "";


    const recent =
        lrData
            .slice(-5)
            .reverse();


    if (recent.length === 0) {

        activityList.innerHTML = `
            <div class="activity-empty">
                <i class="fa-solid fa-clock"></i>
                <p>No recent activity</p>
            </div>
        `;

        return;

    }


    recent.forEach(lr => {

        activityList.innerHTML += `
            <div class="activity-item">

                <div class="activity-icon">
                    <i class="fa-solid fa-file-circle-plus"></i>
                </div>

                <div class="activity-content">

                    <strong>
                        New LR ${escapeHTML(
                            getLRNumber(lr)
                        )}
                    </strong>

                    <p>
                        created for
                        ${escapeHTML(
                            getCustomer(lr)
                        )}
                    </p>

                    <small>
                        ${escapeHTML(
                            getBookingDate(lr) ||
                            "Today"
                        )}
                    </small>

                </div>

            </div>
        `;

    });

}


renderActivity();


// =====================================================
// 20. REVENUE CHART
// =====================================================

const revenueCanvas =
    document.getElementById(
        "revenueChart"
    );


if (
    revenueCanvas &&
    typeof Chart !== "undefined"
) {

    const months = [
        "Jan", "Feb", "Mar",
        "Apr", "May", "Jun",
        "Jul", "Aug", "Sep",
        "Oct", "Nov", "Dec"
    ];


    const chartData =
        new Array(12).fill(0);


    lrData.forEach(lr => {

        const date =
            getBookingDate(lr);

        if (!date) {
            return;
        }


        const parts =
            String(date).split("-");


        if (parts.length !== 3) {
            return;
        }


        const month =
            Number(parts[1]) - 1;


        if (
            month >= 0 &&
            month <= 11
        ) {

            chartData[month] +=
                getFreight(lr);

        }

    });


    new Chart(
        revenueCanvas,
        {

            type: "line",

            data: {

                labels: months,

                datasets: [

                    {
                        label: "Revenue",
                        data: chartData,
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 4
                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: true
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {

                            callback:
                                value =>
                                    formatCurrency(
                                        value
                                    )

                        }

                    }

                }

            }

        }
    );

}


// =====================================================
// 21. STATUS CHART
// =====================================================

const statusCanvas =
    document.getElementById(
        "statusChart"
    );


if (
    statusCanvas &&
    typeof Chart !== "undefined"
) {

    new Chart(
        statusCanvas,
        {

            type: "doughnut",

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
                        ]

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {
                        display: false
                    }

                }

            }

        }
    );

}


// =====================================================
// 22. THEME
// =====================================================

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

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
// 23. NOTIFICATIONS
// =====================================================

const notificationBtn =
    document.getElementById(
        "notificationBtn"
    );

const notificationPanel =
    document.getElementById(
        "notificationPanel"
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


// =====================================================
// 24. MOBILE MENU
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


// =====================================================
// 25. LOGOUT
// =====================================================

const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async (event) => {

            event.preventDefault();


            try {

                await signOut(auth);

                window.location.href =
                    "login.html";

            }

            catch (error) {

                console.error(
                    "Logout error:",
                    error
                );

                alert(
                    "Logout failed."
                );

            }

        }
    );

}


// =====================================================
// FINAL
// =====================================================

console.log(
    "================================="
);

console.log(
    "MAIP Dashboard Ready"
);

console.log(
    "Total LRs:",
    totalLR
);

console.log(
    "Total Revenue:",
    totalRevenue
);

console.log(
    "================================="
);
// =====================================================
// PROFILE DROPDOWN
// =====================================================

const userMenu =
    document.getElementById("userMenu");

const profileDropdown =
    document.getElementById("profileDropdown");


if (userMenu && profileDropdown) {

    userMenu.addEventListener("click", (event) => {

        event.stopPropagation();

        profileDropdown.classList.toggle("show");

    });

}


// Close profile when clicking outside

document.addEventListener("click", (event) => {

    if (
        profileDropdown &&
        userMenu &&
        !profileDropdown.contains(event.target) &&
        !userMenu.contains(event.target)
    ) {

        profileDropdown.classList.remove("show");

    }

});
// =====================================================
// PROFILE NAME
// =====================================================

const profileData = JSON.parse(
    localStorage.getItem("maipAdminProfile") || "{}"
);

const name = profileData.name || "Admin";


// HERO
const hero = document.querySelector(".hero-content h2");

if (hero) {
    hero.textContent = `Good Morning, ${name} 👋`;
}


// TOP RIGHT
const topName = document.querySelector(
    "#userMenu .user-text strong"
);

if (topName) {
    topName.textContent = name;
}


// SIDEBAR
const sidebarName = document.querySelector(
    "#sidebarProfileBtn .profile-info strong"
);

if (sidebarName) {
    sidebarName.textContent = name;
}


// AVATARS
document.querySelectorAll(
    ".top-avatar, .profile-avatar"
).forEach((avatar) => {

    avatar.textContent =
        name.charAt(0).toUpperCase();

});

console.log("PROFILE NAME:", name);