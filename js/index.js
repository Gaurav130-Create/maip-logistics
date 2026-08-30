document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Logistics Landing Page Loaded");


    /* =====================================================
       HEADER SCROLL
    ===================================================== */

    const header =
        document.getElementById("header");

    function handleHeader() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        handleHeader
    );

    handleHeader();


    /* =====================================================
       MOBILE MENU
    ===================================================== */

    const mobileMenu =
        document.getElementById("mobileMenu");

    const navbar =
        document.getElementById("navbar");


    if (mobileMenu && navbar) {

        mobileMenu.addEventListener(
            "click",
            () => {

                navbar.classList.toggle(
                    "mobile-open"
                );


                const icon =
                    mobileMenu.querySelector("i");


                if (
                    navbar.classList.contains(
                        "mobile-open"
                    )
                ) {

                    icon.className =
                        "fa-solid fa-xmark";

                } else {

                    icon.className =
                        "fa-solid fa-bars";

                }

            }
        );


        navbar
            .querySelectorAll(".nav-link")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        navbar.classList.remove(
                            "mobile-open"
                        );

                        const icon =
                            mobileMenu.querySelector(
                                "i"
                            );

                        icon.className =
                            "fa-solid fa-bars";

                    }
                );

            });

    }


    /* =====================================================
       ACTIVE NAVIGATION
    ===================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const navLinks =
        document.querySelectorAll(
            ".nav-link"
        );


    function updateActiveNav() {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;


            if (
                window.scrollY >=
                sectionTop
            ) {

                current =
                    section.getAttribute(
                        "id"
                    );

            }

        });


        navLinks.forEach(link => {

            link.classList.remove(
                "active"
            );


            const href =
                link.getAttribute("href");


            if (
                href ===
                "#" + current
            ) {

                link.classList.add(
                    "active"
                );

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNav
    );


    /* =====================================================
       SMOOTH INTERNAL LINKS
    ===================================================== */

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        targetId === "#"
                    ) {

                        event.preventDefault();

                        return;

                    }


                    const target =
                        document.querySelector(
                            targetId
                        );


                    if (!target) return;


                    event.preventDefault();


                    const headerHeight =
                        header
                            ? header.offsetHeight
                            : 0;


                    const position =
                        target.offsetTop -
                        headerHeight;


                    window.scrollTo({

                        top: position,

                        behavior: "smooth"

                    });

                }
            );

        });


    /* =====================================================
       COUNTER ANIMATION
    ===================================================== */

    const counters =
        document.querySelectorAll(
            "[data-target]"
        );


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        !entry.isIntersecting
                    ) {

                        return;

                    }


                    const counter =
                        entry.target;


                    const target =
                        Number(
                            counter.dataset.target
                        );


                    let current = 0;

                    const duration = 1300;

                    const increment =
                        target / 70;


                    function updateCounter() {

                        current += increment;


                        if (
                            current >= target
                        ) {

                            counter.textContent =
                                target.toLocaleString(
                                    "en-IN"
                                );

                            return;

                        }


                        counter.textContent =
                            Math.floor(
                                current
                            ).toLocaleString(
                                "en-IN"
                            );


                        requestAnimationFrame(
                            updateCounter
                        );

                    }


                    updateCounter();


                    observer.unobserve(
                        counter
                    );

                });

            },
            {
                threshold: .5
            }
        );


    counters.forEach(
        counter =>
            observer.observe(counter)
    );


    /* =====================================================
       DASHBOARD CARD HOVER
    ===================================================== */

    const dashboard =
        document.querySelector(
            ".dashboard-card"
        );


    if (dashboard) {

        dashboard.addEventListener(
            "mousemove",
            event => {

                if (
                    window.innerWidth < 900
                ) return;


                const rect =
                    dashboard.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    ((x / rect.width) - .5) *
                    4;


                const rotateX =
                    ((y / rect.height) - .5) *
                    -3;


                dashboard.style.transform =
                    `perspective(1200px)
                     rotateY(${rotateY - 2}deg)
                     rotateX(${rotateX}deg)`;

            }
        );


        dashboard.addEventListener(
            "mouseleave",
            () => {

                dashboard.style.transform =
                    "perspective(1200px) rotateY(-4deg) rotateX(2deg)";

            }
        );

    }


    /* =====================================================
       BUTTON RIPPLE
    ===================================================== */

    document
        .querySelectorAll(
            ".primary-btn, .secondary-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    button.classList.add(
                        "clicked"
                    );


                    setTimeout(
                        () => {

                            button.classList.remove(
                                "clicked"
                            );

                        },
                        300
                    );

                }
            );

        });


    console.log(
        "MAIP landing page initialized successfully."
    );

});