document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const loginSection = document.getElementById("loginSection");
    const dashboardSection = document.getElementById("dashboardSection");

    const table = document.getElementById("volunteerTable");
    const searchInput = document.getElementById("searchInput");

    const DEMO_USERNAME = "admin";
    const DEMO_PASSWORD = "impact123";

    function getVolunteers() {
        return JSON.parse(
            localStorage.getItem("impactVolunteers") || "[]"
        );
    }

    function showDashboard() {
        loginSection.hidden = true;
        dashboardSection.hidden = false;
        updateDashboard();
    }

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
            sessionStorage.setItem("impactAdminLogin", "true");
            showDashboard();
        } else {
            document.getElementById("loginMessage").textContent =
                "Invalid username or password!";
        }
    });

    function updateDashboard() {
        const volunteers = getVolunteers();

        document.getElementById("totalCount").textContent =
            volunteers.length;

        document.getElementById("educationCount").textContent =
            volunteers.filter(v => v.interest === "Education").length;

        document.getElementById("healthCount").textContent =
            volunteers.filter(v => v.interest === "Healthcare").length;

        document.getElementById("environmentCount").textContent =
            volunteers.filter(v => v.interest === "Environment").length;

        displayVolunteers(volunteers);
    }

    function displayVolunteers(volunteers) {
        table.innerHTML = "";

        document.getElementById("emptyMessage").style.display =
            volunteers.length ? "none" : "block";

        volunteers.forEach(volunteer => {
            const row = document.createElement("tr");

            [
                volunteer.name,
                volunteer.email,
                volunteer.phone,
                volunteer.interest
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value || "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function() {
                deleteVolunteer(volunteer.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);
            table.appendChild(row);
        });
    }

    function deleteVolunteer(id) {
        if (!confirm("Delete this volunteer registration?")) return;

        const updated = getVolunteers().filter(
            volunteer => volunteer.id !== id
        );

        localStorage.setItem(
            "impactVolunteers",
            JSON.stringify(updated)
        );

        updateDashboard();
    }

    searchInput.addEventListener("input", function() {
        const search = this.value.toLowerCase();

        const filtered = getVolunteers().filter(volunteer =>
            [volunteer.name, volunteer.email, volunteer.interest]
                .some(value =>
                    (value || "").toLowerCase().includes(search)
                )
        );

        displayVolunteers(filtered);
    });

    document.getElementById("downloadBtn").addEventListener("click", function() {
        const volunteers = getVolunteers();

        if (!volunteers.length) {
            alert("No volunteer records available.");
            return;
        }

        const headers = ["Name", "Email", "Phone", "Interest", "Message"];

        const rows = volunteers.map(v => [
            v.name, v.email, v.phone, v.interest, v.message
        ]);

        const escapeCSV = value =>
            '"' + String(value || "").replace(/"/g, '""') + '"';

        const csv = [headers, ...rows]
            .map(row => row.map(escapeCSV).join(","))
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "volunteer-report.csv";
        link.click();

        URL.revokeObjectURL(link.href);
    });

    document.getElementById("logoutBtn").addEventListener("click", function() {
        sessionStorage.removeItem("impactAdminLogin");
        location.reload();
    });

    if (sessionStorage.getItem("impactAdminLogin") === "true") {
        showDashboard();
    }

});
