const form = document.getElementById('checkInForm');
const nameInput = document.getElementById('attendeeName');
const teamSelect = document.getElementById('teamSelect');


// Load counts and attendee list from localStorage
let count = parseInt(localStorage.getItem('totalCount')) || 0;
const maxCount = 50;
let waterCount = parseInt(localStorage.getItem('waterCount')) || 0;
let zeroCount = parseInt(localStorage.getItem('zeroCount')) || 0;
let powerCount = parseInt(localStorage.getItem('powerCount')) || 0;
let attendeeList = JSON.parse(localStorage.getItem('attendeeList') || '[]');

// Initialize UI with saved values
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('attendeeCount').textContent = count;
    document.getElementById('waterCount').textContent = waterCount;
    document.getElementById('zeroCount').textContent = zeroCount;
    document.getElementById('powerCount').textContent = powerCount;
    const percentage = Math.round((count / maxCount) * 100);
    document.getElementById('progressBar').style.width = percentage + "%";
    document.getElementById('progressPercent').textContent = percentage + "%";
    renderAttendeeList();
});

function renderAttendeeList() {
    const attendeeListEl = document.getElementById('attendeeList');
    attendeeListEl.innerHTML = '';
    attendeeList.forEach(function(att) {
        let emoji = '';
        if (att.team === 'water') emoji = '🌊';
        else if (att.team === 'zero') emoji = '🌿';
        else if (att.team === 'power') emoji = '⚡';
        attendeeListEl.innerHTML += `<li>${emoji} <span class="name">${att.name}</span> <span class="team">${att.teamName}</span></li>`;
    });
}

form.addEventListener('submit', function(event){
    event.preventDefault();

    const name = nameInput.value;
    const team = teamSelect.value;
    const teamName = teamSelect.selectedOptions[0].text;

    // Increment total attendee count
    count++;
    // Update total attendee count display
    const attendeeCountEl = document.getElementById('attendeeCount');
    attendeeCountEl.textContent = count;

    // Update progress bar
    const percentage = Math.round((count / maxCount) * 100);
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = percentage + "%";
    // Update percentage below bar
    const progressPercent = document.getElementById('progressPercent');
    progressPercent.textContent = percentage + "%";

    // Update team counter and localStorage
    if (team === 'water') {
        waterCount++;
        document.getElementById('waterCount').textContent = waterCount;
        localStorage.setItem('waterCount', waterCount);
    } else if (team === 'zero') {
        zeroCount++;
        document.getElementById('zeroCount').textContent = zeroCount;
        localStorage.setItem('zeroCount', zeroCount);
    } else if (team === 'power') {
        powerCount++;
        document.getElementById('powerCount').textContent = powerCount;
        localStorage.setItem('powerCount', powerCount);
    }

    // Save total count
    localStorage.setItem('totalCount', count);

    // Add attendee to list and save
    attendeeList.push({ name, team, teamName });
    localStorage.setItem('attendeeList', JSON.stringify(attendeeList));
    renderAttendeeList();

    // Show personalized greeting message with team emoji
    const greeting = document.getElementById('greeting');
    let teamEmoji = '';
    if (team === 'water') teamEmoji = '🌊';
    else if (team === 'zero') teamEmoji = '🌿';
    else if (team === 'power') teamEmoji = '⚡';
    greeting.innerHTML = `${teamEmoji} Welcome, <strong>${name}</strong> from <strong>${teamName}</strong>!`;
    greeting.style.display = 'block';

    // Celebration feature
    if (count === maxCount) {
        let winningTeam = '';
        let winningEmoji = '';
        let winningName = '';
        if (waterCount >= zeroCount && waterCount >= powerCount) {
            winningTeam = 'water';
            winningEmoji = '🌊';
            winningName = 'Team Water Wise';
        } else if (zeroCount >= waterCount && zeroCount >= powerCount) {
            winningTeam = 'zero';
            winningEmoji = '🌿';
            winningName = 'Team Net Zero';
        } else {
            winningTeam = 'power';
            winningEmoji = '⚡';
            winningName = 'Team Renewables';
        }
        const celebration = document.getElementById('celebration');
        celebration.innerHTML = `🎉 <strong>Check-in goal reached!</strong> <br> ${winningEmoji} <span style="color:#0071c5">${winningName}</span> has the most attendees!`;
        celebration.style.display = 'block';
    }

    form.reset();
});