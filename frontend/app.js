const statusEl = document.getElementById("status");
const listEl = document.getElementById("task-list");

async function loadTasks() {
  try {
    const response = await fetch(`${window.API_URL}/api/tasks`);
    if (!response.ok) throw new Error(`API returned ${response.status}`);
    const tasks = await response.json();
    listEl.innerHTML = "";
    tasks.forEach((task) => {
      const item = document.createElement("li");
      item.textContent = task.title;
      if (task.done) item.classList.add("done");
      listEl.appendChild(item);
    });
    statusEl.textContent = `Loaded ${tasks.length} tasks from ${window.API_URL}`;
  } catch (error) {
    // A free Render service can take about a minute to wake up.
    statusEl.textContent =
      "Could not load tasks. If the API was sleeping, wait a minute and refresh.";
    console.error(error);
  }
}

loadTasks();
