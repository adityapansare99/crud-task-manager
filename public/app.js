// ============================================
// TaskFlow - CRUD App Logic
// ============================================

const API_URL = '/api/tasks';

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const editTaskId = document.getElementById('editTaskId');
const editTitle = document.getElementById('editTitle');
const editDescription = document.getElementById('editDescription');
const modalClose = document.getElementById('modalClose');
const btnCancel = document.getElementById('btnCancel');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const doneCount = document.getElementById('doneCount');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';
let tasks = [];

// ==================== API Functions ====================

async function fetchTasks() {
  const res = await fetch(API_URL);
  tasks = await res.json();
  renderTasks();
  updateStats();
}

async function createTask(title, description) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description })
  });
  const newTask = await res.json();
  tasks.push(newTask);
  renderTasks();
  updateStats();
}

async function updateTask(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const updated = await res.json();
  const index = tasks.findIndex(t => t.id === id);
  if (index !== -1) tasks[index] = updated;
  renderTasks();
  updateStats();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
  updateStats();
}

// ==================== Render Functions ====================

function renderTasks() {
  const filtered = tasks.filter(task => {
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filtered.length === 0) {
    taskList.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }

  emptyState.style.display = 'none';
  taskList.innerHTML = filtered.map(task => `
    <div class="task-card ${task.completed ? 'completed' : ''}" id="task-${task.id}">
      <input type="checkbox" class="task-checkbox" 
        ${task.completed ? 'checked' : ''} 
        onchange="toggleTask('${task.id}', this.checked)">
      <div class="task-content">
        <div class="task-title">${escapeHtml(task.title)}</div>
        ${task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : ''}
        <div class="task-date">${formatDate(task.createdAt)}</div>
      </div>
      <div class="task-actions">
        <button class="btn-action edit" onclick="openEditModal('${task.id}')" title="Edit">✏️</button>
        <button class="btn-action delete" onclick="handleDelete('${task.id}')" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function updateStats() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const active = total - done;
  totalCount.textContent = total;
  activeCount.textContent = active;
  doneCount.textContent = done;
}

// ==================== Event Handlers ====================

// Add Task
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = taskTitle.value.trim();
  const description = taskDescription.value.trim();
  if (!title) return;

  await createTask(title, description);
  taskTitle.value = '';
  taskDescription.value = '';
  taskTitle.focus();
});

// Toggle Complete
async function toggleTask(id, completed) {
  await updateTask(id, { completed });
}

// Delete Task
async function handleDelete(id) {
  if (confirm('Delete this task?')) {
    await deleteTask(id);
  }
}

// Edit Modal
function openEditModal(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  editTaskId.value = task.id;
  editTitle.value = task.title;
  editDescription.value = task.description || '';
  editModal.style.display = 'flex';
  editTitle.focus();
}

function closeEditModal() {
  editModal.style.display = 'none';
}

modalClose.addEventListener('click', closeEditModal);
btnCancel.addEventListener('click', closeEditModal);

editModal.addEventListener('click', (e) => {
  if (e.target === editModal) closeEditModal();
});

editForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = editTaskId.value;
  const title = editTitle.value.trim();
  const description = editDescription.value.trim();
  if (!title) return;

  await updateTask(id, { title, description });
  closeEditModal();
});

// Filter Tabs
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// Keyboard shortcut: Escape to close modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeEditModal();
});

// ==================== Utilities ====================

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// ==================== Init ====================
fetchTasks();
