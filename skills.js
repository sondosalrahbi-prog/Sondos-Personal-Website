
const skills = [
    {
        title: "Frontend Development",
        color: "blue",
        items: [
            "HTML", "CSS", "JavaScript",
            "React", "Redux Toolkit"
        ]
    },
    {
        title: "Backend Development",
        color: "purple",
        items: [
            "Node.js", "Express.js", "REST APIs"
        ]
    },
    {
        title: "Programming & Databases",
        color: "pink",
        items: [
            "Python", "Java", "MongoDB",
            "Data Structures & Algorithms"
        ]
    },
    {
        title: "UI/UX & Design",
        color: "cyan",
        items: [
            "Figma", "UI/UX Design"
        ]
    },
    {
        title: "AI & Technologies",
        color: "green",
        items: [
            "AI", "Networking",
            "Telecommunications", "Cloud Core"
        ]
    },
    {
        title: "IT & Enterprise Tools",
        color: "orange",
        items: [
            "PowerShell", "Microsoft 365",
            "Active Directory", "Group Policy",
            "Liferay"
        ]
    }
];

const skillTemplate = document.querySelector("#skill-template");
const skillsList = document.getElementById("skills-list");

skills.forEach((skill) => {

    const card = skillTemplate.content.cloneNode(true);

    card.querySelector(".skill-title").textContent =
        skill.title;

    card.querySelector(".skill-card").classList.add(skill.color);





    const itemsContainer = card.querySelector(".skill-items");

    skill.items.forEach((item) => {

        const span = document.createElement("span");

        span.textContent = item;

        itemsContainer.append(span);

    });
    skillsList.append(card);

});

