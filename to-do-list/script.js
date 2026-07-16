// --- Element References ---
const taskInput = document.getElementById('task-input');
const scheduledTimeInput = document.getElementById('scheduled-time-input'); 
const taskList = document.getElementById('task-list');
const statusMessage = document.getElementById('status-message');

// --- Time Constants (in milliseconds) ---
const TWO_MINUTES_MS = 2 * 60 * 1000; 
// Allows completion up to 30 minutes before the deadline
const THIRTY_MINUTES_MS = 30 * 60 * 1000; 
const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

// --- Global State & Initialization ---
let tasks = JSON.parse(localStorage.getItem('strictToDoTasks')) || [];

// Initial setup and cleanup when the page loads
cleanupOldTasks();
renderTasks();

// Start the periodic check for missed deadlines. Runs every 60 seconds (1 minute).
setInterval(checkReminders, 60000); 

// --- Core Helper Functions ---

function saveTasks() {
    localStorage.setItem('strictToDoTasks', JSON.stringify(tasks));
}

function displayStatus(messageText, messageClass) {
    statusMessage.textContent = messageText;
    statusMessage.className = `message-box ${messageClass}`;
    statusMessage.style.display = 'block';

    setTimeout(() => {
        statusMessage.style.display = 'none';
    }, 5000); 
}

function cleanupOldTasks() {
    const now = Date.now();
    
    // Filters out tasks older than 24 hours from their scheduled time
    const newTasks = tasks.filter(task => {
        // Task expires 24 hours AFTER the deadline grace period ends
        const expirationTime = task.scheduledTime + TWO_MINUTES_MS + TWENTY_FOUR_HOURS_MS;
        return expirationTime > now; 
    });

    if (newTasks.length !== tasks.length) {
        tasks = newTasks;
        saveTasks();
    }
}

// --- Task Creation ---

function addTask() {
    const taskText = taskInput.value.trim();
    const timeValue = scheduledTimeInput.value; 

    if (taskText === '' || timeValue === '') {
        displayStatus("Please enter a task and a scheduled time!", 'message-loose');
        return;
    }

    const now = new Date();
    const todayISO = now.toISOString().substring(0, 10); 
    let scheduledDateTime = new Date(`${todayISO}T${timeValue}:00`);
    
    // Automatic scheduling for tomorrow if time has passed today
    if (scheduledDateTime.getTime() < now.getTime()) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowISO = tomorrow.toISOString().substring(0, 10);
        scheduledDateTime = new Date(`${tomorrowISO}T${timeValue}:00`);
        
        displayStatus(`Time ${timeValue} has passed today. Task scheduled for tomorrow!`, 'message-loose');
    }

    const scheduledTimestamp = scheduledDateTime.getTime();

    const newTask = {
        id: Date.now(),
        text: taskText,
        scheduledTime: scheduledTimestamp,
        done: false,
        reminded: false, 
        outcome: null     
    };

    tasks.push(newTask);
    
    // Sort tasks by time when adding a new one
    tasks.sort((a, b) => a.scheduledTime - b.scheduledTime);
    
    saveTasks();
    
    const dateDisplay = scheduledDateTime.toLocaleDateString('en-US', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    const timeDisplay = scheduledDateTime.toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', hour12: true
    });
    
    if (!statusMessage.textContent.includes("tomorrow")) {
        displayStatus(`Task added for ${dateDisplay} at ${timeDisplay}!`, 'message-done');
    }
    
    renderTasks();
    
    taskInput.value = '';
    scheduledTimeInput.value = ''; 
}

// --- Task Editing ---

function editTask(taskId) {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const currentTask = tasks[taskIndex];
    
    const newText = prompt("Edit Task:", currentTask.text);
    
    if (newText !== null && newText.trim() !== "") {
        currentTask.text = newText.trim();

        const scheduledDate = new Date(currentTask.scheduledTime);
        const defaultTime = scheduledDate.toTimeString().substring(0, 5); 

        const newTimeStr = prompt("Edit Scheduled Time (HH:MM):", defaultTime);

        if (newTimeStr !== null && newTimeStr.match(/^\d{2}:\d{2}$/)) {
            const existingDate = scheduledDate.toISOString().substring(0, 10); 
            const newDateTimeString = `${existingDate}T${newTimeStr}:00`;
            const newTimestamp = new Date(newDateTimeString).getTime();

            if (newTimestamp > Date.now()) {
                currentTask.scheduledTime = newTimestamp;
                currentTask.done = false;
                currentTask.reminded = false;
                currentTask.outcome = null;
                displayStatus("Task time updated. New deadline set!", 'message-done');
            } else {
                displayStatus("New time cannot be in the past. Task text saved.", 'message-loose');
            }
        } else if (newTimeStr === null || newTimeStr.trim() === "") {
             displayStatus("Task text saved. Time unchanged.", 'message-done');
        } else {
             displayStatus("Invalid time format. Task text saved. Time unchanged.", 'message-loose');
        }

        tasks.sort((a, b) => a.scheduledTime - b.scheduledTime); 
        saveTasks();
        renderTasks();
    } else if (newText !== null && newText.trim() === "") {
        displayStatus("Task text cannot be empty. No changes saved.", 'message-loose');
    }
}

