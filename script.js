let todos = [];
getTodo();
renderTodo();
function addTodo(){
    let input = document.getElementById("taskInput");
    let task = input.value;
    if(task==""){
        alert("Enter Task");
        return;
    }
    let obj = {
        name: task,
        completed: false
    };

    todos.push(obj);

    saveTodo();

    renderTodo();

    input.value="";
}

function renderTodo(){

    let list = document.getElementById("todoList");

    list.innerHTML="";

    for(let i=0;i<todos.length;i++){

        createTodo(i);

    }

}

function createTodo(index){

    let list=document.getElementById("todoList");

    let li=document.createElement("li");

    let check=document.createElement("input");
    check.type="checkbox";
    check.checked=todos[index].completed;
    check.onclick=function(){
        toggleCheckBox(index);
    };

    let text=document.createElement("span");
    text.innerText=todos[index].name;

    if(todos[index].completed){
        text.className="completed";
    }

    let edit=document.createElement("button");
    edit.innerText="Edit";
    edit.onclick=function(){
        editItem(index);
    };

    let del=document.createElement("button");
    del.innerText="Delete";
    del.onclick=function(){
        deleteItem(index);
    };

    li.appendChild(check);
    li.appendChild(text);
    li.appendChild(edit);
    li.appendChild(del);

    list.appendChild(li);
}

function deleteItem(index){

    todos.splice(index,1);

    saveTodo();

    renderTodo();

}

function editItem(index){

    let newTask=prompt("Edit Task");

    if(newTask==""){
        return;
    }

    if(newTask!=null){

        todos[index].name=newTask;

        saveTodo();

        renderTodo();

    }

}

function toggleCheckBox(index){

    if(todos[index].completed==true){

        todos[index].completed=false;

    }
    else{

        todos[index].completed=true;

    }

    saveTodo();

    renderTodo();

}

function saveTodo(){

    localStorage.setItem("todos",JSON.stringify(todos));

}

function getTodo(){

    let data=localStorage.getItem("todos");

    if(data!=null){

        todos=JSON.parse(data);

    }

}