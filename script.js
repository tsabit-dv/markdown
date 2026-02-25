let tasks = [];
let selectedColor = "green";

function setColor(color) {
    selectedColor = color;
}

function saveTasks() {
    localStorage.setItem("tasks_engine", JSON.stringify(tasks));
}

function loadTasks() {
    const stored = localStorage.getItem("tasks_engine");
    if (stored) tasks = JSON.parse(stored);
}

function addTask() {
    const title = document.getElementById("taskInput").value.trim();
    const note = document.getElementById("noteInput").value.trim();
    const github = document.getElementById("githubInput").value.trim();

    if (!title) return;

    tasks.push({
        title,
        note,
        github,
        color: selectedColor,
        completed: false,
        expanded: false,
        createdAt: new Date().toISOString()
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("noteInput").value = "";
    document.getElementById("githubInput").value = "";

    saveTasks();
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const now = new Date();
    const isFriday = now.getDay() === 5;

    tasks.forEach((task, index) => {

        const created = new Date(task.createdAt);
        const diffDays = (now - created) / (1000 * 60 * 60 * 24);
        if (diffDays >= 7) task.completed = true;

        const li = document.createElement("li");
        li.style.borderLeft = `6px solid ${task.color}`;

        if (task.completed) li.classList.add("completed");
        if (isFriday && !task.completed) li.classList.add("deadline");

        const header = document.createElement("div");
        header.className = "task-header";

        const titleDiv = document.createElement("div");
        titleDiv.className = "task-title";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            renderTasks();
        };

        const span = document.createElement("span");
        span.textContent = task.title;

        titleDiv.appendChild(checkbox);
        titleDiv.appendChild(span);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.className = "delete-btn";
        deleteBtn.onclick = () => {
            tasks.splice(index,1);
            saveTasks();
            renderTasks();
        };

        header.appendChild(titleDiv);
        header.appendChild(deleteBtn);

        const details = document.createElement("div");
        details.className = "task-details";

        if (task.expanded) {
            details.classList.add("open");
        }

        if (task.note) {
            details.innerHTML += `<p><strong>Catatan:</strong> ${task.note}</p>`;
        }

        if (task.github) {
            details.innerHTML += `<p><strong>GitHub:</strong> <a href="${task.github}" target="_blank">${task.github}</a></p>`;
        }

        header.onclick = (e) => {
            if (e.target.tagName !== "INPUT" && e.target.tagName !== "BUTTON") {
                tasks[index].expanded = !tasks[index].expanded;
                saveTasks();
                renderTasks();
            }
        };

        li.appendChild(header);
        li.appendChild(details);
        list.appendChild(li);
    });

    saveTasks();
}

function updateDateTime() {
    const now = new Date();
    const hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    const bulan = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];

    const format = `${hari[now.getDay()]}, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()} | ${
        String(now.getHours()).padStart(2,'0')
    }:${
        String(now.getMinutes()).padStart(2,'0')
    }:${
        String(now.getSeconds()).padStart(2,'0')
    }`;

    document.getElementById("datetime").textContent = format;

    checkFridayMode();
}

function checkFridayMode() {
    const isFriday = new Date().getDay() === 5;
    document.querySelectorAll("#taskList li").forEach(li => {
        if (isFriday) {
            li.classList.add("deadline");
        } else {
            li.classList.remove("deadline");
        }
    });
}

loadTasks();
renderTasks();
setInterval(updateDateTime, 1000);