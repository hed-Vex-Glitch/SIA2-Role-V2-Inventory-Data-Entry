// ============================================
// Inventory Product API
// ============================================

// Base URL
const API_URL = "http://127.0.0.1:8000/api";

// Endpoints
const ENDPOINTS = {
    PRODUCTS: `${API_URL}/products`,
};

// ============================================
// Future API Functions
// ============================================

// GET /api/products
async function getProducts() {
    console.log("GET", ENDPOINTS.PRODUCTS);

    // Future implementation:
    // return await fetch(ENDPOINTS.PRODUCTS);
}

// POST /api/products
async function createProduct(product) {
    console.log("POST", product);
}

// PUT /api/products/:id
async function updateProduct(id, product) {
    console.log("PUT", id, product);
}
