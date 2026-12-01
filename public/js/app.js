const SUMMARY_API = "api/summary.php";
const ENTRIES_API = "api/entries.php";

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
 
            alert("Entry created successfully!", formData.get("type"));
            form.reset();


            // window.location.href = "entries.html";
        } catch (error) {
            message.textContent = "Error: " + error.message;
            message.hidden = false;
        }
    });
});