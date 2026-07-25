const customerForm = document.getElementById("customerForm");
const customerTable = document.getElementById("customerTable");

let customers = JSON.parse(localStorage.getItem("customers")) || [];

renderCustomers();

customerForm.addEventListener("submit", function(e){

    e.preventDefault();

    const customer = {

        name: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        city: document.getElementById("customerCity").value

    };

    customers.push(customer);

    localStorage.setItem("customers", JSON.stringify(customers));

    customerForm.reset();

    renderCustomers();

});

function renderCustomers(){

    customerTable.innerHTML="";

    customers.forEach((customer,index)=>{

        customerTable.innerHTML += `
        <tr>

            <td>${customer.name}</td>

            <td>${customer.phone}</td>

            <td>${customer.city}</td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editCustomer(${index})">
                    Edit
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteCustomer(${index})">
                    Delete
                </button>

            </td>

        </tr>
        `;

    });

}

function deleteCustomer(index){

    if(confirm("Delete this customer?")){

        customers.splice(index,1);

        localStorage.setItem("customers",JSON.stringify(customers));

        renderCustomers();

    }

}

function editCustomer(index){

    const customer = customers[index];

    document.getElementById("customerName").value = customer.name;
    document.getElementById("customerPhone").value = customer.phone;
    document.getElementById("customerCity").value = customer.city;

    customers.splice(index,1);

    localStorage.setItem("customers",JSON.stringify(customers));

    renderCustomers();

}