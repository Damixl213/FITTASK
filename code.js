// Helper functions
function getDateKey(d = new Date()) {
    return d.toISOString().slice(0, 10);
}

function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return getDateKey(d);
}

// Initialize app on loadF
window.addEventListener('load', () => {
    // Hide loading spinner
    setTimeout(() => {
        const loader = document.getElementById('loading');
        if (loader) loader.style.display = 'none';
    }, 500);

    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('loggedIn');
    const userName = localStorage.getItem('userName') || localStorage.getItem('userEmail');
    
    if (isLoggedIn && userName) {
        const authLink = document.getElementById('auth-link');
        if (authLink) {
            authLink.innerHTML = `
                <span style="margin-right: 1rem; opacity: 0.8; font-size: 0.9rem;">${userName}</span>
                <button onclick="handleLogout()">Sign Out</button>
            `;
        }
    }

    // Initialize UI
    loadStreak();
    loadStreakPage();
    
    document.querySelectorAll('.feature-card, .testimonial, .post').forEach(el => {
        el.classList.add('fade-in');
    });
    
    onScrollCheck();
});

// Section navigation
window.showSection = function(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Close mobile menu
    const snackbar = document.getElementById('snackbar');
    if (snackbar && snackbar.classList.contains('open')) {
        snackbar.classList.remove('open');
    }

    // Reload streak page if navigating to it
    if (sectionId === 'streak') {
        loadStreakPage();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Scroll animations
function onScrollCheck() {
    const elements = document.querySelectorAll('.feature-card, .testimonial, .post');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', onScrollCheck);

// Mobile menu toggle
window.toggleSnackbar = function() {
    const snackbar = document.getElementById('snackbar');
    if (snackbar) snackbar.classList.toggle('open');
};

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const snackbar = document.getElementById('snackbar');
    if (snackbar && !snackbar.contains(e.target) && snackbar.classList.contains('open')) {
        snackbar.classList.remove('open');
    }
});

// Logout function
window.handleLogout = function() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    window.location.href = 'login.html';
};

// Load streak data
function loadStreak() {
    const streak = parseInt(localStorage.getItem('streak') || '0', 10);
    const last = localStorage.getItem('lastWorkout') || null;
    
    const streakEl = document.getElementById('streak-value');
    const lastEl = document.getElementById('streak-last');
    
    if (streakEl) streakEl.textContent = streak;
    if (lastEl) lastEl.textContent = last ? `Last: ${last}` : 'Not logged yet';
    
    const logBtn = document.getElementById('log-workout-btn');
    if (logBtn) logBtn.onclick = logWorkout;
}

// Log workout function
function logWorkout() {
    const today = getDateKey();
    const yesterday = getYesterdayKey();
    const last = localStorage.getItem('lastWorkout');
    let streak = parseInt(localStorage.getItem('streak') || '0', 10);
    let bestStreak = parseInt(localStorage.getItem('bestStreak') || '0', 10);
    let totalWorkouts = parseInt(localStorage.getItem('totalWorkouts') || '0', 10);
    
    const messageEl = document.getElementById('streak-message');
    const pageMessageEl = document.getElementById('streak-page-message');

    if (last === today) {
        const msg = 'You already logged a workout today — great job!';
        if (messageEl) {
            messageEl.textContent = msg;
            messageEl.style.color = '#ffd166';
        }
        if (pageMessageEl) {
            pageMessageEl.textContent = msg;
            pageMessageEl.style.color = '#ffd166';
        }
        return;
    }

    if (last === yesterday) {
        streak = streak + 1;
        const msg = `🔥 Streak continued! +1 (now ${streak} days)`;
        if (messageEl) messageEl.textContent = msg;
        if (pageMessageEl) pageMessageEl.textContent = msg;
    } else {
        streak = 1;
        const msg = last ? '🔥 Streak reset. Starting again at 1.' : '🔥 First workout logged. Good start!';
        if (messageEl) messageEl.textContent = msg;
        if (pageMessageEl) pageMessageEl.textContent = msg;
    }

    totalWorkouts++;
    if (streak > bestStreak) bestStreak = streak;

    localStorage.setItem('streak', String(streak));
    localStorage.setItem('bestStreak', String(bestStreak));
    localStorage.setItem('totalWorkouts', String(totalWorkouts));
    localStorage.setItem('lastWorkout', today);

    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    history.unshift({ 
        date: today, 
        day: new Date().toLocaleDateString('en-US', { weekday: 'short' }), 
        exercises: [] 
    });
    localStorage.setItem('workoutHistory', JSON.stringify(history.slice(0, 30)));

    loadStreak();
    loadStreakPage();

    const card = document.getElementById('streak-card');
    if (card) {
        card.classList.add('pulse');
        setTimeout(() => card.classList.remove('pulse'), 600);
    }

    triggerFireAnimation();
    
    // ALWAYS show celebration for testing (remove 'true ||' in production)
    if (true || streak >= 3) {
        checkMilestone(streak);
    }

    setTimeout(() => {
        if (messageEl) messageEl.textContent = '';
        if (pageMessageEl) pageMessageEl.textContent = '';
    }, 4000);
}

