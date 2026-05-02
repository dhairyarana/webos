
function openPopup() {
  popup.classList.add("active");
  overlay.classList.add("active");
}

function closePopup() {
  popup.classList.remove("active");
  overlay.classList.remove("active");
}

const taskWin = document.getElementById("taskWindow");


function openTasks(){
  taskWin.style.display = "block";
}


function addTask(){
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  if(text === "") return;

  let tasks = getTasks();

  tasks.push({
    text: text,
    done: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();

  input.value = "";
}


function getTasks(){
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

/* TOGGLE TASK */
function toggleTask(index){
  let tasks = getTasks();
  tasks[index].done = !tasks[index].done;

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}


function deleteTask(index){
  let tasks = getTasks();
  tasks.splice(index, 1);

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}


function renderTasks(){
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let tasks = getTasks();

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.done ? 'completed' : ''}">
        ${task.text}
      </span>
      <div>
        <input type="checkbox" ${task.done ? "checked" : ""} 
          onclick="toggleTask(${index})">
        <button onclick="deleteTask(${index})" 
          style="margin-left:5px;">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
}

window.addEventListener("load", renderTasks);