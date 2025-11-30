function addTask() {
    const taskText = document.getElementById("taskInput").value;
    const taskDate = document.getElementById("taskDate").value;

    if (taskText.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <div>
            <strong>${taskText}</strong><br>
            <small>${taskDate ? "⏰ " + taskDate : ""}</small>
        </div>

        <div class="buttons">
            <button class="done-btn" onclick="markDone(this)">Done</button>
            <button class="edit-btn" onclick="editTask(this)">Edit</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("taskDate").value = "";
}

function markDone(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle("completed");
}

function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
}

function editTask(btn) {
    const li = btn.parentElement.parentElement;
    const taskText = li.querySelector("strong").innerText;

    const newTask = prompt("Edit your task:", taskText);

    if (newTask) {
        li.querySelector("strong").innerText = newTask;
    }
}
