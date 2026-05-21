function goMake() {
    window.location.href="write.html";
}

const entryNo = document.getElementById("entryno");
const entryName = document.getElementById("entryname");
const entryDate = document.getElementById("entrydate");
const textarea = document.querySelector("textarea");

const saveBtn = document.getElementById("save");
const deleteBtn = document.getElementById("delete");


const STORAGE_KEY = "diaryEntries";


function getEntries() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

saveBtn.addEventListener("click", () => {

    const no = entryNo.value.trim();
    const name = entryName.value.trim();
    const date = entryDate.value;
    const content = textarea.value.trim();

    if (!no || !name || !date || !content) {
        alert("Please fill in all fields.");
        return;
    }

    let entries = getEntries();

   
    const existingIndex = entries.findIndex(
        entry => entry.entryNo === no
    );

    const newEntry = {
        entryNo: no,
        entryName: name,
        entryDate: date,
        content: content
    };

    if (existingIndex !== -1) {
        entries[existingIndex] = newEntry;
        alert("Entry updated successfully!");
    } else {
        entries.push(newEntry);
        alert("Entry saved successfully!");
    }

    saveEntries(entries);

  
    clearForm();
});


deleteBtn.addEventListener("click", () => {

    const no = entryNo.value.trim();

    if (!no) {
        alert("Enter Entry Number to delete.");
        return;
    }

    let entries = getEntries();

    const updatedEntries = entries.filter(
        entry => entry.entryNo !== no
    );

    if (entries.length === updatedEntries.length) {
        alert("Entry not found.");
        return;
    }

    saveEntries(updatedEntries);

    alert("Entry deleted successfully!");

    clearForm();
});


function clearForm() {
    entryNo.value = "";
    entryName.value = "";
    entryDate.value = "";
    textarea.value = "";
}


function goView() {

    const entries = getEntries();

    if (entries.length === 0) {
        alert("No diary entries found.");
        return;
    }

    let display = "DIARY ENTRIES\n\n";

    entries.forEach(entry => {
        display +=
`Entry No: ${entry.entryNo}
Entry Name: ${entry.entryName}
Date: ${entry.entryDate}
Content:
${entry.content}

-------------------------

`;
    });

    alert(display);
}

const popup = document.getElementById("passwordPopup");

const popupTitle = document.getElementById("popupTitle");

const passwordInput = document.getElementById("passwordInput");

const popupMessage = document.getElementById("popupMessage");

const passwordForm = document.getElementById("passwordForm");


// OPEN POPUP
function openPopup() {

    popup.style.display = "flex";

    // Check if password exists
    if (localStorage.getItem("diaryPassword") === null) {

        popupTitle.textContent = "Set Password";

    } else {

        popupTitle.textContent = "Enter Password";
    }
}


// CLOSE POPUP
function closePopup() {

    popup.style.display = "none";

    passwordInput.value = "";

    popupMessage.textContent = "";
}


// FORM SUBMIT
passwordForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredPassword = passwordInput.value;

    const savedPassword = localStorage.getItem("diaryPassword");


    // FIRST TIME
    if (savedPassword === null) {

        localStorage.setItem("diaryPassword", enteredPassword);

        popupMessage.style.color = "green";

        popupMessage.textContent = "Password saved!";

        // Redirect
        setTimeout(() => {

            window.location.href = "view.html";

        }, 1000);
    }

    // LOGIN
    else {

        if (enteredPassword === savedPassword) {

            popupMessage.style.color = "green";

            popupMessage.textContent = "Access granted!";

            // Redirect
            setTimeout(() => {

                window.location.href = "view.html";

            }, 1000);

        } else {

            popupMessage.style.color = "red";

            popupMessage.textContent = "Wrong password!";
        }
    }

});