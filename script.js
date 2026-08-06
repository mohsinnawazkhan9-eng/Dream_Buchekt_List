// ================================
// Dream Bucket List - script.js
// ================================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTask = document.getElementById("totalTask");
const completedTask = document.getElementById("completedTask");

const progress = document.getElementById("progress");
const progressText = document.getElementById("progressText");

// Load Data
let tasks = JSON.parse(localStorage.getItem("bucketList")) || [];

showTasks();

// Add Task
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

// Function Add Task

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter your dream!");

        return;

    }

    tasks.push({

        text: text,
        completed: false

    });

    taskInput.value = "";

    saveData();

}

// Show Tasks

function showTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        if (task.completed) {

            li.classList.add("completed");

        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div>

            <button class="action-btn complete-btn"
            onclick="completeTask(${index})">

            ✔️

            </button>

            <button class="action-btn delete-btn"
            onclick="deleteTask(${index})">

            🗑️

            </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateCounter();

}

// Complete Task

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveData();

}

// Delete Task

function deleteTask(index) {

    tasks.splice(index,1);

    saveData();

}

// Save Data

function saveData() {

    localStorage.setItem(

        "bucketList",

        JSON.stringify(tasks)

    );

    showTasks();

}

// Update Counter

function updateCounter() {

    let total = tasks.length;

    let completed = tasks.filter(task => task.completed).length;

    totalTask.innerText = total;

    completedTask.innerText = completed;

    let percent = 0;

    if(total > 0){

        percent = (completed / total) * 100;

    }

    progress.style.width = percent + "%";

    progressText.innerHTML = Math.round(percent) + "% Completed";

}