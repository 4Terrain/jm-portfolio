
// FR1: Dark Mode Toggle
// Event: click
// Toggles the dark class on the body and updates the button text.

const darkModeButton = document.getElementById("darkmodebutton");

darkModeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkModeButton.textContent = "Light Mode";
    } else {
        darkModeButton.textContent = "Dark Mode";
    }
});


// FR2: Projects Built from an Array
// Event: none (runs when the page loads)
// Stores the four projects and creates their cards on the page.

const projects = [
    {
        title: "About Me Website",
        author: "Mohamed",
        description: "A personal webpage introducing the creator, their interests, education, and goals using HTML.",
        category: "Web",
        image: "images/assignment2.jpg",
        skills: ["HTML", "Lists and Tables", "Links and Images"]
    },
    {
        title: "My Café Website",
        author: "Mohamed",
        description: "A café webpage featuring a menu, daily special, business hours, and navigation between sections.",
        category: "Business",
        image: "images/assignment3.jpg",
        skills: ["HTML", "CSS Styling", "CSS Selectors and Specificity"]
    },
    {
        title: "Study Planner",
        author: "Jonas",
        description: "A study planner that organizes tasks, displays course information, and tracks task completion.",
        category: "Business",
        image: "images/assignment8.jpg",
        skills: ["JavaScript", "Arrays", "DOM Manipulation"]
    },
    {
        title: "Campus Events Board",
        author: "Jonas",
        description: "An interactive events page that lets visitors filter campus events, view details, and interact with event cards.",
        category: "Web",
        image: "images/assignment9.jpg",
        skills: ["JavaScript", "Event Listeners", "Array Filtering"]
    }
];

const projectContainer = document.getElementById("projectcontainer");


// FR2: Render Project Cards
// Event: called on page load and when a filter is selected
// Clears the container and builds a card for every project in the supplied array.

function renderProjects(projectList) {
    projectContainer.textContent = "";

    projectList.forEach((project) => {
        const card = document.createElement("div");
        card.classList.add("project-card");

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = "Screenshot of " + project.title;
        image.width = 300;
        image.height = 200;

        const title = document.createElement("h3");
        title.textContent = project.title;

        const author = document.createElement("p");
        author.textContent = "Created by " + project.author;
        author.classList.add("project-author");

        const category = document.createElement("p");
        category.textContent = project.category;
        category.classList.add("category-tag");

        const description = document.createElement("p");
        description.textContent = project.description;

        const skillsButton = document.createElement("button");
        skillsButton.type = "button";
        skillsButton.textContent = "Technical Skills";

        // FR5: Technical Skills Toggle
        // Event: click
        // Switches between the project's description and its technical skills.

        let showingSkills = false;

        skillsButton.addEventListener("click", () => {
            if (showingSkills === false) {
                description.textContent =
                    "Technical Skills: " + project.skills.join(", ");

                skillsButton.textContent = "Description";
                showingSkills = true;
            } else {
                description.textContent = project.description;

                skillsButton.textContent = "Technical Skills";
                showingSkills = false;
            }
        });

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(category);
        card.appendChild(description);
        card.appendChild(skillsButton);

        projectContainer.appendChild(card);
    });
}

// Draw all four project cards when the page loads.
renderProjects(projects);


// Update the footer with the current year.

const currentYear = document.getElementById("year");
currentYear.textContent = new Date().getFullYear();


// FR3: Category Filter Buttons
// Event: click
// Shows all projects or only projects in the selected category.

const filterButtons = document.querySelectorAll("#filterbuttons button");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedCategory = button.dataset.category;

        let filteredProjects;

        if (selectedCategory === "all") {
            filteredProjects = projects;
        } else {
            filteredProjects = projects.filter(
                (project) => project.category === selectedCategory
            );
        }

        renderProjects(filteredProjects);

        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove("active");
        });

        button.classList.add("active");
    });
});


// FR4: Contact Form Validation and Live Counter
// Events: submit and input
// Checks the form, displays errors, and updates the message character count.

const contactForm = document.getElementById("contactform");

const nameInput = document.getElementById("nameinput");
const emailInput = document.getElementById("emailinput");
const messageInput = document.getElementById("messageinput");

const nameError = document.getElementById("nameerror");
const emailError = document.getElementById("emailerror");
const messageError = document.getElementById("messageerror");

const characterCount = document.getElementById("messagecounter");
const thankYou = document.getElementById("thankyou");


// FR4: Live Character Counter
// Event: input
// Updates the counter whenever the visitor types or deletes a character.

function updateCharacterCount() {
    characterCount.textContent =
        messageInput.value.length + " / 200 characters";
}

messageInput.addEventListener("input", updateCharacterCount);


// FR4: Contact Form Validation
// Event: submit
// Prevents page reload, checks each field, displays errors, and shows a success message.

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    thankYou.textContent = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    let formIsValid = true;

    if (name === "") {
        nameError.textContent = "Please enter your name.";
        formIsValid = false;
    }

    const atPosition = email.indexOf("@");
    const dotPosition = email.lastIndexOf(".");

    if (
        atPosition <= 0 ||
        dotPosition < atPosition + 2 ||
        dotPosition === email.length - 1
    ) {
        emailError.textContent = "Please enter a valid email address.";
        formIsValid = false;
    }

    if (message.length < 20) {
        messageError.textContent =
            "Your message must be at least 20 characters.";
        formIsValid = false;
    }

    if (formIsValid === true) {
        contactForm.classList.add("hidden");
        thankYou.textContent =
            `Thank you, ${name}! Your message has been received.`;
        thankYou.classList.remove("hidden");
    }
});
