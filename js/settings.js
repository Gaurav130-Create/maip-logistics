document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Settings Loaded");


    /* ================= ELEMENTS ================= */

    const sidebar =
        document.getElementById("sidebar");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const themeBtn =
        document.getElementById("themeBtn");

    const tabs =
        document.querySelectorAll(".settings-tab");

    const sections =
        document.querySelectorAll(".settings-section");


    /* ================= TABS ================= */

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            const target =
                tab.dataset.section;


            tabs.forEach(item => {

                item.classList.remove(
                    "active"
                );

            });


            sections.forEach(section => {

                section.classList.remove(
                    "active"
                );

            });


            tab.classList.add(
                "active"
            );


            const section =
                document.getElementById(
                    target
                );


            if (section) {

                section.classList.add(
                    "active"
                );

            }

        });

    });


    /* ================= THEME ================= */

    function applyTheme(theme) {

        if (theme === "dark") {

            document.body.classList.add(
                "dark"
            );


            themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

        }

        else {

            document.body.classList.remove(
                "dark"
            );


            themeBtn.innerHTML =
                '<i class="fa-solid fa-moon"></i>';

        }


        localStorage.setItem(
            "maipTheme",
            theme
        );


        updateThemeSwitch();

    }


    function updateThemeSwitch() {

        const switchElement =
            document.getElementById(
                "darkModeSwitch"
            );


        if (!switchElement) return;


        switchElement.checked =
            document.body.classList.contains(
                "dark"
            );

    }


    const savedTheme =
        localStorage.getItem(
            "maipTheme"
        ) || "light";


    applyTheme(
        savedTheme
    );


    themeBtn.addEventListener(
        "click",
        () => {

            const dark =
                document.body.classList.contains(
                    "dark"
                );


            applyTheme(
                dark
                    ? "light"
                    : "dark"
            );

        }
    );


    /* ================= DARK MODE SWITCH ================= */

    const darkModeSwitch =
        document.getElementById(
            "darkModeSwitch"
        );


    if (darkModeSwitch) {

        darkModeSwitch.addEventListener(
            "change",
            () => {

                applyTheme(
                    darkModeSwitch.checked
                        ? "dark"
                        : "light"
                );

            }
        );

    }


    /* ================= THEME OPTIONS ================= */

    const themeOptions =
        document.querySelectorAll(
            ".theme-option"
        );


    function updateThemeOptions() {

        const current =
            localStorage.getItem(
                "maipTheme"
            ) || "light";


        themeOptions.forEach(option => {

            option.classList.toggle(
                "selected",
                option.dataset.theme ===
                current
            );

        });

    }


    themeOptions.forEach(option => {

        option.addEventListener(
            "click",
            () => {

                applyTheme(
                    option.dataset.theme
                );

                updateThemeOptions();

            }
        );

    });


    updateThemeOptions();


    /* ================= PROFILE ================= */

    const profileForm =
        document.getElementById(
            "profileForm"
        );


    const adminName =
        document.getElementById(
            "adminName"
        );


    const adminEmail =
        document.getElementById(
            "adminEmail"
        );


    const adminPhone =
        document.getElementById(
            "adminPhone"
        );


    const profileDisplayName =
        document.getElementById(
            "profileDisplayName"
        );


    let profileData;


    try {

        profileData =
            JSON.parse(
                localStorage.getItem(
                    "maipProfile"
                )
            ) || {};

    } catch {

        profileData = {};

    }


    adminName.value =
        profileData.name || "Admin";


    adminEmail.value =
        profileData.email || "";


    adminPhone.value =
        profileData.phone || "";


    profileDisplayName.textContent =
        profileData.name || "Admin";


    profileForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const data = {

                name:
                    adminName.value.trim() ||
                    "Admin",

                email:
                    adminEmail.value.trim(),

                phone:
                    adminPhone.value.trim()

            };


            localStorage.setItem(
                "maipProfile",
                JSON.stringify(data)
            );


            profileDisplayName.textContent =
                data.name;


            alert(
                "Profile saved successfully."
            );

        }
    );


    /* ================= COMPANY ================= */

    const companyForm =
        document.getElementById(
            "companyForm"
        );


    const companyFields = {

        companyName:
            document.getElementById(
                "companyName"
            ),

        companyEmail:
            document.getElementById(
                "companyEmail"
            ),

        companyPhone:
            document.getElementById(
                "companyPhone"
            ),

        gstNumber:
            document.getElementById(
                "gstNumber"
            ),

        companyWebsite:
            document.getElementById(
                "companyWebsite"
            ),

        companyAddress:
            document.getElementById(
                "companyAddress"
            )

    };


    let companyData;


    try {

        companyData =
            JSON.parse(
                localStorage.getItem(
                    "maipCompany"
                )
            ) || {};

    } catch {

        companyData = {};

    }


    Object.keys(companyFields)
        .forEach(key => {

            if (
                companyData[key] !==
                undefined
            ) {

                companyFields[key].value =
                    companyData[key];

            }

        });


    companyForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const data = {};


            Object.keys(companyFields)
                .forEach(key => {

                    data[key] =
                        companyFields[key]
                            .value
                            .trim();

                });


            localStorage.setItem(
                "maipCompany",
                JSON.stringify(data)
            );


            alert(
                "Company details saved successfully."
            );

        }
    );


    /* ================= SYSTEM SWITCHES ================= */

    const switches = [

        "notificationSwitch",
        "autoSaveSwitch",
        "compactSwitch",
        "timeSwitch"

    ];


    switches.forEach(id => {

        const element =
            document.getElementById(id);


        if (!element) return;


        const saved =
            localStorage.getItem(
                "setting_" + id
            );


        if (saved !== null) {

            element.checked =
                saved === "true";

        }


        element.addEventListener(
            "change",
            () => {

                localStorage.setItem(
                    "setting_" + id,
                    element.checked
                );

            }
        );

    });


    /* ================= DATA COUNT ================= */

    function getArray(key) {

        try {

            return JSON.parse(
                localStorage.getItem(key)
            ) || [];

        } catch {

            return [];

        }

    }


    function updateDataCounts() {

        const lr =
            getArray("lrData");

        const customer =
            getArray("customers");

        const vehicle =
            getArray("vehicles");


        document.getElementById(
            "dataLR"
        ).textContent =
            lr.length;


        document.getElementById(
            "dataCustomers"
        ).textContent =
            customer.length;


        document.getElementById(
            "dataVehicles"
        ).textContent =
            vehicle.length;

    }


    updateDataCounts();


    /* ================= BACKUP ================= */

    const exportDataBtn =
        document.getElementById(
            "exportDataBtn"
        );


    exportDataBtn.addEventListener(
        "click",
        () => {

            const backup = {

                exportedAt:
                    new Date().toISOString(),

                lrData:
                    getArray("lrData"),

                customers:
                    getArray("customers"),

                vehicles:
                    getArray("vehicles"),

                profile:
                    JSON.parse(
                        localStorage.getItem(
                            "maipProfile"
                        ) || "{}"
                    ),

                company:
                    JSON.parse(
                        localStorage.getItem(
                            "maipCompany"
                        ) || "{}"
                    )

            };


            const blob =
                new Blob(
                    [
                        JSON.stringify(
                            backup,
                            null,
                            2
                        )
                    ],
                    {
                        type:
                            "application/json"
                    }
                );


            const url =
                URL.createObjectURL(
                    blob
                );


            const link =
                document.createElement(
                    "a"
                );


            link.href =
                url;


            link.download =
                "MAIP_Logistics_Backup.json";


            link.click();


            URL.revokeObjectURL(
                url
            );

        }
    );


    /* ================= CLEAR DATA ================= */

    const clearDataBtn =
        document.getElementById(
            "clearDataBtn"
        );


    clearDataBtn.addEventListener(
        "click",
        () => {

            const firstConfirm =
                confirm(
                    "This will permanently delete your LR, customer and vehicle data. Continue?"
                );


            if (!firstConfirm) {

                return;

            }


            const secondConfirm =
                confirm(
                    "Are you absolutely sure? This action cannot be undone."
                );


            if (!secondConfirm) {

                return;

            }


            localStorage.removeItem(
                "lrData"
            );

            localStorage.removeItem(
                "customers"
            );

            localStorage.removeItem(
                "vehicles"
            );


            updateDataCounts();


            alert(
                "All operational data has been cleared."
            );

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


    /* ================= LOGOUT ================= */

    const logoutBtn =
        document.getElementById(
            "logoutBtn"
        );


    logoutBtn.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!confirmed) {

                return;

            }


            /*
             * Firebase logout can be connected here.
             * Current project keeps the session flow unchanged.
             */

            window.location.href =
                "login.html";

        }
    );


    console.log(
        "MAIP Settings initialized successfully."
    );

});