const SUMMARY_API = "api/summary.php";
const ENTRIES_API = "api/entries.php";

const CATEGORY_CONFIG = {
    salary: {
        className: "type-salary",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M128.09,57.38a36,36,0,0,1,55.17-27.82,4,4,0,0,1-.56,7A52.06,52.06,0,0,0,152,84c0,1.17,0,2.34.12,3.49a4,4,0,0,1-6,3.76A36,36,0,0,1,128.09,57.38ZM240,160.61a24.47,24.47,0,0,1-13.6,22l-.44.2-38.83,16.54a6.94,6.94,0,0,1-1.19.4l-64,16A7.93,7.93,0,0,1,120,216H16A16,16,0,0,1,0,200V160a16,16,0,0,1,16-16H44.69l22.62-22.63A31.82,31.82,0,0,1,89.94,112H140a28,28,0,0,1,27.25,34.45l41.84-9.62A24.61,24.61,0,0,1,240,160.61Zm-16,0a8.61,8.61,0,0,0-10.87-8.3l-.31.08-67,15.41a8.32,8.32,0,0,1-1.79.2H112a8,8,0,0,1,0-16h28a12,12,0,0,0,0-24H89.94a15.86,15.86,0,0,0-11.31,4.69L56,155.31V200h63l62.43-15.61,38-16.18A8.56,8.56,0,0,0,224,160.61ZM168,84a36,36,0,1,0,36-36A36,36,0,0,0,168,84Z"></path></svg>`
    },
    gifts: {
        className: "type-gifts",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,72H180.92c.39-.33.79-.65,1.17-1A29.53,29.53,0,0,0,192,49.57,32.62,32.62,0,0,0,158.44,16,29.53,29.53,0,0,0,137,25.91a54.94,54.94,0,0,0-9,14.48,54.94,54.94,0,0,0-9-14.48A29.53,29.53,0,0,0,97.56,16,32.62,32.62,0,0,0,64,49.57,29.53,29.53,0,0,0,73.91,71c.38.33.78.65,1.17,1H40A16,16,0,0,0,24,88v32a16,16,0,0,0,16,16v64a16,16,0,0,0,16,16h60a4,4,0,0,0,4-4V120H40V88h80v32h16V88h80v32H136v92a4,4,0,0,0,4,4h60a16,16,0,0,0,16-16V136a16,16,0,0,0,16-16V88A16,16,0,0,0,216,72ZM84.51,59a13.69,13.69,0,0,1-4.5-10A16.62,16.62,0,0,1,96.59,32h.49a13.69,13.69,0,0,1,10,4.5c8.39,9.48,11.35,25.2,12.39,34.92C109.71,70.39,94,67.43,84.51,59Zm87,0c-9.49,8.4-25.24,11.36-35,12.4C137.7,60.89,141,45.5,149,36.51a13.69,13.69,0,0,1,10-4.5h.49A16.62,16.62,0,0,1,176,49.08,13.69,13.69,0,0,1,171.49,59Z"></path></svg>`
    },
    investment: {
        className: "type-investment",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208ZM16.3,98.18a8,8,0,0,1,3.51-9l104-64a8,8,0,0,1,8.38,0l104,64A8,8,0,0,1,232,104H208v64h16a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H48V104H24A8,8,0,0,1,16.3,98.18ZM144,160a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Zm-48,0a8,8,0,0,0,16,0V112a8,8,0,0,0-16,0Z"></path></svg>`
    },
    food_and_drinks: {
        className: "type-food",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z"></path></svg>`
    },
    travel: {
        className: "type-travel",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M176,216a8,8,0,0,1-8,8H24a8,8,0,0,1,0-16H168A8,8,0,0,1,176,216ZM246.31,86.76,227.67,62.87l-.12-.15a39.82,39.82,0,0,0-51.28-9.12L124.7,84.38,70.76,64.54a8,8,0,0,0-5.59,0L58,67.27l-.32.13a16,16,0,0,0-4.53,26.47L75,115.06l-20.17,12.2-28.26-9.54a8,8,0,0,0-6.08.4l-3,1.47A16,16,0,0,0,13,145.8l36,35.27.12.12a39.78,39.78,0,0,0,27.28,10.87,40.18,40.18,0,0,0,20.26-5.52l147.41-88a8,8,0,0,0,2.21-11.78Z"></path></svg>`
    },
    dormitory: {
        className: "type-dormitory",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M240,208h-8V72a8,8,0,0,0-8-8H184V40a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8V96H32a8,8,0,0,0-8,8V208H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM80,176H64a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm0-32H64a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm64,64H112V168h32Zm-8-64H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm0-32H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm0-32H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm56,96H176a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm0-32H176a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm0-32H176a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Z"></path></svg>`
    },
    other: {
        className: "type-other",
        svg: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 256 256"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z"></path></svg>`
    }
};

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

function createEntryRow(entry) {
    const row = document.createElement("tr");
    const detailsCell = createCell("", "details-column");

    const categoryIconSpan = document.createElement("span");
    const categoryKey = (entry.category || "").toLowerCase().replaceAll(" ", "_");
    const categoryInfo = CATEGORY_CONFIG[categoryKey] || CATEGORY_CONFIG[other];

    categoryIconSpan.innerHTML = categoryInfo.svg;
    categoryIconSpan.className = `type ${categoryInfo.className}`;
    
    detailsCell.appendChild(categoryIconSpan);

    const entryDetailsParagraph = document.createElement("p");

    const amountSpan = document.createElement("span");
    amountSpan.textContent = entry.amount;

    if (entry.type === "income") {
        amountSpan.innerText = entry.amount;
        amountSpan.className = "details-amount-income";
    } else if (entry.type === "expense") {
        amountSpan.innerText = "-" + entry.amount;
        amountSpan.className = "details-amount-expense";
    }
    
    const titleSpan = document.createElement("span");
    titleSpan.textContent = entry.title;
    titleSpan.className = "details-title"

    entryDetailsParagraph.append(
        amountSpan,
        document.createElement("br"),
        titleSpan
    );
    detailsCell.appendChild(entryDetailsParagraph);
    
    row.appendChild(detailsCell);

    const dateCell = document.createElement("td");
    dateCell.innerText = entry.date;
    row.appendChild(dateCell);

    return row;
}

async function loadDashboard() {
    try {
        const response = await fetch(SUMMARY_API);
        if (!response.ok) throw new Error("Unable to load summary API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const data = result.data;
        document.getElementById("totalEntries").textContent = data.totalCount;
        document.getElementById("totalIncome").textContent = data.totalIncome;
        document.getElementById("totalExpense").textContent = data.totalExpense;
        document.getElementById("balance").textContent = data.balance;
 
    } catch (error) {
        showMessage("dashboardMessage",
            "Unable to load dashboard data: " + error.message);
    }
}

async function loadRecentActivities() {
    try {
        const response = await fetch(ENTRIES_API);
        if (!response.ok) throw new Error("Unable to load entries API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const tbody = document.getElementById("recentEntries");
        if (!tbody) return;
 
        tbody.replaceChildren();
 
        result.data.slice(0, 5).forEach(activity => {
            tbody.appendChild(createEntryRow(activity));
        });
 
        if (result.data.length === 0) {
            const row = document.createElement("tr");
            row.appendChild(createCell("No entries found."));
            tbody.appendChild(row);
            } 
    } catch (error) {
        showMessage("dashboardMessage",
            "Unable to load recent entries: " + error.message);
    }
}

async function loadActivities() {
    try {
        const response = await fetch(ENTRIES_API);
        if (!response.ok) throw new Error("Unable to load entries API");
 
        const result = await response.json();
        if (!result.success) throw new Error(result.message);
 
        const tbody = document.getElementById("entriesTableBody");
        // const count = document.getElementById("recordCount");
        if (!tbody) return;
 
        tbody.replaceChildren();
 
        result.data.forEach(entry => {
            tbody.appendChild(createEntryRow(entry));
        });
 
        // if (count) count.textContent = result.data.length + " records";
 
        if (result.data.length === 0) {
            const row = document.createElement("tr");
            row.appendChild(createCell("No activities found."));
            tbody.appendChild(row);
        }
 
    } catch (error) {
        showMessage("entriesMessage",
            "Unable to load activities: " + error.message);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("totalEntries")) {
        loadDashboard();
        loadRecentActivities();
    }
 
    if (document.getElementById("entriesTableBody")) {
        loadActivities();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("entryForm");
    if (!form) return;
 
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
 
        const formData = new FormData(form);
 
        const entry = {
            type: formData.get("type"),
            title: formData.get("title"),
            amount: formData.get("amount"),
            category: formData.get("category"),
            date: formData.get("date"),
        };
 
        const message = document.getElementById("formMessage");
        message.hidden = true;
 
        try {
            const response = await fetch("api/add-entry.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(entry)
            });
 
            const result = await response.json();
 
            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Unable to save entry"
                );
            }
 
            alert("Entry created successfully!");
            form.reset();


            window.location.href = "entries.html";
        } catch (error) {
            message.textContent = "Error: " + error.message;
            message.hidden = false;
        }
    });
});