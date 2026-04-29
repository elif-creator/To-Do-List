function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value;
  
    if(taskText === "") return;
  
    let li = document.createElement("li");
    li.textContent = taskText;
  
    li.onclick = function() {
      li.classList.toggle("done");
    }
  
    let btn = document.createElement("button");
    btn.textContent = "Sil";
    btn.onclick = function() {
      li.remove();
    }
  
    li.appendChild(btn);
    document.getElementById("taskList").appendChild(li);
  
    input.value = "";
  }
