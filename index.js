
const hero = document.querySelector(".hero");
const slideCount = document.getElementById("slideCount");
const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");

const images = [
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1800&q=85",
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1800&q=85"
];

let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + images.length) % images.length;

  hero.style.backgroundImage = `url("${images[currentSlide]}")`;

  slideCount.textContent =
    `0${currentSlide + 1} / 0${images.length}`;
}

nextBtn.addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

// Automatically change banner every 3 seconds
setInterval(() => {
  showSlide(currentSlide + 1);
}, 3000);

// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const appointmentForm = document.getElementById("appointmentForm");
const dateInput = document.getElementById("appointmentDate");
const formMessage = document.getElementById("formMessage");

// Do not allow dates in the past
const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;

appointmentForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const department = document.getElementById("department").value;
  const date = dateInput.value;

  if (name.length < 2) {
    formMessage.textContent = "Please enter your full name.";
    return;
  }

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    formMessage.textContent =
      "Please enter a valid 10-digit Indian mobile number.";
    return;
  }

  if (!department || !date || date < localToday) {
    formMessage.textContent =
      "Please select a valid department and appointment date.";
    return;
  }

  formMessage.textContent =
    "Demo request validated! No booking has been saved or confirmed.";
});

const appointments = [
  {
    id: 1,
    name: "Aarav Singh",
    department: "Cardiology",
    date: "2026-11-05",
    status: "Pending"
  },
  {
    id: 2,
    name: "Priya Gupta",
    department: "General Medicine",
    date: "2026-11-06",
    status: "Approved"
  },
  {
    id: 3,
    name: "Rohan Verma",
    department: "Neurology",
    date: "2026-11-07",
    status: "Pending"
  }
];

const rows = document.getElementById("appointmentRows");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");

function renderAppointments() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = appointments.filter((appointment) =>
    appointment.name.toLowerCase().includes(query) ||
    appointment.department.toLowerCase().includes(query)
  );

  rows.innerHTML = "";

  filtered.forEach((appointment) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = appointment.name;

    const departmentCell = document.createElement("td");
    departmentCell.textContent = appointment.department;

    const dateCell = document.createElement("td");
    dateCell.textContent = appointment.date;

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "status " + appointment.status.toLowerCase();
    badge.textContent = appointment.status;
    statusCell.appendChild(badge);

    const actionCell = document.createElement("td");
    const select = document.createElement("select");
    select.className = "action-select";
    select.setAttribute(
      "aria-label",
      "Change status for " + appointment.name
    );

    ["Pending", "Approved", "Cancelled"].forEach((status) => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      option.selected = status === appointment.status;
      select.appendChild(option);
    });

    select.addEventListener("change", () => {
      appointment.status = select.value;
      renderAppointments();
      updateStats();
    });

    actionCell.appendChild(select);

    row.append(
      nameCell,
      departmentCell,
      dateCell,
      statusCell,
      actionCell
    );

    rows.appendChild(row);
  });

  emptyMessage.hidden = filtered.length > 0;
}

function updateStats() {
  document.getElementById("totalCount").textContent =
    appointments.length;

  document.getElementById("pendingCount").textContent =
    appointments.filter((a) => a.status === "Pending").length;

  document.getElementById("approvedCount").textContent =
    appointments.filter((a) => a.status === "Approved").length;
}

searchInput.addEventListener("input", renderAppointments);

// Mobile sidebar
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", () => {
  const open = sidebar.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});

sidebar.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

renderAppointments();
updateStats();
window.addEventListener("load", function () {
    setTimeout(function () {
        document
            .getElementById("splash-screen")
            .classList.add("hide");
    }, 2000);
});