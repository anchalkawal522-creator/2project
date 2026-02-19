function tasks(){

  let input = document.getElementById("task");
  let list = document.getElementById("tasklist");

  let task = input.value.trim();

  if(task === ""){
    alert("Enter your task");
    return;
  }

  let li = document.createElement("li");
  li.innerText = task;

  let dltBtn = document.createElement("span");
  dltBtn.innerText = "Delete";
  dltBtn.className = "delete";

  dltBtn.onclick = function(){
    li.remove();
  };
  li.appendChild(dltBtn);
  list.appendChild(li);

  input.value = "";
}