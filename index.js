let root = document.getElementById("unordered_List");
let intput = document.getElementById("input");
let alert = document.getElementById("alert");

let tasks = JSON.parse(localStorage.getItem("taskss")) || [];

function html_Maker(each){
  let titelid = "title" + each.id;
  let checbxid = "checkbox" + each.id;
  let headingid = "heading" + each.id;
  
  let heading = document.createElement("li");
  heading.classList.add("task-item");
  heading.id = headingid;
  root.appendChild(heading);

  let checbx = document.createElement("input");
  checbx.id = checbxid;
  checbx.type = "checkbox";
  if(each.ischeckedd){
    checbx.checked = true;
  }
  checbx.onclick = function(){
    toggler(checbxid, titelid, each.id);
  };
  heading.appendChild(checbx);
  
  let labl = document.createElement("label");
  labl.id = titelid;
  if(each.ischeckedd){
    labl.style.textDecoration = "line-through";
    labl.style.opacity = "0.4";
  }
  labl.htmlFor = checbxid;
  labl.textContent = each.name;
  heading.appendChild(labl);
  
  let trashbut = document.createElement("button");
  trashbut.className = "trash-btn";
  trashbut.innerHTML = "&times;";
  trashbut.onclick = function (){
    trashfun(headingid);
  }
  heading.appendChild(trashbut);
}

for(let each of tasks){
  html_Maker(each);
}

function add(){
  let taskValue = intput.value.trim();

  if(taskValue === ""){
    alert.textContent = "Please enter a task.";
    return;
  }
  
  for(let each of tasks){
    if (each.name.toLowerCase() === taskValue.toLowerCase()){
      alert.textContent = "This task already exists.";
      return;
    }
  }

  let unique = Date.now();
  let tas = {
    id: unique,
    ischeckedd: false,
    name: taskValue
  }
  
  html_Maker(tas);
  tasks.push(tas);
  alert.textContent = "";
  intput.value = "";
}

function toggler(checkboxid, titleid, todoid){
  let checid = document.getElementById(checkboxid);
  let titelid = document.getElementById(titleid);
  
  if(checid.checked === true){
    titelid.style.textDecoration = "line-through";
    titelid.style.opacity = "0.4";
  } else {
    titelid.style.textDecoration = "none";
    titelid.style.opacity = "1";
  }

  for(let each of tasks){
    if(each.id === todoid){
      each.ischeckedd = checid.checked;
    }
  }
}

function trashfun(todo){
  let deleter = document.getElementById(todo);
  root.removeChild(deleter);
  
  let deletesub2 = parseInt(deleter.id.replace("heading", ""));
  tasks = tasks.filter(each => each.id !== deletesub2);
  save();
}

function save(){
  let taskinbrowserstorage = JSON.stringify(tasks);
  localStorage.setItem("taskss", taskinbrowserstorage);
}