// DOM Elements
const habitForm = document.getElementById('habitForm');
const habitInput = document.getElementById('habitInput');
const habitList = document.getElementById('habitList');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

// Application State (Load from LocalStorage or default to empty array)
let habits = JSON.parse(localStorage.getItem('habits')) || [];

// Event Listeners
habitForm.addEventListener('submit', addHabit);
document.addEventListener('DOMContentLoaded', renderHabits);

// Add Habit Function
function addHabit(e) {
    e.preventDefault();
    const habitText = habitInput.value.trim();
    
    if (habitText === '') return;

    const newHabit = {
        id: Date.now(),
        name: habitText,
        completed: false
    };

    habits.push(newHabit);
    saveAndVisualise();
    habitInput.value = '';
}

// Toggle Habit Completion Status
function toggleHabit(id) {
    habits = habits.map(habit => {
        if (habit.id === id) {
            return { ...habit, completed: !habit.completed };
        }
        return habit;
    });
    saveAndVisualise();
}

// Delete Habit Function
function deleteHabit(id) {
    habits = habits.filter(habit => habit.id !== id);
    saveAndVisualise();
}

// Update UI Progress Bar
function updateProgress() {
    if (habits.length === 0) {
        progressBar.style.width = '0%';
        progressText.innerText = '0% Completed Today';
        return;
    }

    const completedCount = habits.filter(h => h.completed).length;
    const percentage = Math.round((completedCount / habits.length) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.innerText = `${percentage}% Completed Today`;
}

// Save to Local Storage and Re-render Entire State
function saveAndVisualise() {
    localStorage.setItem('habits', JSON.stringify(habits));
    renderHabits();
}

// Render UI Elements based on current state
function renderHabits() {
    habitList.innerHTML = '';

    habits.forEach(habit => {
        const li = document.createElement('li');
        li.className = `habit-item ${habit.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="habit-left" onclick="toggleHabit(${habit.id})">
                <div class="habit-checkbox"></div>
                <span class="habit-name">${escapeHTML(habit.name)}</span>
            </div>
            <button class="delete-btn" onclick="deleteHabit(${habit.id})">×</button>
        `;
        
        habitList.appendChild(li);
    });

    updateProgress();
}

// Security Helper to avoid XSS issues when rendering text inputs directly
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}
