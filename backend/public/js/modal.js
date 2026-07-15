// ------------------------------------
// Modal State
// ------------------------------------

let editingId = null;

// ------------------------------------
// Save Button
// ------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("saveProduct")
        .addEventListener("click", saveProduct);
});

// ------------------------------------
// Save Product
// ------------------------------------

function saveProduct() {
    const product = {
        sku: document.getElementById("sku").value.trim(),

        name: document.getElementById("name").value.trim(),

        description: document.getElementById("description").value.trim(),

        unitOfMeasure: document.getElementById("unitOfMeasure").value,

        category: document.getElementById("category").value.trim(),

        cost: Number(document.getElementById("cost").value) || 0,

        reorderPoint:
            Number(document.getElementById("reorderPoint").value) || 0,
    };

    // Validation

    if (
        product.sku === "" ||
        product.name === "" ||
        product.unitOfMeasure === ""
    ) {
        alert("Please complete all required fields.");

        return;
    }

    //-----------------------------------
    // ADD
    //-----------------------------------

    if (editingId === null) {
        product._id = Date.now();

        product.status = "active";

        product.locationAssigned = false;

        product.createdAt = new Date().toISOString().split("T")[0];

        products.push(product);
    }

    //-----------------------------------
    // UPDATE
    //-----------------------------------
    else {
        const index = products.findIndex((p) => p._id === editingId);

        products[index] = {
            ...products[index],

            ...product,
        };
    }

    loadDashboard(products);

    clearForm();

    editingId = null;

    bootstrap.Modal.getInstance(document.getElementById("productModal")).hide();
}

// ------------------------------------
// Edit Product
// ------------------------------------

function editProduct(id) {
    const product = products.find((p) => p._id === id);

    editingId = id;

    document.getElementById("sku").value = product.sku;

    document.getElementById("name").value = product.name;

    document.getElementById("description").value = product.description || "";

    document.getElementById("unitOfMeasure").value = product.unitOfMeasure;

    document.getElementById("category").value = product.category;

    document.getElementById("cost").value = product.cost;

    document.getElementById("reorderPoint").value = product.reorderPoint || "";

    document.querySelector(".modal-title").textContent = "Edit Product";

    const modal = new bootstrap.Modal(document.getElementById("productModal"));

    modal.show();
}

// ------------------------------------
// Clear Form
// ------------------------------------

function clearForm() {
    document.getElementById("sku").value = "";

    document.getElementById("name").value = "";

    document.getElementById("description").value = "";

    document.getElementById("unitOfMeasure").value = "";

    document.getElementById("category").value = "";

    document.getElementById("cost").value = "";

    document.getElementById("reorderPoint").value = "";

    document.querySelector(".modal-title").textContent = "Add Product";
}

// ------------------------------------
// Reset Modal Every Time It Closes
// ------------------------------------

document
    .getElementById("productModal")
    .addEventListener("hidden.bs.modal", () => {
        clearForm();

        editingId = null;
    });
