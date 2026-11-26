const SUMMARY_API = "api/summary.php";
const ACTIVITIES_API = "api/activities.php";
 
function showMessage(elementId, message) {
    const element = document.getElementById(elementId);
    if (!element) return;
    element.textContent = message;
    element.hidden = false;
}
 
function createCell(text, className = "") {
    const cell = document.createElement("td");
    cell.textContent = text ?? "";
    if (className) cell.className = className;
    return cell;
}
 
function createActivityRow(activity) {
    const row = document.createElement("tr");
 
    row.appendChild(createCell(activity.title, "table-primary"));
    row.appendChild(createCell(activity.category));
    row.appendChild(createCell(activity.date));
 
    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
 
    statusBadge.className =
        activity.status === "Completed"
            ? "status status-completed"
            : "status status-pending";

    statusBadge.textContent = activity.status;
    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);


    return row;
}

async function loadDashboard() {
    try {
        const response = await fetch(SUMMARY_API);
        if (!response.ok) throw new Error("Unable to load summary API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const data = result.data;
        document.getElementById("totalActivities").textContent = data.total;
        document.getElementById("completedActivities").textContent = data.completed;
        document.getElementById("pendingActivities").textContent = data.pending;
 
    } catch (error) {
        showMessage("dashboardMessage",
            "Unable to load dashboard data: " + error.message);
    }
}

async function loadRecentActivities() {
    try {
        const response = await fetch(ACTIVITIES_API);
        if (!response.ok) throw new Error("Unable to load activities API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const tbody = document.getElementById("recentActivities");
        if (!tbody) return;
 
        tbody.replaceChildren();
 
        result.data.slice(0, 5).forEach(activity => {
            tbody.appendChild(createActivityRow(activity));
        });
 
        if (result.data.length === 0) {
            const row = document.createElement("tr");
            row.appendChild(createCell("No activities found."));
            tbody.appendChild(row);
            } 
    } catch (error) {
        showMessage("dashboardMessage",
            "Unable to load recent activities: " + error.message);
    }
}
 
async function loadActivities() {
    try {
        const response = await fetch(ACTIVITIES_API);
        if (!response.ok) throw new Error("Unable to load activities API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const tbody = document.getElementById("activitiesTableBody");
        const count = document.getElementById("recordCount");
        if (!tbody) return;
 
        tbody.replaceChildren();
 
        result.data.forEach(activity => {
            tbody.appendChild(createActivityRow(activity));
        });
 
        if (count) count.textContent = result.data.length + " records";
 
        if (result.data.length === 0) {
            const row = document.createElement("tr");
            row.appendChild(createCell("No activities found."));
            tbody.appendChild(row);
        }
 



    } catch (error) {
        showMessage("activitiesMessage",
            "Unable to load activities: " + error.message);
    }
}
 
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("totalActivities")) {
        loadDashboard();
        loadRecentActivities();
    }
 
    if (document.getElementById("activitiesTableBody")) {
        loadActivities();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("activityForm");
    if (!form) return;
 
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
 
        const formData = new FormData(form);
 
        const activity = {
            title: formData.get("title"),
            category: formData.get("category"),
            date: formData.get("date"),
            description: formData.get("description"),
            status: formData.get("status")
        };
 
        const message = document.getElementById("formMessage");
        message.hidden = true;
 
        try {
            const response = await fetch("api/add-activity.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(activity)
            });
 
            const result = await response.json();
 
            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to save activity"
                );
            }
 
            alert("Activity created successfully!");
            form.reset();


            window.location.href = "activities.html";
        } catch (error) {
            message.textContent = "Error: " + error.message;
            message.hidden = false;
        }
    });
});

