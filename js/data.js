export function getLRData() {

    return JSON.parse(
        localStorage.getItem("lrData")
    ) || [];

}

export function getCustomers() {

    return JSON.parse(
        localStorage.getItem("customers")
    ) || [];

}

export function getVehicles() {

    return JSON.parse(
        localStorage.getItem("vehicles")
    ) || [];

}