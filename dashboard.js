
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import { auth, db } from "./firebase.js";

const ADMIN_UID = "tuLoEVbEj7YOvIhetqq2YVLWnB03";

const message = document.getElementById("dashboardMessage");
const ordersList = document.getElementById("ordersList");
const searchInput = document.getElementById("orderSearch");
const filterInput = document.getElementById("orderFilter");

let allOrders = [];

const statusOptions = [
  "Pending",
  "In Progress",
  "Completed",
  "Cancelled"
];

async function loadOrders() {
  try {
    message.textContent = "Loading orders...";

    const snapshot = await getDocs(collection(db, "orders"));

    allOrders = [];

    snapshot.forEach((item) => {
      const data = item.data();

      if (data.name && data.phone) {
        allOrders.push({
          id: item.id,
          ...data
        });
      }
    });

    renderOrders();

  } catch (error) {
    console.error(error);
    message.textContent = "Could not load orders. Check Firebase Rules.";
  }
}

function renderOrders() {
  const search = searchInput.value.toLowerCase().trim();
  const filter = filterInput.value;

  const filteredOrders = allOrders.filter(order => {
    const matchesSearch =
      String(order.name).toLowerCase().includes(search) ||
      String(order.phone).includes(search);

    const matchesFilter =
      filter === "All" || order.status === filter;

    return matchesSearch && matchesFilter;
  });

  document.getElementById("totalOrders").textContent = allOrders.length;

  document.getElementById("pendingOrders").textContent =
    allOrders.filter(o => o.status === "Pending").length;

  document.getElementById("completedOrders").textContent =
    allOrders.filter(o => o.status === "Completed").length;

  ordersList.innerHTML = "";

  if (filteredOrders.length === 0) {
    message.textContent = "No matching orders found.";
    return;
  }

  message.textContent = "Showing " + filteredOrders.length + " orders.";

  filteredOrders.forEach(order => {
    const card = document.createElement("div");
    card.className = "stat-card";

    const heading = document.createElement("h3");
    heading.textContent = order.name;

    const orderId = document.createElement("p");
    orderId.textContent = "Order ID: " + order.id;

    const phone = document.createElement("p");
    phone.textContent = "Mobile: " + order.phone;

    const service = document.createElement("p");
    service.textContent = "Service: " + order.service;

    const details = document.createElement("p");
    details.textContent = "Details: " + order.details;

    const date = document.createElement("p");

    if (order.createdAt && order.createdAt.toDate) {
      date.textContent = "Order Date: " +
        order.createdAt.toDate().toLocaleString("en-IN");
    } else {
      date.textContent = "Order Date: Not Available";
    }

    const contactBtn = document.createElement("button");
    contactBtn.textContent = "Contact Customer";
    contactBtn.className = "primary-btn";

    contactBtn.addEventListener("click", () => {
      const messageText = encodeURIComponent(
        "Hello " + order.name +
        ", regarding your order at RG DIGITAL SERVICES."
      );

      window.open(
        "https://wa.me/91" + order.phone +
        "?text=" + messageText,
        "_blank"
      );
    });

    const statusLabel = document.createElement("p");
    statusLabel.textContent = "Order Status:";

    const statusSelect = document.createElement("select");

    statusOptions.forEach(option => {
      const item = document.createElement("option");
      item.value = option;
      item.textContent = option;
      statusSelect.appendChild(item);
    });

    statusSelect.value = statusOptions.includes(order.status)
      ? order.status
      : "Pending";

    statusSelect.addEventListener("change", async () => {
      try {
        statusSelect.disabled = true;

        await updateDoc(doc(db, "orders", order.id), {
          status: statusSelect.value
        });

        await loadOrders();

      } catch (error) {
        console.error(error);
        alert("Could not update order status.");
        statusSelect.disabled = false;
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete Order";
    deleteBtn.className = "nav-btn";

    deleteBtn.addEventListener("click", async () => {
      if (!confirm("Are you sure you want to delete this order?")) {
        return;
      }

      try {
        await deleteDoc(doc(db, "orders", order.id));
        await loadOrders();

      } catch (error) {
        console.error(error);
        alert("Could not delete order.");
      }
    });

    card.append(
      heading,
      orderId,
      phone,
      service,
      details,
      date,
      contactBtn,
      statusLabel,
      statusSelect,
      deleteBtn
    );

    ordersList.appendChild(card);
  });
}

searchInput.addEventListener("input", renderOrders);
filterInput.addEventListener("change", renderOrders);

document.getElementById("refreshOrders").addEventListener("click", loadOrders);

onAuthStateChanged(auth, async function(user) {
  if (!user || user.uid !== ADMIN_UID) {
    window.location.href = "admin.html";
    return;
  }

  await loadOrders();
});

document.getElementById("logoutBtn").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "admin.html";
});
