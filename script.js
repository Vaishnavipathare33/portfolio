const form = document.getElementById("feedbackForm");
const successMessage = document.getElementById("successMessage");
const feedbackList = document.getElementById("feedbackList");

// Load saved feedback
window.onload = function () {
    displayFeedback();
};

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (name === "") {
        alert("Name cannot be empty!");
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email!");
        return;
    }

    const feedbackData = { name, email, message };

    // Store in local storage
    let feedbackArray = JSON.parse(localStorage.getItem("feedback")) || [];
    feedbackArray.push(feedbackData);
    localStorage.setItem("feedback", JSON.stringify(feedbackArray));

    successMessage.textContent = "Feedback submitted successfully!";
    form.reset();

    displayFeedback();
});

function displayFeedback() {
    feedbackList.innerHTML = "";
    let feedbackArray = JSON.parse(localStorage.getItem("feedback")) || [];

    feedbackArray.forEach(function (item) {
        const div = document.createElement("div");
        div.classList.add("feedback-box");
        div.innerHTML =
            "<strong>" +
            item.name +
            "</strong> (" +
            item.email +
            ")<br>" +
            item.message;

        feedbackList.appendChild(div);
    });
}