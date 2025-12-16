

let tasksList : string[] = [];


const todoInput = document.getElementById("todo-input") as HTMLInputElement;
const addButton = document.getElementById("add-btn") as HTMLButtonElement;
const taskListElement = document.getElementById("task-list") as HTMLOListElement;


// function to add task from input in list

function addTodo() : void {

    const task = todoInput.value;

    tasksList = [
        ...tasksList, task
    ]

    // console.log(task);
    // console.log(tasksList)
    
    displayTasks();
    todoInput.value = "";
    
}

function displayTasks() : void {

    taskListElement.innerHTML = ""

    for(let i in tasksList){
        taskListElement.innerHTML += `<li class="list-group-item">${tasksList[i]}</li>`
    }

    // for(let task of tasksList){
    //     console.log(task)
    // }

}

