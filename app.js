const orders = [
  { id: "#ORD-104", client: "NovaTech LATAM", service: "Desarrollo Landing React", amount: "$1,250", status: "completado" },
  { id: "#ORD-105", client: "Estudio Andino", service: "Auditoría UI / Responsive", amount: "$680", status: "completado" },
  { id: "#ORD-106", client: "CloudPay Venezuela", service: "Dashboard Analítico CSS Grid", amount: "$1,450", status: "pendiente" },
  { id: "#ORD-107", client: "Finanzas Express", service: "Integración API REST", amount: "$920", status: "completado" },
  { id: "#ORD-108", client: "Grupo Caribe", service: "Optimización Web Performance", amount: "$790", status: "pendiente" }
];

const tbody = document.getElementById("orders-body");
const rowCount = document.getElementById("row-count");
const searchInput = document.getElementById("search-input");
const themeToggle = document.getElementById("theme-toggle");
const menuItems = document.querySelectorAll(".menu-item");
const pageTitle = document.getElementById("page-title");

function renderOrders(list) {
  tbody.innerHTML = list.map(item => `
    <tr>
      <td><strong>${item.id}</strong></td>
      <td>${item.client}</td>
      <td>${item.service}</td>
      <td>${item.amount}</td>
      <td><span class="status ${item.status}">${item.status === "completado" ? "Completado" : "Pendiente"}</span></td>
    </tr>
  `).join("");
  rowCount.textContent = `${list.length} registros`;
}

searchInput.addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase().trim();
  const filtered = orders.filter(o =>
    o.client.toLowerCase().includes(term) ||
    o.service.toLowerCase().includes(term) ||
    o.id.toLowerCase().includes(term)
  );
  renderOrders(filtered);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
});

menuItems.forEach(btn => {
  btn.addEventListener("click", () => {
    menuItems.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    pageTitle.textContent = `${btn.dataset.section} — Panel Administrativo`;
  });
});

renderOrders(orders);
