// Target tracking nodes from the window document DOM tree
const modalOverlay = document.getElementById('modal-overlay');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const submitTaskBtn = document.getElementById('submit-task-btn');
const taskContainer = document.getElementById('task-container');

let taskCounter = 0;

// 1. Reveal hidden window element view wrapper
openModalBtn.addEventListener("click", function() {
    modalOverlay.style.display = 'flex';
});

// 2. Hide visual workflow block element viewport component interface
closeModalBtn.addEventListener("click", function() {
    modalOverlay.style.display = 'none';
});

// 3. Collect form values and pass payload configurations onward
submitTaskBtn.addEventListener("click", function() {
    const taskNameInput = document.getElementById('task-name');
    
    const taskData = {
        task: taskNameInput.value,
        days: document.getElementById('task-days').value,
        hours: document.getElementById('task-hours').value,
        minutes: document.getElementById('task-minutes').value,
        seconds: document.getElementById('task-seconds').value
    };

    // Assert that the identifier label string content is valid
    if (!taskData.task.trim()) {
        alert("Please enter a task name!");
        return;
    }

    // Pipeline communication array to Python runtime engine destination endpoint URL
    fetch('/add_task', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    })
    .then(response => response.json()) // Fixed: execute the extraction method cleanly
    .then(data => {
        console.log("Response From Python Backend: ", data);
        
        // Remove 'No tasks found' text node block if it matches target scope parameters
        const noTasksMsg = document.querySelector('.no-tasks');
        if (noTasksMsg) {
            noTasksMsg.remove();
        }

        taskCounter++;

        // Construct a dynamic HTML string using evaluation block syntax wrapped in backticks (`)
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.innerHTML = `
            <h4>Task #${taskCounter}: ${data.task}</h4>
            <p><strong>Created:</strong> ${data.created_at}</p>
            <p><strong>Deadline:</strong> ${data.deadline_at}</p>
        `;

        // Append card module container block directly to active workspace panel node
        taskContainer.appendChild(taskCard);

        // Reset elements back to default metrics configuration properties 
        taskNameInput.value = '';
        document.getElementById('task-days').value = 0;
        document.getElementById('task-hours').value = 0;
        document.getElementById('task-minutes').value = 0;
        document.getElementById('task-seconds').value = 0;

        // Hide overlay block seamlessly
        modalOverlay.style.display = 'none';
    })
    .catch(error => {
        console.log("Something went wrong: ", error);
    });
});