export function showMessage(message) {

    document.getElementById("message").textContent = message;

}


export function renderTasks(tasks) {

    const taskList = document.getElementById("taskList");

    const taskCount = document.getElementById("taskCount");


    taskList.innerHTML = "";


    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    });

    taskCount.textContent =
        completedTasks.length + " of " + tasks.length + " completed";




    if (tasks.length === 0) {

        taskList.textContent = "No tasks available.";

        return;
    }




    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }


        const title = document.createElement("span");

        title.className = "task-title";

        title.textContent = task.title;




        const buttons = document.createElement("div");

        buttons.className = "task-buttons";




        const completeButton = document.createElement("button");

        completeButton.className = "complete-btn";

        completeButton.textContent =
            task.completed ? "Undo" : "Complete";

        completeButton.dataset.action = "complete";

        completeButton.dataset.id = task.id;




        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.textContent = "Delete";

        deleteButton.dataset.action = "delete";

        deleteButton.dataset.id = task.id;



      buttons.appendChild(completeButton);

        buttons.appendChild(deleteButton);



        li.appendChild(title);

        li.appendChild(buttons);



        taskList.appendChild(li);

    });

}
