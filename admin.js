
import {
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import { auth } from "./firebase.js";

// YOUR ADMIN UID
const ADMIN_UID = "tuLoEVbEj7YOvIhetqq2YVLWnB03";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginBtn = document.getElementById("loginBtn");

loginForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  loginBtn.disabled = true;
  loginBtn.textContent = "Checking Authorization...";

  try {
    const result = await signInWithEmailAndPassword(
      auth, email, password
    );

    if (result.user.uid !== ADMIN_UID) {
      await signOut(auth);
      throw new Error("Unauthorized account");
    }

    loginMessage.textContent = "Admin verified successfully!";
    loginMessage.style.color = "green";

    window.location.href = "dashboard.html";

  } catch (error) {
    loginMessage.textContent =
      "Access denied. Check your admin account and UID.";

    loginMessage.style.color = "red";
    loginBtn.disabled = false;
    loginBtn.textContent = "Login to Dashboard";
  }
});