// Load streak page
function loadStreakPage() {
    const streak = parseInt(localStorage.getItem('streak') || '0', 10);
    const bestStreak = parseInt(localStorage.getItem('bestStreak') || '0', 10);
    const totalWorkouts = parseInt(localStorage.getItem('totalWorkouts') || '0', 10);

    const mainValueEl = document.getElementById('streak-main-value');
    const statCurrentEl = document.getElementById('stat-current');
    const statBestEl = document.getElementById('stat-best');
    const statTotalEl = document.getElementById('stat-total');

    if (mainValueEl) mainValueEl.textContent = streak;
    if (statCurrentEl) statCurrentEl.textContent = streak;
    if (statBestEl) statBestEl.textContent = bestStreak;
    if (statTotalEl) statTotalEl.textContent = totalWorkouts;

    renderCalendar();
    renderWorkoutHistory();

    const logPageBtn = document.getElementById('log-workout-page-btn');
    if (logPageBtn) logPageBtn.onclick = logWorkout;
}

// Select exercise
window.selectExercise = function(exerciseName) {
    const today = getDateKey();
    const last = localStorage.getItem('lastWorkout');
    
    if (last !== today) {
        logWorkout();
    }
    
    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    if (history.length > 0 && history[0].date === today) {
        if (!history[0].exercises) history[0].exercises = [];
        history[0].exercises.push({
            name: exerciseName,
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        });
        localStorage.setItem('workoutHistory', JSON.stringify(history));
    }
    
    const exerciseCards = document.querySelectorAll('.exercise-card');
    exerciseCards.forEach(card => {
        if (card.getAttribute('data-exercise') === exerciseName) {
            card.classList.add('selected');
            setTimeout(() => card.classList.remove('selected'), 1000);
        }
    });
    
    const pageMessageEl = document.getElementById('streak-page-message');
    if (pageMessageEl) {
        pageMessageEl.textContent = `✅ ${exerciseName.replace(/-/g, ' ').toUpperCase()} logged!`;
        pageMessageEl.style.color = '#4ade80';
        setTimeout(() => pageMessageEl.textContent = '', 3000);
    }
    
    renderWorkoutHistory();
    triggerFireAnimation();
};

// Trigger fire animation
function triggerFireAnimation() {
    const fireEmoji = document.getElementById('fire-emoji');
    const mainValue = document.getElementById('streak-main-value');
    
    if (fireEmoji) {
        fireEmoji.style.animation = 'none';
        setTimeout(() => {
            fireEmoji.style.animation = 'fire-dance 1.5s ease-in-out infinite';
        }, 10);
    }
    
    if (mainValue) {
        mainValue.style.animation = 'none';
        setTimeout(() => {
            mainValue.style.animation = 'pulse-glow 2s ease-in-out infinite';
        }, 10);
    }
}

// Render calendar
function renderCalendar() {
    const calendarGrid = document.getElementById('calendar-grid');
    const calendarHeader = document.getElementById('calendar-header');
    if (!calendarGrid) return;

    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    const today = new Date();
    const todayKey = getDateKey(today);
    
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    if (calendarHeader) {
        const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        calendarHeader.innerHTML = dayLabels.map(day => 
            `<div class="calendar-day-label">${day}</div>`
        ).join('');
    }
    
    calendarGrid.innerHTML = '';
    
    const startDay = firstDay.getDay();
    for (let i = 0; i < startDay; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDiv);
    }
    
    const lastWorkout = localStorage.getItem('lastWorkout');
    const currentStreak = parseInt(localStorage.getItem('streak') || '0', 10);
    let streakStartDate = null;
    
    if (lastWorkout && currentStreak > 0) {
        streakStartDate = new Date(lastWorkout);
        streakStartDate.setDate(streakStartDate.getDate() - currentStreak + 1);
    }
    
    for (let day = 1; day <= lastDay.getDate(); day++) {
        const date = new Date(today.getFullYear(), today.getMonth(), day);
        const dateKey = getDateKey(date);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        const isLogged = history.some(w => w.date === dateKey);
        const isToday = dateKey === todayKey;
        const isFuture = date > today;
        const isPast = date < today && !isLogged;
        const isInStreak = streakStartDate && date >= streakStartDate && date <= new Date(lastWorkout);
        
        const dayDiv = document.createElement('div');
        let classes = ['calendar-day'];
        if (isLogged) classes.push('logged');
        if (isToday) classes.push('today');
        if (isFuture) classes.push('future');
        if (isPast && !isFuture) classes.push('missed');
        
        dayDiv.className = classes.join(' ');
        
        const flameEmoji = isInStreak && isLogged ? '<div class="streak-flame">🔥</div>' : '';
        
        dayDiv.innerHTML = `
            ${flameEmoji}
            <div class="day-number">${day}</div>
            <div class="day-name">${dayName}</div>
            <div class="day-status">${isLogged ? '✓' : isFuture ? '' : '○'}</div>
        `;
        
        dayDiv.title = isLogged ? `Workout completed on ${dateKey}` : 
                        isFuture ? 'Future date' :
                        isToday ? 'Log your workout today!' :
                        'Missed workout';
        
        calendarGrid.appendChild(dayDiv);
    }
}

