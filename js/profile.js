// =====================================================
// MAIP LOGISTICS - PROFILE JAVASCRIPT
// =====================================================


// =====================================================
// FIREBASE
// =====================================================

import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut,
    updatePassword
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";


// =====================================================
// ELEMENTS
// =====================================================

const profileForm =
    document.getElementById("profileForm");

const fullName =
    document.getElementById("fullName");

const phone =
    document.getElementById("phone");

const email =
    document.getElementById("email");

const heroName =
    document.getElementById("heroName");

const heroEmail =
    document.getElementById("heroEmail");

const dashboardBtn =
    document.getElementById("dashboardBtn");

const themeToggle =
    document.getElementById("themeToggle");

const mobileMenu =
    document.getElementById("mobileMenu");

const sidebar =
    document.querySelector(".sidebar");

const changePasswordBtn =
    document.getElementById("changePasswordBtn");

const passwordModal =
    document.getElementById("passwordModal");

const closePasswordModal =
    document.getElementById("closePasswordModal");

const passwordForm =
    document.getElementById("passwordForm");

const newPassword =
    document.getElementById("newPassword");

const confirmPassword =
    document.getElementById("confirmPassword");

const logoutBtn =
    document.getElementById("logoutBtn");


// =====================================================
// AUTHENTICATION
// =====================================================

onAuthStateChanged(auth, (user) => {

    if (!user) {

        console.log("User not logged in.");

        window.location.href =
            "login.html";

        return;
    }


    console.log(
        "Profile logged in:",
        user.email
    );


    // Firebase email

    if (email) {

        email.value =
            user.email || "";

    }


    if (heroEmail) {

        heroEmail.textContent =
            user.email || "Administrator";

    }


    // Load saved profile

    loadProfile(user);

});


// =====================================================
// LOAD PROFILE
// =====================================================

function loadProfile(user) {

    let savedProfile = {};

    try {

        savedProfile =
            JSON.parse(
                localStorage.getItem(
                    "maipAdminProfile"
                )
            ) || {};

    }

    catch (error) {

        console.error(
            "Error loading profile:",
            error
        );

        savedProfile = {};

    }


    const name =
        savedProfile.name ||
        user.displayName ||
        "Admin";


    const savedPhone =
        savedProfile.phone ||
        "";


    // Full name

    if (fullName) {

        fullName.value =
            name;

    }


    // Phone

    if (phone) {

        phone.value =
            savedPhone;

    }


    // Hero name

    if (heroName) {

        heroName.textContent =
            name;

    }


    // Update initials

    updateInitials(name);


    console.log(
        "Profile loaded:",
        name
    );

}


// =====================================================
// UPDATE INITIALS
// =====================================================

function updateInitials(name) {

    const cleanName =
        String(name || "Admin").trim();


    const firstLetter =
        cleanName.charAt(0).toUpperCase();


    document
        .querySelectorAll(
            ".profile-avatar-large, .top-avatar, .profile-big-avatar, .profile-avatar"
        )
        .forEach((element) => {

            element.textContent =
                firstLetter;

        });

}


// =====================================================
// SAVE PROFILE
// =====================================================

if (profileForm) {

    profileForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const name =
                fullName
                    ? fullName.value.trim()
                    : "";


            const phoneNumber =
                phone
                    ? phone.value.trim()
                    : "";


            // Name required

            if (!name) {

                alert(
                    "Please enter your full name."
                );

                if (fullName) {

                    fullName.focus();

                }

                return;

            }


            // Profile data

            const profileData = {

                name: name,

                phone: phoneNumber

            };


            // SAVE PROFILE

            localStorage.setItem(
                "maipAdminProfile",
                JSON.stringify(profileData)
            );


            // Update current page

            if (heroName) {

                heroName.textContent =
                    name;

            }


            updateInitials(name);


            console.log(
                "Profile saved successfully:",
                profileData
            );


            alert(
                "Profile updated successfully!"
            );

        }
    );

}


// =====================================================
// DASHBOARD BUTTON
// =====================================================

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
// CHANGE PASSWORD MODAL
// =====================================================

if (changePasswordBtn) {

    changePasswordBtn.addEventListener(
        "click",
        () => {

            if (!passwordModal) {
                return;
            }


            passwordModal.classList.add(
                "show"
            );


            if (newPassword) {

                newPassword.focus();

            }

        }
    );

}


// =====================================================
// CLOSE PASSWORD MODAL
// =====================================================

if (closePasswordModal) {

    closePasswordModal.addEventListener(
        "click",
        () => {

            if (passwordModal) {

                passwordModal.classList.remove(
                    "show"
                );

            }


            if (passwordForm) {

                passwordForm.reset();

            }

        }
    );

}


// =====================================================
// CLOSE MODAL OUTSIDE
// =====================================================

if (passwordModal) {

    passwordModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                passwordModal
            ) {

                passwordModal.classList.remove(
                    "show"
                );


                if (passwordForm) {

                    passwordForm.reset();

                }

            }

        }
    );

}


// =====================================================
// UPDATE PASSWORD
// =====================================================

if (passwordForm) {

    passwordForm.addEventListener(
        "submit",
        async (event) => {

            event.preventDefault();


            const password =
                newPassword
                    ? newPassword.value.trim()
                    : "";


            const confirm =
                confirmPassword
                    ? confirmPassword.value.trim()
                    : "";


            // Password length

            if (password.length < 6) {

                alert(
                    "Password must contain at least 6 characters."
                );

                return;

            }


            // Password match

            if (password !== confirm) {

                alert(
                    "Passwords do not match."
                );

                return;

            }


            const user =
                auth.currentUser;


            if (!user) {

                alert(
                    "Your session has expired. Please login again."
                );

                window.location.href =
                    "login.html";

                return;

            }


            try {

                await updatePassword(
                    user,
                    password
                );


                alert(
                    "Password changed successfully!"
                );


                passwordForm.reset();


                if (passwordModal) {

                    passwordModal.classList.remove(
                        "show"
                    );

                }

            }

            catch (error) {

                console.error(
                    "Password update error:",
                    error
                );


                if (
                    error.code ===
                    "auth/requires-recent-login"
                ) {

                    alert(
                        "For security, please logout and login again before changing your password."
                    );

                }

                else {

                    alert(
                        "Unable to change password: " +
                        error.message
                    );

                }

            }

        }
    );

}


// =====================================================
// LOGOUT
// =====================================================

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async () => {

            const confirmLogout =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (!confirmLogout) {

                return;

            }


            try {

                await signOut(auth);


                console.log(
                    "Logout successful."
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
// DARK MODE
// =====================================================

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark"
    );


    if (themeToggle) {

        themeToggle.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    }

}


if (themeToggle) {

    themeToggle.addEventListener(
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
                "theme",
                isDark
                    ? "dark"
                    : "light"
            );


            themeToggle.innerHTML =
                isDark
                    ? '<i class="fa-solid fa-sun"></i>'
                    : '<i class="fa-solid fa-moon"></i>';

        }
    );

}


// =====================================================
// MOBILE SIDEBAR
// =====================================================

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
// PHONE INPUT
// =====================================================

if (phone) {

    phone.addEventListener(
        "input",
        () => {

            phone.value =
                phone.value.replace(
                    /[^0-9+ ]/g,
                    ""
                );

        }
    );

}


// =====================================================
// FINAL
// =====================================================

console.log(
    "MAIP Profile System Loaded Successfully."
);