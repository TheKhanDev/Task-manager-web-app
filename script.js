let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");
let message = document.getElementById("message");
let taskCount = document.getElementById("taskCount");


function addTask(){

    let taskText = taskInput.value.trim();

    if(taskText === ""){
        message.textContent = "Please enter a task";
        return;
    }

    message.textContent = "";

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = taskText;

    let removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";



    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            span.classList.add("completed");
        }
        else{
            span.classList.remove("completed");
        }

        updateCount();
    });



    removeBtn.addEventListener("click", function(){
        li.remove();
        updateCount();
    });



    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(removeBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
}



function updateCount(){

    let tasks = taskList.querySelectorAll("li");
    let remaining = 0;

    tasks.forEach(function(task){

        let checkbox = task.querySelector("input");

        if(!checkbox.checked){
            remaining++;
        }

    });

    taskCount.textContent = remaining;
}



function clearCompleted(){

    let tasks = taskList.querySelectorAll("li");

    tasks.forEach(function(task){

        let checkbox = task.querySelector("input");

        if(checkbox.checked){
            task.remove();
        }

    });

    updateCount();
}