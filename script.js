// Typed text
new Typed("#element", {
    strings: [
        "Python Developer",
        "Web Developer",
        "Software Engineer"
    ],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true
});

// Open project modal
function openProject(image, title, description) {
    document.getElementById("projectImage").src = image;
    document.getElementById("projectTitle").innerText = title;
    document.getElementById("projectDescription").innerText = description;
    document.getElementById("projectModal").classList.add("active");
}

// Close project modal
function closeProject(event) {
    if (
        event.target.id === "projectModal" ||
        event.target.classList.contains("close-btn")
    ) {
        document.getElementById("projectModal").classList.remove("active");
    }
}
