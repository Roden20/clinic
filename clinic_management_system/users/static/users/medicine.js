let medicines = [];
let sortByExpiry = false;
let sortByStock = false;

function openForm() {
  document.getElementById("medicineModal").style.display = "block";
}

function closeForm() {
  document.getElementById("medicineModal").style.display = "none";
}

function saveMedicine() {
  const name = document.getElementById("name").value;
  const expiry = document.getElementById("expiry_date").value;
  const manufacturer = document.getElementById("manufacturer").value;
  const stocks = document.getElementById("stocks").value;

  if (!name || !expiry || !manufacturer || !stocks) {
    alert("Please fill out all fields.");
    return;
  }

  medicines.push({ name, expiry, manufacturer, stocks: parseInt(stocks) });
  renderTable();
  closeForm();
  document.getElementById("medicineForm").reset();
}

function renderTable() {
  const table = document.getElementById("medicinesTable");
  table.innerHTML = `
    <tr>
      <th>Medicine Name</th>
      <th>Expiry Date</th>
      <th>Manufacturer</th>
      <th>Stocks</th>
      <th>Actions</th>
    </tr>
  `;

  medicines.forEach((m, i) => {
    const row = `
      <tr>
        <td>${m.name}</td>
        <td>${m.expiry}</td>
        <td>${m.manufacturer}</td>
        <td>${m.stocks}</td>
        <td>
          <button onclick="deleteMedicine(${i})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

function deleteMedicine(index) {
  medicines.splice(index, 1);
  renderTable();
}

function filterMedicines() {
  const filter = document.getElementById("searchInput").value.toLowerCase();
  const rows = document.getElementById("medicinesTable").getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const text = rows[i].textContent.toLowerCase();
    rows[i].style.display = text.includes(filter) ? "" : "none";
  }
}

function toggleSort() {
  sortByExpiry = !sortByExpiry;
  medicines.sort((a, b) => {
    return sortByExpiry
      ? new Date(a.expiry) - new Date(b.expiry)
      : new Date(b.expiry) - new Date(a.expiry);
  });
  renderTable();
}

function toggleStockSort() {
  sortByStock = !sortByStock;
  medicines.sort((a, b) => {
    return sortByStock ? a.stocks - b.stocks : b.stocks - a.stocks;
  });
  renderTable();
}
