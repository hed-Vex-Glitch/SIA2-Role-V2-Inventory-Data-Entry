// =====================================
// Mock Product Data
// =====================================

let products = [
    {
        _id: 1,
        sku: "SKU-1001",
        name: "Steel Hex Bolt 10mm",
        description: "Steel hex bolt",
        category: "Hardware",
        unitOfMeasure: "each",
        cost: 12.5,
        reorderPoint: 50,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-07-01",
    },
    {
        _id: 2,
        sku: "SKU-1002",
        name: "PVC Pipe",
        description: "PVC pipe 2 inches",
        category: "Construction",
        unitOfMeasure: "case",
        cost: 350,
        reorderPoint: 20,
        status: "pending",
        locationAssigned: false,
        createdAt: "2026-07-08",
    },
    {
        _id: 3,
        sku: "SKU-1003",
        name: "Electrical Tape",
        description: "Black electrical tape",
        category: "Electrical",
        unitOfMeasure: "box",
        cost: 80,
        reorderPoint: 30,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-06-20",
    },
    {
        _id: 4,
        sku: "SKU-1004",
        name: "Hammer",
        description: "16oz claw hammer",
        category: "Tools",
        unitOfMeasure: "each",
        cost: 250,
        reorderPoint: 15,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-07-12",
    },
    {
        _id: 5,
        sku: "SKU-1005",
        name: "Cement Bag",
        description: "Portland cement",
        category: "Construction",
        unitOfMeasure: "case",
        cost: 310,
        reorderPoint: 40,
        status: "pending",
        locationAssigned: false,
        createdAt: "2026-07-10",
    },
    {
        _id: 6,
        sku: "SKU-1006",
        name: "Copper Wire",
        description: "Copper wire roll",
        category: "Electrical",
        unitOfMeasure: "box",
        cost: 890,
        reorderPoint: 10,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-07-05",
    },
    {
        _id: 7,
        sku: "SKU-1007",
        name: "Paint Brush",
        description: "2-inch paint brush",
        category: "Painting",
        unitOfMeasure: "each",
        cost: 120,
        reorderPoint: 25,
        status: "active",
        locationAssigned: false,
        createdAt: "2026-07-14",
    },
    {
        _id: 8,
        sku: "SKU-1008",
        name: "Safety Gloves",
        description: "Industrial gloves",
        category: "Safety",
        unitOfMeasure: "box",
        cost: 450,
        reorderPoint: 35,
        status: "active",
        locationAssigned: true,
        createdAt: "2026-07-15",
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

                    <div class="btn-group">

                        <button
                            class="btn btn-sm btn-outline-primary"
                            onclick="editProduct(${product._id})"
                            title="Edit">

                            <i class="bi bi-pencil-square"></i>

                        </button>

                        <button
                            class="btn btn-sm btn-outline-danger"
                            onclick="deleteProduct(${product._id})"
                            title="Delete">

                            <i class="bi bi-trash"></i>

                        </button>

                    </div>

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
// Delete
// =====================================

function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;

    products = products.filter((product) => product._id !== id);

    loadDashboard(products);
}

// =====================================
// Helper Functions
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