// --- Task Deletion ---

function deleteTask(taskId) {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== taskId);
    
    if (tasks.length < initialLength) {
        saveTasks();
        renderTasks();
        displayStatus("Task deleted successfully!", 'message-loose');
    }
}

// --- Automatic Deadline Check ---

function checkReminders() {
    cleanupOldTasks(); 
    
    const now = Date.now();
    let needsUpdate = false;

    tasks.forEach(task => {
        if (!task.done && !task.reminded) {
            
            // The absolute end of the completion window
            const completionWindowEnd = task.scheduledTime + TWO_MINUTES_MS; 
            
            if (now > completionWindowEnd) {
                
                if (document.visibilityState === 'visible') {
                    displayStatus("LOOSE! Work Not Done ⚠️ (Missed the deadline)", "message-loose");
                }

                task.done = true;
                task.reminded = true;
                task.outcome = "Missed Deadline";
                needsUpdate = true;
            }
        }
    });

    if (needsUpdate) {
        saveTasks();
        renderTasks();
    }
}

// --- Manual Completion Check (The corrected logic for "Done") ---

function markAsDone(taskId, scheduledTime) {
    const completionTime = Date.now();
    
    // START: Completion window starts 30 minutes BEFORE the scheduled time. (FIX)
    const completionWindowStart = scheduledTime - THIRTY_MINUTES_MS; 
    
    // END: Completion window ends 2 minutes AFTER the scheduled time.
    const completionWindowEnd = scheduledTime + TWO_MINUTES_MS; 

    let messageText = "";
    let messageClass = "";
    let taskOutcome = "";

    if (completionTime >= completionWindowStart && completionTime <= completionWindowEnd) {
        messageText = "WORK DONE! 🎉 (Completed On Time)";
        messageClass = "message-done";
        taskOutcome = "Completed On Time";
    } else if (completionTime < completionWindowStart) {
         messageText = `LOOSE! Work Not Done ⚠️ (Too early. Click within 30 min of deadline.)`;
         messageClass = "message-loose";
         taskOutcome = "Completed Too Early";
    } else {
        messageText = "LOOSE! Work Not Done ⚠️ (Too late to click Done)";
        messageClass = "message-loose";
        taskOutcome = "Completed Late";
    }

    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex !== -1) {
        tasks[taskIndex].done = true;
        tasks[taskIndex].reminded = true;
        tasks[taskIndex].outcome = taskOutcome;
        saveTasks();
        renderTasks();
    }

    displayStatus(messageText, messageClass);
}

// --- Rendering Tasks to the UI ---

function renderTasks() {
    taskList.innerHTML = ''; 

    tasks.forEach(task => {
        const li = document.createElement('li');
        
        const scheduledDate = new Date(task.scheduledTime);
        const dateString = scheduledDate.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric'
        });
        const timeString = scheduledDate.toLocaleTimeString('en-US', {
            hour: '2-digit', minute: '2-digit', hour12: true
        });

        const taskInfo = document.createElement('div');
        taskInfo.className = 'task-info';
        taskInfo.innerHTML = `
            <strong>${task.text}</strong>
            <span class="scheduled-time">Due: ${dateString} at ${timeString}</span>
        `;
        li.appendChild(taskInfo);

        const actionContainer = document.createElement('div');
        actionContainer.className = 'action-container';


        if (!task.done) {
            
            // Done Button
            const doneButton = document.createElement('button');
            doneButton.textContent = 'Done';
            doneButton.className = 'done-btn';
            doneButton.onclick = () => markAsDone(task.id, task.scheduledTime);
            actionContainer.appendChild(doneButton);

            // Edit Button
            const editButton = document.createElement('button');
            editButton.textContent = 'Edit';
            editButton.className = 'edit-btn';
            editButton.onclick = () => editTask(task.id);
            actionContainer.appendChild(editButton);

            // Delete Button
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'delete-btn';
            deleteButton.onclick = () => deleteTask(task.id);
            actionContainer.appendChild(deleteButton);
        
        } else {
            // --- Processed Task Status and Delete Button ---
            li.classList.add('completed');
            
            let outcomeMessage = '';
            
            if (task.outcome === "Missed Deadline" || task.outcome === "Completed Late" || task.outcome === "Completed Too Early") {
                outcomeMessage = `MISSED! (${task.outcome})`;
                li.style.borderLeftColor = '#dc3545'; 
                li.style.backgroundColor = '#f8d7da'; 
                
            } else {
                 outcomeMessage = 'WORK DONE! (On Time)';
                 li.style.borderLeftColor = '#28a745'; 
                 li.style.backgroundColor = '#d4edda'; 
            }
            
            // Outcome Span
            const outcomeSpan = document.createElement('span');
            outcomeSpan.style.fontStyle = 'italic';
            outcomeSpan.style.marginRight = '10px';
            outcomeSpan.textContent = outcomeMessage;
            actionContainer.appendChild(outcomeSpan);
            
            // Delete Button
            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.className = 'delete-btn';
            deleteButton.onclick = () => deleteTask(task.id);
            actionContainer.appendChild(deleteButton);
        }

        li.appendChild(actionContainer);
        taskList.appendChild(li);
    });
}