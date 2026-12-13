// Shakes Peers - Notes of Gratitude wall (Firebase Firestore + anonymous sign-in)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp, doc, updateDoc, deleteDoc }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDLBAFXx51KenvbBQ2JDY05lr-BCl1t-N8",
  authDomain: "note-wall-db16e.firebaseapp.com",
  projectId: "note-wall-db16e",
  appId: "1:433912841912:web:998fee872887669e9b964d"
};

const MAX_NAME = 40, MAX_MSG = 200, COOLDOWN_MS = 60000;
const COLORS = ["y", "p", "g", "b", "o"];
const board = document.getElementById("wall-board");
const form = document.getElementById("wall-form");
const status = document.getElementById("wall-status");
const msgBox = document.getElementById("wall-message");
const count = document.getElementById("wall-count");
let db, uid = null, lastList = [], editing = false;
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

  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  const auth = getAuth(app);
  onAuthStateChanged(auth, user => { uid = user ? user.uid : null; if (!editing) render(lastList); });
  signInAnonymously(auth).catch(() => say("Sign-in is not set up yet, so posting is paused."));

  const notes = collection(db, "notes");
  onSnapshot(query(notes, orderBy("createdAt", "desc"), limit(80)),
    snap => { lastList = snap.docs.map(d => ({ id: d.id, ...d.data() })); if (!editing) render(lastList); },
    () => showEmpty("The wall could not be loaded right now. Please try again later."));

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.website.value) return; // hidden field: bots fill it in, people don't
    const name = form.name.value.trim().slice(0, MAX_NAME);
    const message = msgBox.value.trim().slice(0, MAX_MSG);
    if (!name || !message) return say("Please add your name and a message.");
    if (!uid) return say("Just a moment, connecting... please try again in a few seconds.");
    const last = Number(safeGet("wallLastPost") || 0);
    if (Date.now() - last < COOLDOWN_MS) return say("Thank you! Please wait a minute before posting another note.");
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; say("Posting your note...");
    try {
      await addDoc(notes, { name, message, color: COLORS.includes(color) ? color : "y", uid, createdAt: serverTimestamp() });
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
    if (uid && n.uid === uid) card.append(actions(n, card, p));
    card.addEventListener("click", e => { if (!e.target.closest(".wall-actions, .wall-edit")) card.classList.toggle("expanded"); });
    card.addEventListener("keydown", e => {
      if (e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); card.classList.toggle("expanded"); }
    });
    return card;
  }));
}

function actions(n, card, p) {
  const bar = document.createElement("div"); bar.className = "wall-actions";
  const edit = actionBtn("Edit"), del = actionBtn("Delete");
  del.addEventListener("click", async () => {
    if (!confirm("Delete your note from the wall?")) return;
    try { await deleteDoc(doc(db, "notes", n.id)); say("Your note was deleted."); }
    catch { say("Sorry, your note could not be deleted. Please try again."); }
  });
  edit.addEventListener("click", () => {
    editing = true;
    const box = document.createElement("textarea");
    box.className = "wall-edit"; box.maxLength = MAX_MSG; box.value = n.message || "";
    const save = actionBtn("Save"), cancel = actionBtn("Cancel");
    const done = () => { editing = false; render(lastList); };
    cancel.addEventListener("click", done);
    save.addEventListener("click", async () => {
      const message = box.value.trim().slice(0, MAX_MSG);
      if (!message) return say("A note cannot be empty. Use Delete to remove it.");
      try { await updateDoc(doc(db, "notes", n.id), { message }); say("Your note was updated."); }
      catch { say("Sorry, your note could not be updated. Please try again."); }
      done();
    });
    p.replaceWith(box); bar.replaceChildren(save, cancel); box.focus();
  });
  bar.append(edit, del);
  return bar;
}
function actionBtn(label) { const b = document.createElement("button"); b.type = "button"; b.textContent = label; return b; }
function showEmpty(text) {
  const d = document.createElement("div"); d.className = "wall-empty"; d.textContent = text; board.replaceChildren(d);
}
function tilt(id) { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) | 0; return ((Math.abs(h) % 41) - 20) / 10; }
function say(t) { status.textContent = t; }
function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); } catch {} }
