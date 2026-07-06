// ===============================
// Navigation Menu (FOR LOOP)
// ===============================

const navItems = [
    "Home",
    "About",
    "Projects",
    "Contact"
];

const navMenu = document.getElementById("navMenu");

for (let i = 0; i < navItems.length; i++) {

    navMenu.innerHTML += `
        <li>
            <a href="#${navItems[i].toLowerCase()}">${navItems[i]}</a>
        </li>
    `;

}



// ===============================
// Projects / Hobbies (FOR LOOP)
// ===============================

const projects = [

    {
        title: "Portfolio Website",
        description: "Designed and developed a responsive personal portfolio website using HTML, CSS, and JavaScript."
    },

    {
        title: "Arduino RGB LED",
        description: "Built an RGB LED project that cycles through different colors using Arduino programming."
    },

    {
        title: "Photography",
        description: "I enjoy taking photos of nature, scenery, and memorable moments during my free time."
    },

    {
        title: "Gaming",
        description: "I like playing strategy and adventure games that improve critical thinking and problem solving."
    }

];

const projectContainer = document.getElementById("projectContainer");

for (let i = 0; i < projects.length; i++) {

    projectContainer.innerHTML += `

        <div class="card">

            <h3>${projects[i].title}</h3>

            <p>${projects[i].description}</p>

        </div>

    `;

}



// ===============================
// Contact Form (FOR LOOP)
// ===============================

const fields = [

    {
        label: "Full Name",
        type: "text",
        placeholder: "Enter your full name"
    },

    {
        label: "Email Address",
        type: "email",
        placeholder: "Enter your email address"
    },

    {
        label: "Subject",
        type: "text",
        placeholder: "Enter the subject"
    }

];

const contactContainer = document.getElementById("contactContainer");

for (let i = 0; i < fields.length; i++) {

    contactContainer.innerHTML += `

        <div class="form-group">

            <label>${fields[i].label}</label>

            <input
                type="${fields[i].type}"
                placeholder="${fields[i].placeholder}"
            >

        </div>

    `;

}

// Message box (textarea)

contactContainer.innerHTML += `

<div class="form-group">

    <label>Message</label>

    <textarea
        rows="6"
        placeholder="Write your message here...">
    </textarea>

</div>

<button class="btn">

    Send Message

</button>

`;



// ===============================
// Footer
// ===============================

const year = new Date().getFullYear();

document.getElementById("footerText").innerHTML =
`© ${year} Xavier Francis | All Rights Reserved`;



// ===============================
// Reveal Animation on Scroll
// ===============================

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    for (let i = 0; i < reveals.length; i++) {

        const windowHeight = window.innerHeight;

        const revealTop = reveals[i].getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            reveals[i].classList.add("active");

        }

    }

}

window.addEventListener("scroll", revealSections);

revealSections();