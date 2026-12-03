console.log("Projects JS is connected");


const projects = [
    {
        color: "blue",
        icon: "💻",
        title: "Personal Website",
        description: "My own responsive website with projects, skills and education.",
        tags: ["HTML", "CSS", "JavaScript"],
        highlight: "Responsive layout with flex and grid",
        codeUrl: "https://github.com/",
        demoUrl: "https://example.com/portfolio"
    },

    {
        color: "purple",
        icon: "🎁",
        title: "Memora — AI-Powered Occasion & Gift Platform",

        description: "A smart full-stack web application that helps users remember important occasions, manage special events, and discover personalized gifts using AI.",

        tags: [
            "React",
            "Redux Toolkit",
            "JavaScript",
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST API",
            "AI"
        ],

        highlight: "AI-powered gift recommendations, smart occasion reminders, and full-stack application architecture.",

        codeUrl: "#",
        demoUrl: "#"
    }

];


const template = document.querySelector("#project-card");
const grid = document.getElementById("projects");

projects.forEach((project) => {

    // Clone template
    const card = template.content.cloneNode(true);

    // Project information
    card.querySelector(".icon").textContent = project.icon;

    card.querySelector("h3").textContent = project.title;

    card.querySelector(".description").textContent =
        project.description;
card.querySelector(".code").href = project.codeUrl;

card.querySelector(".demo").href = project.demoUrl;
    // Gradient background
    card.querySelector(".banner").classList.add(project.color);

    // Technology Tags
    const tagDiv = card.querySelector(".tags");

    project.tags.forEach((tag) => {

        const spanTag = document.createElement("span");

        spanTag.classList.add("tag");

        spanTag.textContent = tag;

        tagDiv.append(spanTag);
    card.querySelector(".highlight").textContent = project.highlight;

    });

    // Render card
    grid.append(card);

});
