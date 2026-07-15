// =====================================
// Mock Product Data
// =====================================

let products = [
    {
        _id: 1,
        sku: "SKU-1001",
        name: "Steel Hex Bolt 10mm",
        category: "Hardware",
        unitOfMeasure: "each",
        cost: 12.5,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-07-01",
    },
    {
        _id: 2,
        sku: "SKU-1002",
        name: "PVC Pipe",
        category: "Construction",
        unitOfMeasure: "case",
        cost: 350,
        status: "pending",
        locationAssigned: false,
        createdAt: "2026-07-08",
    },
    {
        _id: 3,
        sku: "SKU-1003",
        name: "Electrical Tape",
        category: "Electrical",
        unitOfMeasure: "box",
        cost: 80,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-06-20",
    },
];

// =====================================
// Initialize
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    loadDashboard(products);

    document
        .getElementById("searchInput")
        .addEventListener("input", searchProducts);

    document
        .getElementById("reloadBtn")
        .addEventListener("click", reloadProducts);
});

// =====================================
// Dashboard
// =====================================

function loadDashboard(data) {
    updateCards(data);
    displayProducts(data);
}

// =====================================
// Dashboard Cards
// =====================================

function updateCards(data) {
    document.getElementById("totalProducts").textContent = data.length;

    document.getElementById("pendingLocation").textContent = data.filter(
        (product) => !product.locationAssigned,
    ).length;

    const currentDate = new Date();

    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();

    const newProducts = data.filter((product) => {
        const created = new Date(product.createdAt);

        return (
            created.getMonth() === currentMonth &&
            created.getFullYear() === currentYear
        );
    });

    document.getElementById("newProducts").textContent = newProducts.length;
}

// =====================================
// Product Table
// =====================================

function displayProducts(data) {
    const tbody = document.getElementById("productTableBody");

    tbody.innerHTML = "";

    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" class="text-center py-5 text-muted">
                    <i class="bi bi-inbox fs-1 d-block mb-2"></i>
                    No products found.
                </td>
            </tr>
        `;

        return;
    }
    // TEST
    data.forEach((product) => {
        tbody.innerHTML += `

            <tr>

                <td>${product.sku}</td>

                <td>${product.name}</td>

                <td>${product.category || "-"}</td>

                <td>${product.unitOfMeasure}</td>

                <td>${formatCurrency(product.cost)}</td>

                <td>

                    <span class="badge ${getStatusBadge(product.status)}">

                        ${capitalize(product.status)}

                    </span>

                </td>

                <td>

                    <span class="badge ${
                        product.locationAssigned ? "bg-success" : "bg-secondary"
                    }">

                        ${product.locationAssigned ? "Yes" : "No"}

                    </span>

                </td>

                <td>${formatDate(product.createdAt)}</td>

                <td>

                    <button
                        class="btn btn-sm btn-outline-primary"
                        onclick="editProduct(${product._id})">

                        <i class="bi bi-pencil-square"></i>

                    </button>

                </td>

            </tr>

        `;
    });
}

// =====================================
// Search
// =====================================

function searchProducts() {
    const keyword = document
        .getElementById("searchInput")
        .value.trim()
        .toLowerCase();

    const filtered = products.filter(
        (product) =>
            product.sku.toLowerCase().includes(keyword) ||
            product.name.toLowerCase().includes(keyword) ||
            (product.category || "").toLowerCase().includes(keyword),
    );

    loadDashboard(filtered);
}

// =====================================
// Reload
// =====================================

function reloadProducts() {
    document.getElementById("searchInput").value = "";

    loadDashboard(products);
}

// =====================================
// Helpers
// =====================================

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-PH", {
        style: "currency",

        currency: "PHP",
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString("en-PH", {
        year: "numeric",

        month: "short",

        day: "numeric",
    });
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

function getStatusBadge(status) {
    switch (status) {
        case "active":
            return "bg-success";

        case "pending":
            return "bg-warning text-dark";

        case "discontinued":
            return "bg-danger";

        default:
            return "bg-secondary";
    }
}
