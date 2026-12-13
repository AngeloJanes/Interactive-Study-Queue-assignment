let tasks = [];

let nextId = 1;



const form = document.getElementById("task-form");

const titleInput = document.getElementById("task-title");

const filterInput = document.getElementById("task-filter");

const list = document.getElementById("task-list");

const emptyState = document.getElementById("empty-state");



function render() {
  const filter = filterInput.value;
  list.replaceChildren();
  let count = 0;

for (const task of tasks) {
  if (filter === "done" && !task.done) continue;
  if (filter === "active" && task.done) continue;

  const li = document.createElement("li");
  li.dataset.id = task.id;
  if (task.done) li.className = "done";

  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = task.done;
  box.dataset.action = "complete";
  const title = document.createElement("span");
  title.textContent = task.title;
  label.append(box, " ", title);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.dataset.action = "remove";
  remove.textContent = "Remove";
  remove.setAttribute("aria-label", "Remove " + task.title);

  li.append(label, " ", remove);
  list.append(li);
  count++;
}

  emptyState.hidden = count > 0;
}

function handleSubmit(event) {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  tasks.push({ id: nextId++, title, done: false });
  form.reset();
  titleInput.focus();
  render();
}

function handleListClick(event) {
  const control = event.target.closest("[data-action]");
  if (!control) return;
  const id = Number(control.closest("li").dataset.id);

if (control.dataset.action === "complete") {
  const task = tasks.find(t => t.id === id);
  task.done = !task.done;
  render();
  const checkbox = list.querySelector('li[data-id="' + id + '"] input');
  (checkbox || filterInput).focus();
} else if (control.dataset.action === "remove") {
  tasks = tasks.filter(t => t.id !== id);
  render();
  titleInput.focus();
}}

form.addEventListener("submit", handleSubmit);
list.addEventListener("click", handleListClick);
filterInput.addEventListener("change", render);

render();