// Render workout history
function renderWorkoutHistory() {
    const workoutList = document.getElementById('workout-list');
    if (!workoutList) return;

    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]');
    
    if (history.length === 0) {
        workoutList.innerHTML = '<p style="text-align: center; opacity: 0.7;">No workouts logged yet. Start your journey today!</p>';
        return;
    }

    workoutList.innerHTML = history.slice(0, 10).map((workout, index) => {
        const exercisesList = workout.exercises && workout.exercises.length > 0
            ? `<div class="workout-exercises">
                ${workout.exercises.map(ex => 
                    `<span class="exercise-tag">${ex.name.replace(/-/g, ' ')}</span>`
                ).join('')}
               </div>`
            : '';
        
        return `
            <div class="workout-item fade-in visible">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span class="workout-date">${workout.date}</span>
                        ${index < 3 ? '<span style="font-size: 1.2rem;">🔥</span>' : ''}
                    </div>
                    ${exercisesList}
                </div>
                <span class="workout-badge">${index === 0 ? '🔥 Latest' : workout.day}</span>
            </div>
        `;
    }).join('');
}

// Check milestone
function checkMilestone(streak) {
    const milestones = [3, 7, 14, 30, 50, 100, 365];

    // FOR TESTING: Remove these 3 lines in production
    showCelebrationModal(streak);
    return;

    // Only show celebration on actual milestones (uncomment for production)
    if (milestones.includes(streak)) {
        setTimeout(() => {
            showCelebrationModal(streak);
        }, 500);
    }
}

// Show celebration modal
function showCelebrationModal(streak) {
    const overlay = document.createElement('div');
    overlay.id = 'celebration-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.95);
        z-index: 9999;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;

    const container = document.createElement('div');
    container.style.cssText = `
        position: relative;
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    `;

    const iframe = document.createElement('iframe');
    iframe.src = `firegraphic_animation.html?days=${streak}`;
    iframe.style.cssText = `
        width: 100%;
        height: 100%;
        border: none;
        background: transparent;
    `;

    const continueBtn = document.createElement('button');
    continueBtn.textContent = 'Continue';
    continueBtn.style.cssText = `
        position: absolute;
        bottom: 5%;
        left: 50%;
        transform: translateX(-50%);
        padding: 1rem 3rem;
        font-size: 1.2rem;
        font-weight: bold;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50px;
        cursor: pointer;
        box-shadow: 0 10px 40px rgba(102, 126, 234, 0.6);
        transition: all 0.3s ease;
        z-index: 10000;
    `;

    continueBtn.onmouseover = () => {
        continueBtn.style.transform = 'translateX(-50%) scale(1.1)';
    };
    continueBtn.onmouseout = () => {
        continueBtn.style.transform = 'translateX(-50%) scale(1)';
    };

    continueBtn.onclick = () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    };

    container.appendChild(iframe);
    container.appendChild(continueBtn);
    overlay.appendChild(container);
    document.body.appendChild(overlay);

    setTimeout(() => overlay.style.opacity = '1', 10);

    // ESC key to close
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                document.removeEventListener('keydown', handleEscape);
            }, 300);
        }
    };
    document.addEventListener('keydown', handleEscape);
}

// Test animation function
window.testAnimation = function() {
    const streak = parseInt(localStorage.getItem('streak') || '7', 10);
    showCelebrationModal(streak);
};

// Reset functions
window.confirmReset = function() {
    const streak = parseInt(localStorage.getItem('streak') || '0', 10);
    const bestStreak = parseInt(localStorage.getItem('bestStreak') || '0', 10);
    const totalWorkouts = parseInt(localStorage.getItem('totalWorkouts') || '0', 10);
    
    document.getElementById('reset-current-streak').textContent = streak;
    document.getElementById('reset-best-streak').textContent = bestStreak;
    document.getElementById('reset-total-workouts').textContent = totalWorkouts;
    
    const modal = document.getElementById('reset-modal');
    if (modal) modal.classList.add('show');
};

window.closeResetModal = function() {
    const modal = document.getElementById('reset-modal');
    if (modal) modal.classList.remove('show');
};

window.resetAllData = function() {
    localStorage.removeItem('streak');
    localStorage.removeItem('bestStreak');
    localStorage.removeItem('totalWorkouts');
    localStorage.removeItem('lastWorkout');
    localStorage.removeItem('workoutHistory');
    
    closeResetModal();
    
    const pageMessageEl = document.getElementById('streak-page-message');
    if (pageMessageEl) {
        pageMessageEl.textContent = '✅ All data has been reset successfully!';
        pageMessageEl.style.color = '#4ade80';
        setTimeout(() => pageMessageEl.textContent = '', 3000);
    }
    
    loadStreak();
    loadStreakPage();
    
    setTimeout(() => {
        alert('🎯 Fresh start! Ready to build a new streak?');
    }, 600);
};

// ESC key handler for all modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const resetModal = document.getElementById('reset-modal');
        if (resetModal && resetModal.classList.contains('show')) {
            closeResetModal();
        }
    }
});