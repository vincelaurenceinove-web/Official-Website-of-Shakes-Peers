// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDLBAFXx51KenvbBQ2JDY05lr-BCl1t-N8",
  authDomain: "note-wall-db16e.firebaseapp.com",
  databaseURL: "https://note-wall-db16e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "note-wall-db16e",
  storageBucket: "note-wall-db16e.firebasestorage.app",
  messagingSenderId: "433912841912",
  appId: "1:433912841912:web:998fee872887669e9b964d",
  measurementId: "G-2CMF9SWJVY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const MAX_NAME = 40, MAX_MSG = 200, COOLDOWN_MS = 60000;
const COLORS = ["y", "p", "g", "b", "o"];
const board = document.getElementById("wall-board");
const form = document.getElementById("wall-form");
const status = document.getElementById("wall-status");
const msgBox = document.getElementById("wall-message");
const count = document.getElementById("wall-count");
if (board && form) init();

function init() {
  let color = "y";
  document.querySelectorAll(".wall-dot").forEach(dot => dot.addEventListener("click", () => {
    color = dot.dataset.color;
    document.querySelectorAll(".wall-dot").forEach(d => d.setAttribute("aria-pressed", String(d === dot)));
  }));
  msgBox.addEventListener("input", () => { count.textContent = `${msgBox.value.length} / ${MAX_MSG}`; });

  const configured = !String(firebaseConfig.apiKey).startsWith("PASTE");
  if (!configured) {
    showEmpty("The wall is getting ready. Notes will appear here soon.");
    form.querySelector("button[type=submit]").disabled = true;
    say("The wall is not connected yet.");
    return;
  }

  const db = getFirestore(initializeApp(firebaseConfig));
  const notes = collection(db, "notes");
  onSnapshot(query(notes, orderBy("createdAt", "desc"), limit(80)),
    snap => render(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
    () => showEmpty("The wall could not be loaded right now. Please try again later."));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.website.value) return; // hidden field: bots fill it in, people don't
    const name = form.name.value.trim().slice(0, MAX_NAME);
    const message = msgBox.value.trim().slice(0, MAX_MSG);
    if (!name || !message) return say("Please add your name and a message.");
    const last = Number(safeGet("wallLastPost") || 0);
    if (Date.now() - last < COOLDOWN_MS) return say("Thank you! Please wait a minute before posting another note.");
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; say("Posting your note...");
    try {
      await addDoc(notes, { name, message, color: COLORS.includes(color) ? color : "y", createdAt: serverTimestamp() });
      safeSet("wallLastPost", String(Date.now()));
      form.reset(); count.textContent = `0 / ${MAX_MSG}`; say("Your note is on the wall. Thank you!");
    } catch (err) {
      say("Sorry, your note could not be posted. Please try again.");
    }
    btn.disabled = false;
  });
}

function render(list) {
  if (!list.length) return showEmpty("No notes yet. Be the first to share what you are grateful for.");
  board.replaceChildren(...list.map((n, i) => {
    const card = document.createElement("article");
    card.className = `wall-note c-${COLORS.includes(n.color) ? n.color : "y"}`;
    card.style.setProperty("--tilt", `${tilt(n.id || String(i))}deg`);
    card.tabIndex = 0;
    const p = document.createElement("p"); p.textContent = n.message || "";
    const b = document.createElement("b"); b.textContent = `— ${n.name || "A Peer"}`;
    card.append(p, b);
    card.addEventListener("click", () => card.classList.toggle("expanded"));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.classList.toggle("expanded"); } });
    return card;
  }));
}
function showEmpty(text) {
  const d = document.createElement("div"); d.className = "wall-empty"; d.textContent = text; board.replaceChildren(d);
}
function tilt(id) { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 41) - 20) / 10; }
function say(t) { status.textContent = t; }
function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch {} }
