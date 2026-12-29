
import {
  addDoc,
  collection,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import { db } from "./firebase.js";

const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("serviceType").value;
    const details = document.getElementById("projectDetails").value.trim();

    if (!name || !service || !details || !/^[0-9]{10}$/.test(phone)) {
      alert("Please fill all fields correctly.");
      return;
    }

    const submitButton = orderForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    submitButton.textContent = "Saving Order...";

    try {
      await addDoc(collection(db, "orders"), {
        name: name,
        phone: phone,
        service: service,
        details: details,
        status: "Pending",
        createdAt: serverTimestamp()
      });

      const message =
        "NEW ORDER - RG DIGITAL SERVICES\n\n" +
        "Customer: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Service: " + service + "\n" +
        "Details: " + details;

      const whatsappNumber = "916206494239";

      alert("Order saved successfully!");

      orderForm.reset();

      window.location.href =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    } catch (error) {
      console.error("Firebase Order Error:", error);
      alert("Order could not be saved. Please try again.");
      submitButton.disabled = false;
      submitButton.textContent = "Send Order on WhatsApp";
    }
  });
}
