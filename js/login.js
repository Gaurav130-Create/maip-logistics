import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import { auth } from "./firebase.js";


document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Login initialized");


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const loginForm =
        document.getElementById("loginForm");

    const emailInput =
        document.getElementById("email");

    const passwordInput =
        document.getElementById("password");

    const loginBtn =
        document.getElementById("loginBtn");

    const loginBtnText =
        document.getElementById("loginBtnText");

    const loginBtnIcon =
        document.getElementById("loginBtnIcon");

    const messageBox =
        document.getElementById("messageBox");

    const togglePassword =
        document.getElementById("togglePassword");

    const forgotPassword =
        document.getElementById("forgotPassword");


    /* =====================================================
       MESSAGE
    ===================================================== */

    function showMessage(
        message,
        type = "error"
    ) {

        if (!messageBox) return;

        messageBox.textContent =
            message;

        messageBox.className =
            `message show ${type}`;

    }


    function clearMessage() {

        if (!messageBox) return;

        messageBox.textContent = "";

        messageBox.className =
            "message";

    }


    /* =====================================================
       LOADING
    ===================================================== */

    function setLoading(loading) {

        if (!loginBtn) return;

        if (loading) {

            loginBtn.classList.add(
                "loading"
            );

            loginBtnText.textContent =
                "Signing in...";

        } else {

            loginBtn.classList.remove(
                "loading"
            );

            loginBtnText.textContent =
                "Sign In";

        }

    }


    /* =====================================================
       PASSWORD TOGGLE
    ===================================================== */

    if (togglePassword) {

        togglePassword.addEventListener(
            "click",
            () => {

                const isPassword =
                    passwordInput.type ===
                    "password";


                passwordInput.type =
                    isPassword
                        ? "text"
                        : "password";


                const icon =
                    togglePassword.querySelector(
                        "i"
                    );


                if (icon) {

                    icon.className =
                        isPassword
                            ? "fa-regular fa-eye-slash"
                            : "fa-regular fa-eye";

                }

            }
        );

    }


    /* =====================================================
       LOGIN
    ===================================================== */

    if (loginForm) {

        loginForm.addEventListener(
            "submit",
            async event => {

                event.preventDefault();

                clearMessage();


                const email =
                    emailInput.value.trim();


                const password =
                    passwordInput.value;


                if (!email) {

                    showMessage(
                        "Please enter your email address."
                    );

                    emailInput.focus();

                    return;

                }


                if (!password) {

                    showMessage(
                        "Please enter your password."
                    );

                    passwordInput.focus();

                    return;

                }


                setLoading(true);


                try {

                    await signInWithEmailAndPassword(
                        auth,
                        email,
                        password
                    );


                    showMessage(
                        "Login successful. Opening dashboard...",
                        "success"
                    );


                    /*
                     * Give Firebase a moment to update
                     * the authentication state.
                     */

                    setTimeout(
                        () => {

                            window.location.href =
                                "dashboard-premium.html";

                        },
                        700
                    );


                } catch (error) {

                    console.error(
                        "Login error:",
                        error
                    );


                    let message =
                        "Unable to sign in. Please check your details.";


                    switch (
                        error.code
                    ) {

                        case "auth/invalid-credential":

                            message =
                                "Incorrect email or password.";

                            break;


                        case "auth/user-not-found":

                            message =
                                "No account found with this email.";

                            break;


                        case "auth/wrong-password":

                            message =
                                "Incorrect password.";

                            break;


                        case "auth/invalid-email":

                            message =
                                "Please enter a valid email address.";

                            break;


                        case "auth/user-disabled":

                            message =
                                "This account has been disabled.";

                            break;


                        case "auth/too-many-requests":

                            message =
                                "Too many attempts. Please try again later.";

                            break;


                        case "auth/network-request-failed":

                            message =
                                "Network error. Check your internet connection.";

                            break;

                    }


                    showMessage(message);

                    setLoading(false);

                }

            }
        );

    }


    /* =====================================================
       FORGOT PASSWORD
    ===================================================== */

    if (forgotPassword) {

        forgotPassword.addEventListener(
            "click",
            async event => {

                event.preventDefault();

                clearMessage();


                const email =
                    emailInput.value.trim();


                if (!email) {

                    showMessage(
                        "Enter your email first to reset your password."
                    );

                    emailInput.focus();

                    return;

                }


                try {

                    await sendPasswordResetEmail(
                        auth,
                        email
                    );


                    showMessage(
                        "Password reset email sent. Check your inbox.",
                        "success"
                    );


                } catch (error) {

                    console.error(
                        "Password reset error:",
                        error
                    );


                    if (
                        error.code ===
                        "auth/invalid-email"
                    ) {

                        showMessage(
                            "Please enter a valid email address."
                        );

                    } else {

                        showMessage(
                            "Unable to send reset email. Please try again."
                        );

                    }

                }

            }
        );

    }


    /* =====================================================
       AUTH STATE
    ===================================================== */

    onAuthStateChanged(
        auth,
        user => {

            /*
             * If already logged in, don't show login page.
             */

            if (user) {

                console.log(
                    "User already authenticated:",
                    user.email
                );

            }

        }
    );


    /* =====================================================
       ENTER KEY
    ===================================================== */

    [emailInput, passwordInput]
        .forEach(input => {

            if (!input) return;

            input.addEventListener(
                "input",
                () => {

                    if (
                        messageBox.classList.contains(
                            "show"
                        )
                    ) {

                        clearMessage();

                    }

                }
            );

        });


    console.log(
        "MAIP Firebase Login Ready"
    );

});