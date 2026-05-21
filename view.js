const STORAGE_KEY = "diaryEntries";

const entriesContainer = document.getElementById("entriesContainer");
const sortOption = document.getElementById("sortOption");

const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalContent = document.getElementById("modalContent");


function getEntries() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function displayEntries(sortType = "newest") {

    let entries = getEntries();

   
    if (sortType === "newest") {

        entries.sort((a, b) =>
            new Date(b.entryDate) - new Date(a.entryDate)
        );

    } else {

        entries.sort((a, b) =>
            new Date(a.entryDate) - new Date(b.entryDate)
        );
    }

    entriesContainer.innerHTML = "";

    // Create Note Cards
    entries.forEach(entry => {

        const note = document.createElement("div");

        note.classList.add("note-card");

        note.innerHTML = `
            <h3>${entry.entryName}</h3>
            <small>${entry.entryDate}</small>
            <p>${entry.content.substring(0, 60)}...</p>
        `;

        // Open Popup on Click
        note.addEventListener("click", () => {

            modalTitle.textContent = entry.entryName;
            modalDate.textContent = entry.entryDate;
            modalContent.textContent = entry.content;

            modal.style.display = "flex";
        });

        entriesContainer.appendChild(note);
    });
}

// Close Popup
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close when clicking outside modal
window.addEventListener("click", (e) => {

    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// Sort Change
sortOption.addEventListener("change", () => {
    displayEntries(sortOption.value);
});

// Initial Load
displayEntries();

function goBack(){
    window.location.href="index.html";
}