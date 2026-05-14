const monthYear = document.getElementById("monthYear");
const calendarDates = document.getElementById("calendarDates");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const eventDate = document.getElementById("eventDate");
const eventText = document.getElementById("eventText");
const addEventBtn = document.getElementById("addEventBtn");
const eventList = document.getElementById("eventList");

let currentDate = new Date();

let events = JSON.parse(localStorage.getItem("calendarEvents")) || [];

function renderCalendar() {
    calendarDates.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    monthYear.innerText = `${monthNames[month]} ${year}`;

    for (let i = 0; i < firstDay; i++) {
        const emptyBox = document.createElement("div");
        emptyBox.classList.add("empty");
        calendarDates.appendChild(emptyBox);
    }

    for (let day = 1; day <= totalDays; day++) {
        const dateBox = document.createElement("div");
        dateBox.innerText = day;

        const today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {
            dateBox.classList.add("today");
        }

        const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const hasEvent = events.some(event => event.date === fullDate);

        if (hasEvent) {
            dateBox.classList.add("event-day");
        }

        calendarDates.appendChild(dateBox);
    }
}

function renderEvents() {
    eventList.innerHTML = "";

    if (events.length === 0) {
        eventList.innerHTML = `<li>No upcoming events</li>`;
        return;
    }

    events.sort((a, b) => new Date(a.date) - new Date(b.date));

    events.forEach((event, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
      <div>
        <strong>${event.date}</strong><br>
        ${event.text}
      </div>
      <button class="delete-btn" onclick="deleteEvent(${index})">
        Delete
      </button>
    `;

        eventList.appendChild(li);
    });
}

function addEvent() {
    const dateValue = eventDate.value;
    const textValue = eventText.value.trim();

    if (dateValue === "" || textValue === "") {
        alert("Please fill all fields");
        return;
    }

    events.push({
        date: dateValue,
        text: textValue
    });

    localStorage.setItem("calendarEvents", JSON.stringify(events));

    eventDate.value = "";
    eventText.value = "";

    renderCalendar();
    renderEvents();
}

function deleteEvent(index) {
    events.splice(index, 1);

    localStorage.setItem("calendarEvents", JSON.stringify(events));

    renderCalendar();
    renderEvents();
}

prevBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

addEventBtn.addEventListener("click", addEvent);

renderCalendar();
renderEvents();