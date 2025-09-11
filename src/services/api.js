// src/services/api.js
// Mocked API: stores everything in localStorage under 'tims_state'.
// Provides minimal CRUD for users/products/stock/transactions.

const STATE_KEY = "tims_state_v1";

const defaultState = {
  users: [
    { id: "U1", username: "Alice Admin", email: "alice@company.com", password: "admin", role: "admin" },
    { id: "U2", username: "Mohan Manager", email: "mohan@company.com", password: "manager", role: "staff" },
    { id: "U3", username: "Sam Staff", email: "sam@company.com", password: "staff", role: "staff" },
    { id: "U4", username: "User One", email: "user@customer.com", password: "user", role: "user" }
  ],
  products: [
    { id: "P001", name: "Cisco ISR 1100 Router", category: "Network Equipment", stock: 12, reorderPoint: 5, supplier: "Cisco Systems Inc." },
    { id: "P002", name: "Corning SMF-28 Fiber Cable", category: "Transmission Equipment", stock: 50, reorderPoint: 20, supplier: "Corning" },
    { id: "P003", name: "TP-Link Archer AX6000", category: "CPE", stock: 30, reorderPoint: 10, supplier: "TP-Link" },
    { id: "P004", name: "APC Smart-UPS 1500VA", category: "Power Equipment", stock: 8, reorderPoint: 3, supplier: "Schneider Electric" },
    { id: "P005", name: "4G Prepaid SIM - 1GB/day", category: "SIM & Service", stock: 2000, reorderPoint: 500, supplier: "Airtel" }
  ],
  transactions: [],
  suppliers: [
    { id: "S001", name: "Cisco Systems Inc.", contact: "support@cisco.com", phone: "+1-800-111-2222", orders: [] },
    { id: "S002", name: "Corning", contact: "sales@corning.com", phone: "+1-800-222-3333", orders: [] }
  ]
};

function load() {
  const raw = localStorage.getItem(STATE_KEY);
  if (!raw) {
    localStorage.setItem(STATE_KEY, JSON.stringify(defaultState));
    return JSON.parse(JSON.stringify(defaultState));
  }
  return JSON.parse(raw);
}

function save(state) {
  localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

/* small helpers */
function genId(prefix = "X") {
  return prefix + Math.random().toString(36).substr(2, 6).toUpperCase();
}

const api = {
  // Users
  async createUser({ username, email, password, role }) {
    const state = load();
    const existing = state.users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return { success: false, message: "Email already registered" };
    const user = { id: genId("U"), username, email, password, role };
    state.users.push(user);
    save(state);
    // don't return password
    const safe = { ...user }; delete safe.password;
    return { success: true, user: safe };
  },

  async login({ email, password }) {
    const state = load();
    const found = state.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { success: false, message: "Invalid credentials" };
    const safe = { id: found.id, username: found.username, email: found.email, role: found.role };
    return { success: true, user: safe };
  },

  async listUsers() {
    const state = load();
    return state.users.map(u => ({ id: u.id, username: u.username, email: u.email, role: u.role }));
  },

  async deleteUser(userId) {
    const state = load();
    state.users = state.users.filter(u => u.id !== userId);
    save(state);
    return { success: true };
  },

  // Products
  async listProducts() {
    const state = load();
    return JSON.parse(JSON.stringify(state.products)); // deep copy
  },

  async getProduct(productId) {
    const state = load();
    return state.products.find(p => p.id === productId);
  },

  async createProduct({ name, category, stock = 0, reorderPoint = 0, supplier = "" }) {
    const state = load();
    const id = genId("P");
    const p = { id, name, category, stock: Number(stock), reorderPoint: Number(reorderPoint), supplier };
    state.products.push(p);
    save(state);
    return { success: true, product: p };
  },

  async updateProduct(productId, patch) {
    const state = load();
    const idx = state.products.findIndex(p => p.id === productId);
    if (idx === -1) return { success: false, message: "Not found" };
    state.products[idx] = { ...state.products[idx], ...patch };
    save(state);
    return { success: true, product: state.products[idx] };
  },

  async deleteProduct(productId) {
    const state = load();
    state.products = state.products.filter(p => p.id !== productId);
    save(state);
    return { success: true };
  },

  // Stock transactions: add/remove stock
  async addStock({ productId, qty, byUser }) {
    const state = load();
    const p = state.products.find(x => x.id === productId);
    if (!p) return { success: false, message: "Product not found" };
    p.stock = Number(p.stock) + Number(qty);
    const tx = { id: genId("T"), productId, qty: Number(qty), type: "IN", byUser, date: new Date().toISOString() };
    state.transactions.push(tx);
    save(state);
    return { success: true, product: p, tx };
  },

  async removeStock({ productId, qty, byUser }) {
    const state = load();
    const p = state.products.find(x => x.id === productId);
    if (!p) return { success: false, message: "Product not found" };
    if (p.stock < qty) return { success: false, message: "Insufficient stock" };
    p.stock = Number(p.stock) - Number(qty);
    const tx = { id: genId("T"), productId, qty: Number(qty), type: "OUT", byUser, date: new Date().toISOString() };
    state.transactions.push(tx);
    save(state);
    return { success: true, product: p, tx };
  },

  async listTransactions() {
    const state = load();
    return state.transactions.slice().reverse();
  },

  // Suppliers (minimal)
  async listSuppliers() {
    const state = load();
    return JSON.parse(JSON.stringify(state.suppliers));
  },

  // Admin helpers
  async resetState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(defaultState));
    return { success: true };
  }
};

export default api;
