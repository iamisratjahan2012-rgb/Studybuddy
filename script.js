
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];

function saveTasks() {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function displayTasks() {
    if (!taskList) return;

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const taskDiv = document.createElement("div");

        taskDiv.className = task.completed
            ? "task-item completed"
            : "task-item";

        taskDiv.innerHTML = `
            <h3>${task.name}</h3>
            <p>Subject: ${task.subject}</p>
            <p>Due date: ${task.date}</p>

            <button class="complete-btn"
                onclick="completeTask(${index})">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button class="delete-btn"
                onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(taskDiv);
    });

    const remaining = tasks.filter(task => !task.completed).length;

    if (taskCount) {
        taskCount.textContent = "Tasks remaining: " + remaining;
    }

    saveTasks();
}

if (taskForm) {
    taskForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("taskInput").value;
        const subject = document.getElementById("subjectInput").value;
        const date = document.getElementById("dateInput").value;

        tasks.push({
            name: name,
            subject: subject,
            date: date,
            completed: false
        });

        taskForm.reset();
        displayTasks();
    });
}

function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

displayTasks();


const scheduleForm = document.getElementById("scheduleForm");
const scheduleList = document.getElementById("scheduleList");

let schedules = JSON.parse(
    localStorage.getItem("studySchedules")
) || [];

function displaySchedules() {
    if (!scheduleList) return;

    scheduleList.innerHTML = "";

    schedules.forEach((session, index) => {
        const div = document.createElement("div");

        div.className = "task-item";

        const heading = document.createElement("h3");
        heading.textContent = session.subject;

        const day = document.createElement("p");
        day.textContent = "Day: " + session.day;

        const time = document.createElement("p");
        time.textContent = "Time: " + session.time;

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";

        remove.addEventListener("click", function() {
            schedules.splice(index, 1);
            saveSchedules();
            displaySchedules();
        });

        div.append(heading, day, time, remove);
        scheduleList.appendChild(div);
    });
}

function saveSchedules() {
    localStorage.setItem(
        "studySchedules",
        JSON.stringify(schedules)
    );
}

if (scheduleForm) {
    scheduleForm.addEventListener("submit", function(event) {
        event.preventDefault();

        schedules.push({
            subject: document.getElementById("scheduleSubject").value,
            day: document.getElementById("scheduleDay").value,
            time: document.getElementById("scheduleTime").value
        });

        saveSchedules();
        scheduleForm.reset();
        displaySchedules();
    });
}

displaySchedules();

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const remaining = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    const totalElement = document.getElementById("totalTasks");
    const completedElement = document.getElementById("completedTasks");
    const remainingElement = document.getElementById("remainingTasks");
    const percentageElement = document.getElementById("progressPercentage");
    const bar = document.getElementById("progressBar");
    const message = document.getElementById("progressMessage");

    if (!totalElement) return;

    totalElement.textContent = total;
    completedElement.textContent = completed;
    remainingElement.textContent = remaining;
    percentageElement.textContent = percentage + "%";
    bar.style.width = percentage + "%";

    if (percentage === 100 && total > 0) {
        message.textContent = "Amazing! You completed all your tasks!";
    } else if (percentage > 0) {
        message.textContent = "Great work! Keep going!";
    } else {
        message.textContent = "Start completing your tasks to see your progress!";
    }
}

updateProgress();
