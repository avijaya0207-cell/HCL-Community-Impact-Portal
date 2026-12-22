const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const form = document.getElementById("volunteerForm");

function getVolunteers() {
    return JSON.parse(localStorage.getItem("impactVolunteers")) || [];
}

function updateDashboard() {
    const volunteers = getVolunteers();

    document.getElementById("volunteerCount").textContent =
        volunteers.length;

    document.getElementById("activityCount").textContent =
        volunteers.length;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const volunteer = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        interest: document.getElementById("interest").value,
        message: document.getElementById("message").value.trim()
    };

    if (!volunteer.name || !volunteer.email ||
        !volunteer.phone || !volunteer.interest ||
        !volunteer.message) {
        alert("Please complete all fields.");
        return;
    }

    const volunteers = getVolunteers();

    const duplicate = volunteers.some(
        item => item.email.toLowerCase() === volunteer.email.toLowerCase()
    );

    if (duplicate) {
        document.getElementById("formMessage").textContent =
            "This email is already registered in this browser.";
        return;
    }

    volunteers.push(volunteer);

    localStorage.setItem(
        "impactVolunteers",
        JSON.stringify(volunteers)
    );

    document.getElementById("formMessage").textContent =
        "Registration successful! Thank you for joining our community.";

    form.reset();
    updateDashboard();
});

updateDashboard();
