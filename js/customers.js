document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIP Customers Loaded");


    /* ================= ELEMENTS ================= */

    const table =
        document.getElementById("customerTable");

    const emptyState =
        document.getElementById("emptyState");

    const searchInput =
        document.getElementById("searchInput");

    const statusFilter =
        document.getElementById("statusFilter");

    const clearFilters =
        document.getElementById("clearFilters");

    const resultCount =
        document.getElementById("resultCount");

    const totalCustomers =
        document.getElementById("totalCustomers");

    const activeCustomers =
        document.getElementById("activeCustomers");

    const totalLRs =
        document.getElementById("totalLRs");

    const totalBusiness =
        document.getElementById("totalBusiness");

    const addCustomerBtn =
        document.getElementById("addCustomerBtn");

    const emptyAddBtn =
        document.getElementById("emptyAddBtn");

    const mobileMenu =
        document.getElementById("mobileMenu");

    const sidebar =
        document.getElementById("sidebar");

    const themeBtn =
        document.getElementById("themeBtn");


    /* ================= MODAL ================= */

    const modal =
        document.getElementById("customerModal");

    const closeModal =
        document.getElementById("closeModal");

    const cancelBtn =
        document.getElementById("cancelBtn");

    const form =
        document.getElementById("customerForm");

    const modalTitle =
        document.getElementById("modalTitle");


    /* ================= FORM ================= */

    const nameInput =
        document.getElementById("customerName");

    const companyInput =
        document.getElementById("companyName");

    const phoneInput =
        document.getElementById("phone");

    const emailInput =
        document.getElementById("email");

    const cityInput =
        document.getElementById("city");

    const statusInput =
        document.getElementById("customerStatus");

    const addressInput =
        document.getElementById("address");


    /* ================= DATA ================= */

    function loadCustomers() {

        try {

            return JSON.parse(
                localStorage.getItem("customers")
            ) || [];

        } catch {

            return [];

        }

    }


    let customers =
        loadCustomers();

    let editingId = null;


    /* ================= HELPERS ================= */

    function money(value) {

        return (
            "₹" +
            (Number(value) || 0)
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


    function customerName(customer) {

        return (
            customer.name ||
            customer.customerName ||
            "Unknown Customer"
        );

    }


    function customerPhone(customer) {

        return (
            customer.phone ||
            customer.mobile ||
            "-"
        );

    }


    function customerEmail(customer) {

        return (
            customer.email ||
            "-"
        );

    }


    function customerCompany(customer) {

        return (
            customer.company ||
            customer.companyName ||
            "-"
        );

    }


    function customerCity(customer) {

        return (
            customer.city ||
            customer.location ||
            "-"
        );

    }


    function customerStatus(customer) {

        return (
            customer.status ||
            "Active"
        );

    }


    function customerLRCount(customer) {

        if (
            Array.isArray(customer.lrIds)
        ) {

            return customer.lrIds.length;

        }

        return Number(
            customer.totalLR ||
            customer.lrCount ||
            0
        );

    }


    function customerBusiness(customer) {

        return Number(
            customer.totalBusiness ||
            customer.business ||
            customer.revenue ||
            0
        );

    }


    function getInitial(name) {

        return (
            String(name || "C")
                .charAt(0)
                .toUpperCase()
        );

    }


    /* ================= STATS ================= */

    function updateStats() {

        const total =
            customers.length;


        const active =
            customers.filter(
                customer =>
                    customerStatus(customer)
                        .toLowerCase() ===
                    "active"
            ).length;


        const lrs =
            customers.reduce(
                (sum, customer) =>
                    sum +
                    customerLRCount(customer),
                0
            );


        const business =
            customers.reduce(
                (sum, customer) =>
                    sum +
                    customerBusiness(customer),
                0
            );


        totalCustomers.textContent =
            total;

        activeCustomers.textContent =
            active;

        totalLRs.textContent =
            lrs;

        totalBusiness.textContent =
            money(business);

    }


    /* ================= RENDER ================= */

    function render(data) {

        table.innerHTML = "";


        resultCount.textContent =
            `${data.length} Customer${data.length !== 1 ? "s" : ""}`;


        updateStats();


        if (data.length === 0) {

            emptyState.classList.add(
                "show"
            );

            return;

        }


        emptyState.classList.remove(
            "show"
        );


        data.forEach(customer => {

            const name =
                customerName(customer);

            const status =
                customerStatus(customer);


            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>

                    <div class="customer-cell">

                        <div class="customer-avatar">
                            ${getInitial(name)}
                        </div>

                        <div>

                            <strong>
                                ${escapeHTML(name)}
                            </strong>

                            <small>
                                Customer ID:
                                ${escapeHTML(
                                    customer.id ||
                                    "-"
                                )}
                            </small>

                        </div>

                    </div>

                </td>


                <td>

                    <div class="contact">

                        <strong>
                            ${escapeHTML(
                                customerPhone(customer)
                            )}
                        </strong>

                        <small>
                            ${escapeHTML(
                                customerEmail(customer)
                            )}
                        </small>

                    </div>

                </td>


                <td>

                    ${escapeHTML(
                        customerCompany(customer)
                    )}

                </td>


                <td>

                    ${escapeHTML(
                        customerCity(customer)
                    )}

                </td>


                <td>

                    <strong>
                        ${customerLRCount(customer)}
                    </strong>

                </td>


                <td>

                    <span class="business">
                        ${money(
                            customerBusiness(customer)
                        )}
                    </span>

                </td>


                <td>

                    <span
                        class="status ${
                            status.toLowerCase() ===
                            "active"
                                ? "active"
                                : "inactive"
                        }">

                        ${escapeHTML(status)}

                    </span>

                </td>


                <td>

                    <div class="action-buttons">

                        <button
                            class="action-btn"
                            title="Edit"
                            data-edit="${customer.id}">

                            <i class="fa-solid fa-pen"></i>

                        </button>


                        <button
                            class="action-btn delete"
                            title="Delete"
                            data-delete="${customer.id}">

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </td>

            `;


            table.appendChild(row);

        });

    }


    /* ================= FILTER ================= */

    function applyFilters() {

        const search =
            searchInput.value
                .toLowerCase()
                .trim();


        const selectedStatus =
            statusFilter.value;


        const filtered =
            customers.filter(customer => {

                const text = [

                    customerName(customer),

                    customerPhone(customer),

                    customerEmail(customer),

                    customerCompany(customer),

                    customerCity(customer)

                ]
                    .join(" ")
                    .toLowerCase();


                const matchesSearch =
                    !search ||
                    text.includes(search);


                const matchesStatus =
                    !selectedStatus ||
                    customerStatus(customer) ===
                    selectedStatus;


                return (
                    matchesSearch &&
                    matchesStatus
                );

            });


        render(filtered);

    }


    searchInput.addEventListener(
        "input",
        applyFilters
    );


    statusFilter.addEventListener(
        "change",
        applyFilters
    );


    clearFilters.addEventListener(
        "click",
        () => {

            searchInput.value =
                "";

            statusFilter.value =
                "";

            render(customers);

        }
    );


    /* ================= OPEN MODAL ================= */

    function openModal(customer = null) {

        form.reset();


        if (customer) {

            editingId =
                customer.id;

            modalTitle.textContent =
                "Edit Customer";


            nameInput.value =
                customer.name ||
                customer.customerName ||
                "";

            companyInput.value =
                customer.company ||
                customer.companyName ||
                "";

            phoneInput.value =
                customer.phone ||
                customer.mobile ||
                "";

            emailInput.value =
                customer.email ||
                "";

            cityInput.value =
                customer.city ||
                customer.location ||
                "";

            statusInput.value =
                customer.status ||
                "Active";

            addressInput.value =
                customer.address ||
                "";

        }

        else {

            editingId = null;

            modalTitle.textContent =
                "Add Customer";

            statusInput.value =
                "Active";

        }


        modal.classList.add(
            "show"
        );


        nameInput.focus();

    }


    function closeCustomerModal() {

        modal.classList.remove(
            "show"
        );

        editingId = null;

    }


    addCustomerBtn.addEventListener(
        "click",
        () => openModal()
    );


    emptyAddBtn.addEventListener(
        "click",
        () => openModal()
    );


    closeModal.addEventListener(
        "click",
        closeCustomerModal
    );


    cancelBtn.addEventListener(
        "click",
        closeCustomerModal
    );


    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                closeCustomerModal();

            }

        }
    );


    /* ================= SAVE ================= */

    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                nameInput.value.trim();

            const phone =
                phoneInput.value.trim();


            if (!name || !phone) {

                alert(
                    "Customer name and phone are required."
                );

                return;

            }


            if (editingId) {

                const index =
                    customers.findIndex(
                        customer =>
                            String(customer.id) ===
                            String(editingId)
                    );


                if (index !== -1) {

                    customers[index] = {

                        ...customers[index],

                        name,

                        company:
                            companyInput.value.trim(),

                        phone,

                        email:
                            emailInput.value.trim(),

                        city:
                            cityInput.value.trim(),

                        status:
                            statusInput.value,

                        address:
                            addressInput.value.trim()

                    };

                }

            }

            else {

                const customer = {

                    id:
                        "CUS-" +
                        Date.now(),

                    name,

                    company:
                        companyInput.value.trim(),

                    phone,

                    email:
                        emailInput.value.trim(),

                    city:
                        cityInput.value.trim(),

                    status:
                        statusInput.value,

                    address:
                        addressInput.value.trim(),

                    totalLR: 0,

                    totalBusiness: 0,

                    createdAt:
                        new Date().toISOString()

                };


                customers.push(
                    customer
                );

            }


            localStorage.setItem(
                "customers",
                JSON.stringify(customers)
            );


            closeCustomerModal();

            render(customers);

            alert(
                editingId
                    ? "Customer updated successfully."
                    : "Customer added successfully."
            );

        }
    );


    /* ================= ACTIONS ================= */

    table.addEventListener(
        "click",
        event => {

            const editBtn =
                event.target.closest(
                    "[data-edit]"
                );


            const deleteBtn =
                event.target.closest(
                    "[data-delete]"
                );


            if (editBtn) {

                const customer =
                    customers.find(
                        item =>
                            String(item.id) ===
                            String(
                                editBtn.dataset.edit
                            )
                    );


                if (customer) {

                    openModal(
                        customer
                    );

                }

            }


            if (deleteBtn) {

                const id =
                    deleteBtn.dataset.delete;


                const customer =
                    customers.find(
                        item =>
                            String(item.id) ===
                            String(id)
                    );


                if (!customer) {

                    return;

                }


                const confirmed =
                    confirm(
                        `Delete ${customerName(customer)}?`
                    );


                if (!confirmed) {

                    return;

                }


                customers =
                    customers.filter(
                        item =>
                            String(item.id) !==
                            String(id)
                    );


                localStorage.setItem(
                    "customers",
                    JSON.stringify(customers)
                );


                applyFilters();

                alert(
                    "Customer deleted successfully."
                );

            }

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


    /* ================= INITIAL ================= */

    render(customers);

});