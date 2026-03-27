function createTicket() {
  const title = document.getElementById("titleInput").value.trim();
  const priority = document.getElementById("priorityInput").value;
  const error = document.getElementById("errorText");

  if (!title) {
    error.textContent = "Please add a subject!";
    return;
  }

  error.textContent = "";

  const table = document.getElementById("ticketList");

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${title}</td>
    <td>${priority || "None"}</td>
    <td><button onclick="deleteTicket(this)">Delete</button></td>
  `;

  table.appendChild(row);

  resetForm();
}

function deleteTicket(btn) {
  btn.closest("tr").remove();
}

function resetForm() {
  document.getElementById("titleInput").value = "";
  document.getElementById("descInput").value = "";
  document.getElementById("priorityInput").value = "";
}