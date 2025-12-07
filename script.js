document.addEventListener('DOMContentLoaded', function() {
    
    // Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // ----------------------------------------------------------------------
    // Helper function to update Local Storage
    // ----------------------------------------------------------------------
    function saveTasks(tasksArray) {
        // Serializes the array to a JSON string and saves it to Local Storage
        localStorage.setItem('tasks', JSON.stringify(tasksArray));
    }

    // ----------------------------------------------------------------------
    // Core function to create and add a task to the DOM and optionally save it
    // The 'save' parameter prevents double-saving when loading from storage.
    // ----------------------------------------------------------------------
    function addTask(taskText, save = true) {
        
        // Check if taskText is empty (only required when called directly by user input)
        if (save && taskText === "") {
            alert("Please enter a task.");
            return; 
        }
        
        // --- Task Creation ---

        // Create new li element
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        // Create the remove button
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add('remove-btn'); 

        // Assign an onclick event to the remove button
        removeButton.onclick = function() {
            // Remove the item from the DOM
            taskList.removeChild(listItem);
            
            // Implement Task Removal with Local Storage Update
            let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            
            // Find the index of the task to be removed
            const taskIndex = storedTasks.indexOf(taskText);
            
            if (taskIndex > -1) {
                // Remove the task from the array
                storedTasks.splice(taskIndex, 1); 
                
                // Save the updated array back to Local Storage
                saveTasks(storedTasks);
            }
        };

        // Append the remove button to the li element
        listItem.appendChild(removeButton);

        // Append the li to the taskList
        taskList.appendChild(listItem);

        // ----------------------------------------------------------------------
        // Update Task Addition Functionality (Local Storage saving logic)
        // ----------------------------------------------------------------------
        if (save) {
            let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            
            // Update the tasks array and save it back to Local Storage
            storedTasks.push(taskText);
            saveTasks(storedTasks);
            
            // Clear the input only if the function was called by user interaction
            taskInput.value = '';
        }
    }

    // ----------------------------------------------------------------------
    // Code for Loading Tasks from Local Storage
    // ----------------------------------------------------------------------
    function loadTasks() {
        // Retrieve stored tasks, defaulting to an empty array if none are found
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        
        // Populate the task list on the page
        // 'false' indicates not to save again to Local Storage, preventing recursion
        storedTasks.forEach(taskText => addTask(taskText, false)); 
    }

    // --- Invoking Load Function and Event Listeners ---
    
    // Load tasks from Local Storage when the page finishes loading
    loadTasks(); 

    // 1. Click event for the Add button
    addButton.addEventListener('click', function() {
        // Pass the input value to addTask, setting save=true (default behavior)
        addTask(taskInput.value.trim());
    });

    // 2. Keypress event for the input field (for Enter key)
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            // Pass the input value to addTask
            addTask(taskInput.value.trim());
        }
    });
});