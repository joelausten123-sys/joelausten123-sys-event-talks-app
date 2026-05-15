document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const categoryFilter = document.getElementById('category-filter');
    let allTalks = [];

    const eventStartTime = new Date();
    eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

    const talkDuration = 60; // minutes
    const transitionDuration = 10; // minutes
    const lunchDuration = 60; // minutes

    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            populateCategories();
            renderSchedule(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<p>Failed to load schedule. Please try again later.</p>';
        }
    }

    function populateCategories() {
        const categories = new Set();
        allTalks.forEach(talk => {
            talk.category.forEach(cat => categories.add(cat));
        });

        categoryFilter.innerHTML = '<option value="all">All Categories</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat;
            option.textContent = cat;
            categoryFilter.appendChild(option);
        });
    }

    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = '<h2>Event Schedule</h2>';
        let currentTime = new Date(eventStartTime);
        let talkIndex = 0;

        const allScheduleItems = [];

        for (let i = 0; i < allTalks.length; i++) {
            const currentTalk = allTalks[i];

            // Add talk
            const talkStart = new Date(currentTime);
            currentTime.setMinutes(currentTime.getMinutes() + talkDuration);
            const talkEnd = new Date(currentTime);
            allScheduleItems.push({ type: 'talk', item: currentTalk, start: talkStart, end: talkEnd });

            // Add lunch break after the 3rd talk
            if (i === 2) { // After the 3rd talk (index 2)
                const lunchStart = new Date(currentTime);
                currentTime.setMinutes(currentTime.getMinutes() + lunchDuration);
                const lunchEnd = new Date(currentTime);
                allScheduleItems.push({ type: 'break', title: 'Lunch Break', start: lunchStart, end: lunchEnd });
            }

            // Add transition after each talk, unless it's the very last talk
            if (i < allTalks.length - 1) {
                currentTime.setMinutes(currentTime.getMinutes() + transitionDuration);
            }
        }

        // Now render the filtered talks based on the schedule items
        allScheduleItems.forEach(scheduleItem => {
            if (scheduleItem.type === 'talk') {
                if (talksToRender.includes(scheduleItem.item)) {
                    scheduleContainer.appendChild(createTalkElement(scheduleItem.item, scheduleItem.start, scheduleItem.end));
                }
            } else { // It's a break
                scheduleContainer.appendChild(createBreakElement(scheduleItem.title, scheduleItem.start, scheduleItem.end));
            }
        });
    }


    function createTalkElement(talk, startTime, endTime) {
        const talkElement = document.createElement('div');
        talkElement.classList.add('talk');
        talkElement.setAttribute('data-category', talk.category.join(' ').toLowerCase());

        talkElement.innerHTML = `
            <span class="time">${formatTime(startTime)} - ${formatTime(endTime)}</span>
            <h3>${talk.title}</h3>
            <p class="speakers">Speaker(s): ${talk.speakers.join(', ')}</p>
            <p class="description">${talk.description}</p>
            <p>${talk.category.map(cat => `<span class="category">${cat}</span>`).join('')}</p>
        `;
        return talkElement;
    }

    function createBreakElement(title, startTime, endTime) {
        const breakElement = document.createElement('div');
        breakElement.classList.add('break');
        breakElement.innerHTML = `
            <span class="time">${formatTime(startTime)} - ${formatTime(endTime)}</span>
            <h3>${title}</h3>
        `;
        return breakElement;
    }

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    categoryFilter.addEventListener('change', (event) => {
        const selectedCategory = event.target.value;
        if (selectedCategory === 'all') {
            renderSchedule(allTalks);
        } else {
            const filteredTalks = allTalks.filter(talk => 
                talk.category.map(cat => cat.toLowerCase()).includes(selectedCategory.toLowerCase())
            );
            renderSchedule(filteredTalks);
        }
    });

    fetchTalks();
});
