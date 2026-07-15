const API_URL = "http://127.0.0.1:8000/api";

// GET
// GET    /api/products

// POST
// POST   /api/products

// PUT
// PUT    /api/products/:id

let products = [
	{
		_id: 1,
		sku: "SKU-1001",
		name: "Steel Bolt",
		category: "Hardware",
		unitOfMeasure: "each",
		cost: 12.5,
		status: "active",
		locationAssigned: true,
		createdAt: "2026-07-15",
	},
	{
		_id: 2,
		sku: "SKU-1002",
		name: "PVC Pipe",
		category: "Construction",
		unitOfMeasure: "case",
		cost: 240,
		status: "pending",
		locationAssigned: false,
		createdAt: "2026-07-14",
	},
];
