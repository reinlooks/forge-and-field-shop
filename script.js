const products = [
  { id: "p1", name: "Torque Wrench — 1/2 Drive", image: "images/torque wrench -1 2 drive.jpg", category: "Tools", price: 89, stock: 18, badge: "BESTSELLER", description: "Precision click torque wrench, 20–200 Nm.", icon: "🔧" },
  { id: "p2", name: "Workshop Socket Set", image: "images/workshop socket set.jpg", category: "Tools", price: 124, stock: 9, badge: "FIELD TESTED", description: "Chrome vanadium, 42-piece metric set.", icon: "⚙️" },
  { id: "p3", name: "Mechanical Gloves", image: "images/mechanical gloves.jpg", category: "Workshop", price: 28, stock: 24, badge: "", description: "Reinforced palm. Comfortable all-day fit.", icon: "🧤" },
  { id: "p4", name: "Magnetic Parts Tray", image: "images/magnetic parts tray.jpg", category: "Workshop", price: 16, stock: 32, badge: "SHOP FAVOURITE", description: "Stainless steel tray with a rubber base.", icon: "◉" },
  { id: "p5", name: "Oil Filter Wrench", image: "images/oil filter wrench.jpg", category: "Tools", price: 22, stock: 14, badge: "", description: "Adjustable band wrench for a firm grip.", icon: "⟲" },
  { id: "p6", name: "Metric Bolt Assortment", image: "images/metric bolt assortment.jpg", category: "Parts", price: 34, stock: 7, badge: "LOW STOCK", description: "Zinc-plated, mixed M6–M12 fasteners.", icon: "🔩" },
  { id: "p7", name: "Heavy-Duty Bench Vise", image: "images/heavy duty bench vise.jpg", category: "Workshop", price: 149, stock: 5, badge: "WORKSHOP PICK", description: "Forged steel body, 4-inch jaw opening.", icon: "🗜️" },
  { id: "p8", name: "Adjustable spanner", image: "images/adjustable spanner.jpg", category: "Tools", price: 18, stock: 20, badge: "NEW", description: "Adjustable spanner for a firm grip.", icon: "⚙️" },
  { id: "p9", name: "Universal Bearing Kit", image: "images/universal bearing kit.jpg", category: "Parts", price: 56, stock: 11, badge: "", description: "Sealed bearing set for common repairs.", icon: "◎" },
  { id: "p10", name: "Brake Caliper Tool", image: "images/brake caliper tool.jpg", category: "Tools", price: 185, stock: 12, badge: "NEW", description: "Heavy-duty tool for safe brake caliper compression.", icon: "🔧" },
  { id: "p11", name: "Brake Pads", image: "images/brake pads.jpg", category: "Parts", price: 320, stock: 16, badge: "SHOP PICK", description: "Durable replacement pads for reliable stopping power.", icon: "◉" },
  { id: "p12", name: "Engine Belts", image: "images/engine belts.jpg", category: "Parts", price: 95, stock: 22, badge: "", description: "Heat-resistant drive belts for dependable engine operation.", icon: "◎" },
  { id: "p13", name: "Engine Oil", image: "images/engine oil.jpg", category: "Parts", price: 145, stock: 30, badge: "BESTSELLER", description: "Multi-grade motor oil for smooth engine performance.", icon: "◉" },
  { id: "p14", name: "Exhaust Pipe", image: "images/exhaust pipe.jpg", category: "Parts", price: 480, stock: 8, badge: "", description: "Corrosion-resistant exhaust pipe for a secure fit.", icon: "◎" },
  { id: "p15", name: "Fuel Injector", image: "images/fuel ejector.jpg", category: "Parts", price: 265, stock: 14, badge: "NEW", description: "Precision fuel injector for efficient fuel delivery.", icon: "⟲" },
  { id: "p16", name: "Engine Gasket", image: "images/gasket.jpg", category: "Parts", price: 110, stock: 18, badge: "", description: "Reliable sealing gasket for engine repairs.", icon: "◎" },
  { id: "p17", name: "Grease Gun", image: "images/grease gun.jpg", category: "Tools", price: 210, stock: 13, badge: "WORKSHOP PICK", description: "High-pressure grease gun for clean, precise lubrication.", icon: "🔧" },
  { id: "p18", name: "Vehicle Headlight", image: "images/headlight.jpg", category: "Parts", price: 380, stock: 10, badge: "", description: "Bright replacement headlight for safer night driving.", icon: "◉" },
  { id: "p19", name: "Hydraulic Floor Jack", image: "images/hydraulic floor jack.jpg", category: "Tools", price: 890, stock: 7, badge: "WORKSHOP PICK", description: "Low-profile hydraulic jack with smooth lifting action.", icon: "🗜️" },
  { id: "p20", name: "Digital Multimeter", image: "images/multimeter.jpg", category: "Tools", price: 240, stock: 15, badge: "NEW", description: "Accurate digital tester for voltage, current, and resistance.", icon: "⚙️" },
  { id: "p21", name: "Oil Filter Set", image: "images/oil filters.jpg", category: "Parts", price: 135, stock: 20, badge: "", description: "Quality oil filters for cleaner engine lubrication.", icon: "◉" },
  { id: "p22", name: "Pliers Set", image: "images/pliers set.jpg", category: "Tools", price: 175, stock: 17, badge: "BESTSELLER", description: "Versatile pliers set for gripping, cutting, and bending.", icon: "🔧" },
  { id: "p23", name: "Premium Clutch Kit", image: "images/premium clutch kit.jpg", category: "Parts", price: 1650, stock: 5, badge: "LOW STOCK", description: "Complete clutch kit for smooth and dependable gear changes.", icon: "⚙️" },
  { id: "p24", name: "Radiator", image: "images/radiator.jpg", category: "Parts", price: 980, stock: 6, badge: "WORKSHOP PICK", description: "Durable radiator for efficient engine cooling.", icon: "◎" },
  { id: "p25", name: "Screwdriver Set", image: "images/screw driver set.jpg", category: "Tools", price: 160, stock: 21, badge: "", description: "Ergonomic screwdriver set for workshop and repair tasks.", icon: "🔧" },
  { id: "p26", name: "Spark Plug", image: "images/spark plug.jpg", category: "Parts", price: 75, stock: 28, badge: "BESTSELLER", description: "Reliable spark plug for strong and consistent ignition.", icon: "◎" },
  { id: "p27", name: "Tail Light", image: "images/tail lights.jpg", category: "Parts", price: 295, stock: 12, badge: "NEW", description: "Bright replacement tail light for clear rear visibility.", icon: "◉" },
  { id: "p28", name: "Tire Pressure Gauge", image: "images/tire pressure gauge.jpg", category: "Tools", price: 125, stock: 24, badge: "", description: "Easy-read gauge for accurate tire pressure checks.", icon: "⚙️" }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const money = amount => "GH₵ " + Number(amount).toFixed(2);

let catalog = load("shop-products", products);
let cart = load("shop-cart", []);
let orders = load("shop-orders", []);
let favorites = load("shop-favorites", []);
let complaints = load("shop-complaints", []);
let category = "All";
let searchText = "";
let sortMode = "featured";
let adminTab = "overview";

const productDefaults = new Map(products.map(product => [product.id, product]));

catalog = catalog.map(product => {
  const defaults = productDefaults.get(product.id);
  return defaults ? { ...product, name: defaults.name, image: defaults.image } : product;
});

const seenIds = new Set();
const seenNames = new Set();
catalog = catalog.filter(product => {
  const name = product.name?.trim().toLowerCase();
  if (seenIds.has(product.id) || (name && seenNames.has(name))) return false;
  seenIds.add(product.id);
  if (name) seenNames.add(name);
  return true;
});

products.forEach(product => {
  if (!catalog.some(item => item.id === product.id)) catalog.push(product);
});
save();

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save() {
  localStorage.setItem("shop-products", JSON.stringify(catalog));
  localStorage.setItem("shop-cart", JSON.stringify(cart));
  localStorage.setItem("shop-orders", JSON.stringify(orders));
  localStorage.setItem("shop-favorites", JSON.stringify(favorites));
  localStorage.setItem("shop-complaints", JSON.stringify(complaints));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderProducts() {
  let visible = catalog.filter(product =>
    (category === "All" || product.category === category) &&
    `${product.name} ${product.category} ${product.description}`
      .toLowerCase().includes(searchText.toLowerCase())
  );

  if (sortMode === "price-asc") visible.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") visible.sort((a, b) => b.price - a.price);
  if (sortMode === "name") visible.sort((a, b) => a.name.localeCompare(b.name));

  $("#product-grid").innerHTML = visible.length
    ? visible.map(product => `
      <article class="product-card">
        <div class="product-image" style="background:#e3e6dc">
          ${product.image
            ? `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">`
            : `<span class="product-placeholder">${escapeHTML(product.icon)}</span>`}
          ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
          <button class="heart-btn ${favorites.includes(product.id) ? "saved" : ""}"
            data-favorite="${product.id}" aria-label="Save favorite">${favorites.includes(product.id) ? "♥" : "♡"}</button>
          <button class="quick-add" data-add="${product.id}">
            ${product.stock > 0 ? "Add to bag +" : "Out of stock"}
          </button>
        </div>
        <div class="product-info">
          <span class="product-category">${escapeHTML(product.category)}</span>
          <h3>${escapeHTML(product.name)}</h3>
          <p class="product-desc">${escapeHTML(product.description)}</p>
          <div class="product-bottom"><span class="product-price">${money(product.price)}</span></div>
          <div class="product-stock ${product.stock <= 5 ? "low" : ""}">
            ${product.stock <= 5 ? `Only ${product.stock} left` : "In stock · ready to ship"}
          </div>
        </div>
      </article>`).join("")
    : `<p class="empty-state">No products match your search. Try another term.</p>`;

  $$("[data-add]").forEach(button => button.onclick = () => addToCart(button.dataset.add));
  $$("[data-favorite]").forEach(button => button.onclick = () => {
    const id = button.dataset.favorite;
    favorites = favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id];
    save();
    renderProducts();
  });
}

function addToCart(id) {
  const product = catalog.find(item => item.id === id);
  if (!product || product.stock < 1) return showToast("This item is out of stock.");
  const item = cart.find(entry => entry.id === id);
  if (item && item.qty >= product.stock) return showToast("No more stock is available.");
  item ? item.qty++ : cart.push({ id, qty: 1 });
  save();
  renderCart();
  showToast("Added to your bag.");
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  $$(".cart-count").forEach(element => element.textContent = count);
  $("#bag-item-count").textContent = `(${count})`;

  let total = 0;
  $("#cart-items").innerHTML = cart.length
    ? cart.map(item => {
      const product = catalog.find(entry => entry.id === item.id);
      if (!product) return "";
      total += product.price * item.qty;
      return `
        <div class="cart-row">
          <div class="cart-thumb">${escapeHTML(product.icon)}</div>
          <div><h3>${escapeHTML(product.name)}</h3>
            <span>${money(product.price)}</span>
            <div class="qty-control">
              <button data-qty="${product.id}" data-change="-1">−</button>${item.qty}
              <button data-qty="${product.id}" data-change="1">+</button>
            </div>
          </div>
          <button class="remove-item" data-remove="${product.id}">×</button>
        </div>`;
    }).join("")
    : `<div class="empty-cart">Your bag is empty.<br>Let’s find the right tool for the job.</div>`;

  $("#cart-subtotal").textContent = money(total);
  $$("[data-qty]").forEach(button => button.onclick = () => changeQuantity(button.dataset.qty, Number(button.dataset.change)));
  $$("[data-remove]").forEach(button => button.onclick = () => {
    cart = cart.filter(item => item.id !== button.dataset.remove);
    save();
    renderCart();
  });
}

function changeQuantity(id, amount) {
  const item = cart.find(entry => entry.id === id);
  const product = catalog.find(entry => entry.id === id);
  if (!item || !product) return;
  if (amount > 0 && item.qty >= product.stock) return showToast("No more stock is available.");
  item.qty += amount;
  if (item.qty <= 0) cart = cart.filter(entry => entry.id !== id);
  save();
  renderCart();
}

function openPanel(element) {
  $("#overlay").classList.add("show");
  element.classList.add("open");
}
function closePanels() {
  $("#overlay").classList.remove("show");
  $("#cart-drawer").classList.remove("open");
  $("#admin-modal").classList.remove("open");
}

$("#cart-open").onclick = () => openPanel($("#cart-drawer"));
$("#admin-open").onclick = () => {
  adminTab = "overview";
  renderAdmin();
  openPanel($("#admin-modal"));
};
$("#overlay").onclick = closePanels;
$$("[data-close]").forEach(button => button.onclick = closePanels);
$("#menu-open").onclick = () => $(".main-nav").classList.toggle("open");

$("#category-tabs").onclick = event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  category = button.dataset.category;
  $$("#category-tabs button").forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
};
$$("[data-category-link]").forEach(link => link.onclick = () => {
  category = link.dataset.categoryLink;
  renderProducts();
});
$("#search").oninput = event => { searchText = event.target.value; renderProducts(); };
$("#sort").onchange = event => { sortMode = event.target.value; renderProducts(); };

$("#checkout").onclick = () => {
  if (!cart.length) return showToast("Your bag is empty.");
  const total = cart.reduce((sum, item) => sum + catalog.find(p => p.id === item.id).price * item.qty, 0);
  orders.unshift({
    id: "SHOP-" + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString(),
    items: cart.reduce((sum, item) => sum + item.qty, 0),
    total,
    status: "Processing"
  });
  cart.forEach(item => {
    const product = catalog.find(entry => entry.id === item.id);
    if (product) product.stock = Math.max(0, product.stock - item.qty);
  });
  cart = [];
  save();
  renderCart();
  renderProducts();
  closePanels();
  showToast("Order placed!");
};

$("#newsletter-form").onsubmit = event => {
  event.preventDefault();
  showToast("Thanks for joining the workshop list.");
  event.target.reset();
};

$("#complaint-form").onsubmit = event => {
  event.preventDefault();
  complaints.unshift({
    id: "CMP-" + Date.now().toString().slice(-6),
    date: new Date().toLocaleDateString(),
    name: $("#complaint-name").value.trim(),
    email: $("#complaint-email").value.trim(),
    category: $("#complaint-category").value,
    order: $("#complaint-order").value.trim(),
    message: $("#complaint-message").value.trim(),
    status: "New"
  });
  save();
  event.target.reset();
  showToast("Complaint submitted. We’ll review it soon.");
};

function renderAdmin() {
  const root = $("#admin-content");
  if (adminTab === "overview") {
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    root.innerHTML = `
      <div class="admin-stats">
        <div class="stat-card"><small>Products listed</small><strong>${catalog.length}</strong></div>
        <div class="stat-card"><small>Units in stock</small><strong>${catalog.reduce((sum, p) => sum + Number(p.stock), 0)}</strong></div>
        <div class="stat-card"><small>Orders placed</small><strong>${orders.length}</strong></div>
        <div class="stat-card"><small>Sales recorded</small><strong>${money(revenue)}</strong></div>
        <div class="stat-card"><small>Complaints</small><strong>${complaints.length}</strong></div>
      </div>
      <div class="admin-toolbar"><h3>Recent orders</h3></div>${orderTable(orders.slice(0, 5))}`;
  } else if (adminTab === "products") {
    root.innerHTML = `
      <div class="admin-toolbar"><h3>Inventory · ${catalog.length} items</h3>
        <button class="button button-dark" id="add-product">+ Add product</button></div>
      ${productTable()}`;
    $("#add-product").onclick = () => openProductForm();
    $$("[data-edit]").forEach(button => button.onclick = () =>
      openProductForm(catalog.find(item => item.id === button.dataset.edit)));
    $$("[data-delete]").forEach(button => button.onclick = () => {
      if (!confirm("Delete this product?")) return;
      catalog = catalog.filter(item => item.id !== button.dataset.delete);
      cart = cart.filter(item => item.id !== button.dataset.delete);
      save(); renderProducts(); renderCart(); renderAdmin();
    });
  } else if (adminTab === "orders") {
    root.innerHTML = `<div class="admin-toolbar"><h3>Orders · ${orders.length} total</h3></div>${orderTable(orders)}`;
  } else {
    root.innerHTML = `<div class="admin-toolbar"><h3>Complaints · ${complaints.length} total</h3></div>${complaintTable()}`;
    $$("[data-complaint-status]").forEach(select => select.onchange = () => {
      const complaint = complaints.find(item => item.id === select.dataset.complaintStatus);
      if (!complaint) return;
      complaint.status = select.value;
      save();
      renderAdmin();
      showToast("Complaint status updated.");
    });
  }
}

function productTable() {
  return `<div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
    <tbody>${catalog.map(product => `<tr>
      <td><strong>${escapeHTML(product.name)}</strong></td><td>${escapeHTML(product.category)}</td>
      <td>${money(product.price)}</td><td>${product.stock}</td>
      <td><button class="small-btn" data-edit="${product.id}">Edit</button>
      <button class="small-btn danger" data-delete="${product.id}">Delete</button></td>
    </tr>`).join("")}</tbody></table></div>`;
}

function orderTable(list) {
  if (!list.length) return `<p class="empty-state">No orders yet. Orders will appear here after checkout.</p>`;
  return `<div class="admin-table-wrap"><table class="admin-table">
    <thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
    <tbody>${list.map(order => `<tr>
      <td>${escapeHTML(order.id)}</td><td>${escapeHTML(order.date)}</td><td>${order.items}</td>
      <td>${money(order.total)}</td><td>${escapeHTML(order.status)}</td>
    </tr>`).join("")}</tbody></table></div>`;
}

function complaintTable() {
  if (!complaints.length) return `<p class="empty-state">No complaints yet. Customer submissions will appear here.</p>`;
  return `<div class="admin-table-wrap"><table class="admin-table complaint-table">
    <thead><tr><th>Reference</th><th>Customer</th><th>Issue</th><th>Message</th><th>Status</th></tr></thead>
    <tbody>${complaints.map(complaint => `<tr>
      <td><strong>${escapeHTML(complaint.id)}</strong><br><small>${escapeHTML(complaint.date)}</small></td>
      <td>${escapeHTML(complaint.name)}<br><small>${escapeHTML(complaint.email)}</small>${complaint.order ? `<br><small>Order: ${escapeHTML(complaint.order)}</small>` : ""}</td>
      <td>${escapeHTML(complaint.category)}</td>
      <td><div class="complaint-message">${escapeHTML(complaint.message)}</div></td>
      <td><select class="status-select" data-complaint-status="${complaint.id}" aria-label="Complaint status">
        ${["New", "In progress", "Resolved"].map(status =>
          `<option${complaint.status === status ? " selected" : ""}>${status}</option>`
        ).join("")}
      </select></td>
    </tr>`).join("")}</tbody></table></div>`;
}

$$("[data-admin-tab]").forEach(button => button.onclick = () => {
  adminTab = button.dataset.adminTab;
  $$("[data-admin-tab]").forEach(item => item.classList.toggle("active", item === button));
  renderAdmin();
});

function openProductForm(product) {
  $("#product-form").reset();
  $("#product-id").value = product?.id || "";
  $("#product-dialog-title").textContent = product ? "Edit product" : "Add product";
  $("#product-name").value = product?.name || "";
  $("#product-price").value = product?.price || "";
  $("#product-stock").value = product?.stock ?? 0;
  $("#product-category").value = product?.category || "Tools";
  $("#product-badge").value = product?.badge || "";
  $("#product-description").value = product?.description || "";
  $("#product-image").value = product?.image || "";
  $("#product-dialog").showModal();
}

$("#product-dialog-close").onclick = () => $("#product-dialog").close();
$("#product-form").onsubmit = event => {
  event.preventDefault();
  const id = $("#product-id").value;
  const oldProduct = catalog.find(item => item.id === id);
  const updated = {
    id: id || "p" + Date.now(),
    name: $("#product-name").value.trim(),
    price: Number($("#product-price").value),
    stock: Number($("#product-stock").value),
    category: $("#product-category").value,
    badge: $("#product-badge").value.trim(),
    description: $("#product-description").value.trim(),
    image: $("#product-image").value.trim(),
    icon: oldProduct?.icon || "⚙️"
  };
  if (oldProduct) catalog = catalog.map(item => item.id === id ? updated : item);
  else catalog.push(updated);
  save();
  $("#product-dialog").close();
  renderProducts();
  renderAdmin();
  showToast(oldProduct ? "Product updated." : "Product added.");
};

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
});

renderProducts();
renderCart();