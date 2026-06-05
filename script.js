// DOM elements - bahar rakhe (simple)
let taskInput = document.querySelector("#taskInput");
let form = document.querySelector("#taskForm");
let todoList = document.querySelector(".todo-list");
let message = document.querySelector("#emptyMsg");
let errorMsg = document.querySelector("#errorMsg");
let deleteAllBtn = document.querySelector("#deleteAllBtn");

// update message visibility
function updateMessage() {
    if (todoList.children.length > 0) {
        message.style.display = "none";
    } else {
        message.style.display = "flex";
    }
}

// add task function
function addTask(e) {
    e.preventDefault();

    if (!taskInput.value.trim()) {
        errorMsg.classList.add("active");
        setTimeout(function() {
            errorMsg.classList.remove("active");
        }, 5000);
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `<p>${taskInput.value}</p>
                    <div class="action-icons">
                        <i class="fa-solid fa-pen"></i>
                        <i class="fa-solid fa-trash"></i>
                    </div>`;

    // add event listeners to new icons (no onclick)
    let editIcon = li.querySelector(".fa-pen");
    let deleteIcon = li.querySelector(".fa-trash");
    
    editIcon.addEventListener("click", function() {
        editItem(this);
    });
    
    deleteIcon.addEventListener("click", function() {
        deleteItem(this);
    });

    todoList.appendChild(li);
    taskInput.value = "";
    errorMsg.classList.remove("active");
    updateMessage();
}

// delete all items
function deleteAllItems() {
    todoList.innerHTML = "";
    updateMessage();
}

// delete single item
function deleteItem(deleteIcon) {
    deleteIcon.parentElement.parentElement.remove();
    updateMessage();
}

// edit item
function editItem(editIcon) {
    taskInput.value = editIcon.parentElement.previousElementSibling.innerText;
    taskInput.focus();
    editIcon.parentElement.parentElement.remove();
    updateMessage();
}

// event listeners
form.addEventListener("submit", addTask);
deleteAllBtn.addEventListener("click", deleteAllItems);

// initial message state
updateMessage();