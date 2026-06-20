let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

function addTask(){

let input = document.getElementById("taskInput");

let taskText = input.value.trim();

if(taskText === ""){
alert("Please enter a task");
return;
}

tasks.push({
text: taskText,
completed: false
});

input.value = "";

saveTasks();
displayTasks();
}

function displayTasks(){

let taskList =
document.getElementById("taskList");

taskList.innerHTML = "";

tasks.forEach((task,index)=>{

let li =
document.createElement("li");

let span =
document.createElement("span");

span.innerText = task.text;

if(task.completed){
span.classList.add("completed");
}

span.onclick = function(){

tasks[index].completed =
!tasks[index].completed;

saveTasks();
displayTasks();
};

let deleteBtn =
document.createElement("button");

deleteBtn.innerText = "Delete";

deleteBtn.onclick = function(){

tasks.splice(index,1);

saveTasks();
displayTasks();
};

li.appendChild(span);
li.appendChild(deleteBtn);

taskList.appendChild(li);
});

document.getElementById("count")
.innerText = tasks.length;
}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}