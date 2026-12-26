const STORAGE_KEY = "notes";

const form = document.getElementById("note-form");
const input = document.getElementById("note-text");
const list = document.getElementById("note-list");
const offlineBanner = document.getElementById("offline");

function loadNotes() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

let notes = loadNotes();

function render() {
  list.textContent = "";

  if (notes.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "No notes yet.";
    list.appendChild(empty);
    return;
  }

  for (const note of notes) {
    const item = document.createElement("li");

    const text = document.createElement("p");
    text.className = "note-text";
    text.textContent = note.text;

    const date = document.createElement("time");
    date.className = "note-date";
    date.dateTime = new Date(note.created).toISOString();
    date.textContent = new Date(note.created).toLocaleString();

    item.append(text, date);
    list.appendChild(item);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  const now = Date.now();
  notes.unshift({ id: String(now) + Math.random().toString(16).slice(2), text, created: now });
  saveNotes(notes);
  render();
  input.value = "";
  input.focus();
});

function updateOnlineStatus() {
  offlineBanner.hidden = navigator.onLine;
}

window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);

render();
updateOnlineStatus();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
