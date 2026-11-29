
function addTask() {
    let task = document.getElementById("taskInput").value;
    let subject = document.getElementById("subjectInput").value;
    let date = document.getElementById("dateInput").value;

    if (task === "" || subject === "") {
        alert("Please enter a task and subject!");
        return;
    }

    let li = document.createElement("li");

    li.textContent = task + " - " + subject + " - " + date;

    let completeButton = document.createElement("button");
    completeButton.textContent = "Completed";

    completeButton.onclick = function() {
        li.style.textDecoration = "line-through";
        completeButton.disabled = true;
        updateCount();
    };

    li.appendChild(completeButton);
    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
    document.getElementById("subjectInput").value = "";
    document.getElementById("dateInput").value = "";

    updateCount();
}

function updateCount() {
    let tasks = document.getElementById("taskList").children;
    let remaining = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].style.textDecoration !== "line-through") {
            remaining++;
        }
    }

    document.getElementById("taskCount").textContent =
        "Tasks remaining: " + remaining;
}
