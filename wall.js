// Shakes Peers - Notes of Gratitude wall (Firebase Firestore)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDLBAFXx51KenvbBQ2JDY05lr-BCl1t-N8",
  authDomain: "note-wall-db16e.firebaseapp.com",
  projectId: "note-wall-db16e",
  appId: "1:433912841912:web:998fee872887669e9b964d"
};

const MAX_NAME = 40, MAX_MSG = 500, COOLDOWN_MS = 0;
const COLOR_MAP = {
  y: "#f4d56b",
  p: "#f0a9a0",
  r: "#e5a0c0",
  o: "#f2b878",
  g: "#b8d9a0",
  m: "#a8dcd1",
  b: "#a9cbe0",
  l: "#cdb8e8",
  c: "#f1eee7",
  dr: "#d9a7a7",
  pe: "#e8c3a2",
  sf: "#a7c7c5",
  pw: "#b8bde0",
  mv: "#d6b5c9",
  sg: "#c5c5b5"
};
const COLORS = Object.keys(COLOR_MAP);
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
        document.getElementById("wall-color-name").textContent = dot.dataset.name;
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
        snap => render(snap.docs.map(d => ({ id: d.id, ...d.data({ serverTimestamps: "estimate" }) }))),
    () => showEmpty("The wall could not be loaded right now. Please try again later."));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const websiteInput = form.elements.namedItem("website");
    const nameInput = form.elements.namedItem("name");
    
    if (websiteInput?.value) return;
    
    const name = nameInput.value.trim().slice(0, MAX_NAME);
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
  console.error("Firestore posting error:", err);

  say(
    `Posting failed: ${err.code || "unknown"} - ${err.message || "Please try again."}`
  );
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
    card.style.setProperty("background-color", COLOR_MAP[COLORS.includes(n.color) ? n.color : "y"], "important");
    card.tabIndex = 0;
    const p = document.createElement("p"); p.textContent = n.message || "";
    const b = document.createElement("b"); b.textContent = `— ${n.name || "A Peer"}`;
     card.append(p, b, dateEl(n));
        card.addEventListener("click", () => openNote(n, card));
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openNote(n, card); } });
    return card;
  }));
}
function openNote(n, opener) {
  const overlay = document.createElement("div");
  overlay.className = "wall-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Note from " + (n.name || "A Peer"));
  const note = document.createElement("article");
  note.className = `wall-note wall-note-open c-${COLORS.includes(n.color) ? n.color : "y"}`;
  note.style.setProperty("background-color", COLOR_MAP[COLORS.includes(n.color) ? n.color : "y"], "important");
  const p = document.createElement("p"); p.textContent = n.message || "";
  const b = document.createElement("b"); b.textContent = `— ${n.name || "A Peer"}`;
  const x = document.createElement("button");
  x.type = "button"; x.className = "wall-close"; x.setAttribute("aria-label", "Close"); x.textContent = "×";
    note.append(x, p, b, dateEl(n));
  overlay.append(note);
  document.body.append(overlay);
  document.body.style.overflow = "hidden";
  const close = () => {
    overlay.remove();
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey);
    if (opener) opener.focus();
  };
  const onKey = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
  x.addEventListener("click", close);
  x.focus();
}
function dateEl(n) {
  const t = document.createElement("time");
  t.className = "wall-date";
  const d = n.createdAt && typeof n.createdAt.toDate === "function" ? n.createdAt.toDate() : null;
  if (d) {
    t.dateTime = d.toISOString();
    t.textContent = d.toLocaleDateString("en-PH", { month: "short", day: "numeric", year: "numeric" });
  }
  return t;
}
function showEmpty(text) {
  const d = document.createElement("div"); d.className = "wall-empty"; d.textContent = text; board.replaceChildren(d);
}
function tilt(id) { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 41) - 20) / 10; }
function say(t) { status.textContent = t; }
function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch {} }
