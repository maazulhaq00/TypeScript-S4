var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var tasksList = [];
var todoInput = document.getElementById("todo-input");
var addButton = document.getElementById("add-btn");
var taskListElement = document.getElementById("task-list");
// function to add task from input in list
function addTodo() {
    var task = todoInput.value;
    tasksList = __spreadArray(__spreadArray([], tasksList, true), [
        task
    ], false);
    // console.log(task);
    // console.log(tasksList)
    displayTasks();
    todoInput.value = "";
}
function displayTasks() {
    taskListElement.innerHTML = "";
    for (var i in tasksList) {
        taskListElement.innerHTML += "<li class=\"list-group-item\">".concat(tasksList[i], "</li>");
    }
    // for(let task of tasksList){
    //     console.log(task)
    // }
}
