const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(task => addTaskToUI(task.text, task.completed));
}

// Add task to UI
function addTaskToUI(text, isCompleted = false) {
    const li = document.createElement("li");
    li.innerHTML = `
        <span class="${isCompleted ? "completed" : ""}">${text}</span>
        <button class="delete-btn">Delete</button>
    `;

    // Mark complete on click
    li.addEventListener("click", (e) => {
    if (!e.target.classList.contains("delete-btn")) {
        li.querySelector("span").classList.toggle("completed");
        saveTasks();
    }
    });


    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
    saveTasks();
}

// Save tasks in localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").innerText,
            completed: li.querySelector("span").classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add button click
addBtn.addEventListener("click", () => {
    if (taskInput.value.trim() !== "") {
        addTaskToUI(taskInput.value);
        taskInput.value = "";
    }
});

// Enter key support
taskInput.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

loadTasks();
