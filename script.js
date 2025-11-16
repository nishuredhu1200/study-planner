/* ------------------------
   TIMETABLE FUNCTIONS
   Works on timetable.html only
-------------------------*/
function saveTable() {
  const slots = document.querySelectorAll(".slot");
  if (!slots.length) return;
  slots.forEach(s => localStorage.setItem("tp_" + s.id, s.value));
  alert("Timetable saved locally.");
}

function loadTable() {
  const slots = document.querySelectorAll(".slot");
  if (!slots.length) return;
  slots.forEach(s => {
    const v = localStorage.getItem("tp_" + s.id);
    if (v !== null) s.value = v;
  });
  alert("Timetable loaded.");
}

function resetTable() {
  const slots = document.querySelectorAll(".slot");
  if (!slots.length) return;
  slots.forEach(s => {
    localStorage.removeItem("tp_" + s.id);
    s.value = "";
  });
  alert("Timetable reset.");
}

/* add event listeners if timetable page is open */
document.addEventListener("DOMContentLoaded", () => {
  const sb = document.getElementById("saveTableBtn");
  const lb = document.getElementById("loadTableBtn");
  const rb = document.getElementById("resetTableBtn");
  if (sb) sb.addEventListener("click", saveTable);
  if (lb) lb.addEventListener("click", loadTable);
  if (rb) rb.addEventListener("click", resetTable);
});

/* ------------------------
   TODO LIST FUNCTIONS
   Works on todo.html
-------------------------*/
function saveTodosToStorage(items) {
  localStorage.setItem("tp_todos", JSON.stringify(items));
}

function loadTodosFromStorage() {
  try {
    return JSON.parse(localStorage.getItem("tp_todos") || "[]");
  } catch {
    return [];
  }
}

function renderTodos() {
  const list = document.getElementById("todoList");
  if (!list) return;
  list.innerHTML = "";
  const items = loadTodosFromStorage();
  items.forEach((it, idx) => {
    const li = document.createElement("li");
    li.textContent = it.text;
    if (it.done) li.classList.add("completed");
    li.addEventListener("click", () => {
      items[idx].done = !items[idx].done;
      saveTodosToStorage(items);
      renderTodos();
    });
    li.addEventListener("contextmenu", (e) => { // right click to delete
      e.preventDefault();
      items.splice(idx,1);
      saveTodosToStorage(items);
      renderTodos();
    });
    list.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("addTodoBtn");
  const loadBtn = document.getElementById("loadTodoBtn");
  const clearBtn = document.getElementById("clearTodoBtn");
  const input = document.getElementById("todoText");

  if (addBtn && input) {
    addBtn.addEventListener("click", () => {
      const v = input.value.trim();
      if (!v) return;
      const items = loadTodosFromStorage();
      items.push({ text: v, done: false });
      saveTodosToStorage(items);
      input.value = "";
      renderTodos();
    });
  }

  if (loadBtn) loadBtn.addEventListener("click", renderTodos);
  if (clearBtn) clearBtn.addEventListener("click", () => {
    localStorage.removeItem("tp_todos");
    renderTodos();
  });

  // auto-render todos if on page
  if (document.getElementById("todoList")) renderTodos();
});

/* ------------------------
   NOTES FUNCTIONS
   Works on notes.html
-------------------------*/
function loadNotes() {
  const grid = document.getElementById("notesGrid");
  if (!grid) return;
  grid.innerHTML = "";
  const notes = JSON.parse(localStorage.getItem("tp_notes") || "[]");
  notes.forEach((n, idx) => {
    const card = document.createElement("div");
    card.className = "note-card";
    const title = document.createElement("h4");
    title.textContent = n.title || "Untitled";
    const p = document.createElement("p");
    p.textContent = n.content || "";
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.style.position = "absolute";
    del.style.right = "8px";
    del.style.bottom = "8px";
    del.addEventListener("click", () => {
      notes.splice(idx,1);
      localStorage.setItem("tp_notes", JSON.stringify(notes));
      loadNotes();
    });
    card.appendChild(title);
    card.appendChild(p);
    card.appendChild(del);
    grid.appendChild(card);
  });
}

function addNote() {
  const t = document.getElementById("newNoteTitle");
  const c = document.getElementById("newNoteContent");
  if (!t || !c) return;
  const title = t.value.trim();
  const content = c.value.trim();
  if (!title && !content) return;
  const notes = JSON.parse(localStorage.getItem("tp_notes") || "[]");
  notes.push({ title, content });
  localStorage.setItem("tp_notes", JSON.stringify(notes));
  t.value = ""; c.value = "";
  loadNotes();
}

document.addEventListener("DOMContentLoaded", () => {
  const addNoteBtn = document.getElementById("addNoteBtn");
  const loadNotesBtn = document.getElementById("loadNotesBtn");
  const clearNotesBtn = document.getElementById("clearNotesBtn");
  if (addNoteBtn) addNoteBtn.addEventListener("click", addNote);
  if (loadNotesBtn) loadNotesBtn.addEventListener("click", loadNotes);
  if (clearNotesBtn) clearNotesBtn.addEventListener("click", () => {
    localStorage.removeItem("tp_notes");
    loadNotes();
  });
  if (document.getElementById("notesGrid")) loadNotes();
});

/* ------------------------
   LINKS FUNCTIONS
   Works on links.html
-------------------------*/
function loadLinks() {
  const list = document.getElementById("linksList");
  if (!list) return;
  list.innerHTML = "";
  const links = JSON.parse(localStorage.getItem("tp_links") || "[]");
  links.forEach((lk, idx) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = lk.url;
    a.target = "_blank";
    a.textContent = lk.title || lk.url;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.style.marginLeft = "10px";
    del.addEventListener("click", () => {
      links.splice(idx,1);
      localStorage.setItem("tp_links", JSON.stringify(links));
      loadLinks();
    });
    li.appendChild(a);
    li.appendChild(del);
    list.appendChild(li);
  });
}

function addLink() {
  const t = document.getElementById("linkText");
  const u = document.getElementById("linkURL");
  if (!t || !u) return;
  const title = t.value.trim();
  const url = u.value.trim();
  if (!url) return alert("Please enter URL");
  const links = JSON.parse(localStorage.getItem("tp_links") || "[]");
  links.push({ title, url });
  localStorage.setItem("tp_links", JSON.stringify(links));
  t.value = ""; u.value = "";
  loadLinks();
}

document.addEventListener("DOMContentLoaded", () => {
  const addLinkBtn = document.getElementById("addLinkBtn");
  const loadLinksBtn = document.getElementById("loadLinksBtn");
  const clearLinksBtn = document.getElementById("clearLinksBtn");
  if (addLinkBtn) addLinkBtn.addEventListener("click", addLink);
  if (loadLinksBtn) loadLinksBtn.addEventListener("click", loadLinks);
  if (clearLinksBtn) clearLinksBtn.addEventListener("click", () => {
    localStorage.removeItem("tp_links");
    loadLinks();
  });
  if (document.getElementById("linksList")) loadLinks();
});
