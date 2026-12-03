console.log("Main JS is working!");


import { getTasks } from "./api.js";

import { renderTasks, showMessage } from "./ui.js";



let tasks = [];



async function loadTasks() {

    showMessage("Loading tasks...");

    try {

        tasks = await getTasks();

        showMessage("");

        renderTasks(tasks);

    }

    catch (error) {

        showMessage("Unable to load tasks. Please try again.");

        console.log(error);

    }

}


function addTask(title) {

    const newTask = {

        id: Date.now(),

        title: title,

        completed: false

    };

    tasks.unshift(newTask);

    renderTasks(tasks);

}




const taskForm = document.getElementById("taskForm");

const taskInput = document.getElementById("taskInput");


taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();


    

    if (title === "") {

        showMessage("Please enter a task!");

        return;

    }


    addTask(title);

    showMessage("");

    taskInput.value = "";

});



const taskList = document.getElementById("taskList");


taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !taskList.contains(button)) {
        return;
    }

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;


    

    if (action === "complete") {

        tasks = tasks.map(function(task) {

            if (task.id === taskId) {

                return {
                    ...task,
                    completed: !task.completed
                };

            }

            return task;

        });

    }



    else if (action === "delete") {

        tasks = tasks.filter(function(task) {

            return task.id !== taskId;

        });

    }




    renderTasks(tasks);

});



loadTasks();
