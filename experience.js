




const experiences = [
    {
        type: "opportunity",
        title: "Currently Looking For",
        role: "Software Engineering Opportunities",
        date: "",
        location: "",
        details: [
            "Seeking opportunities in software development.",
            "Interested in digital transformation projects.",
            "Open to technical education opportunities.",
            "Motivated to contribute to innovative technical solutions."
        ]
    },
    {
        type: "work",
        title: "Freelance Programming & Software Development Instructor",
        role: "Technical Instructor",
        date: "2026 – Present",
        location: "Online",
        details: [
            "Deliver interactive courses in Python, web technologies, data structures, and algorithms.",
            "Guide university students through hands-on coding exercises.",
            "Provide personalized mentoring, feedback, and academic support."
        ]
    },
    {
        type: "work",
        title: "Huawei Oman",
        role: "Graduate Training Program | Intern",
        date: "2026",
        location: "",
        details: [
            "Completed two months of classroom-based technical training.",
            "Studied AI, networking, telecommunications, cloud core, and transmission technologies.",
            "Explored smart cities and Huawei solutions.",
            "Enhanced communication, teamwork, presentation, and interview skills."
        ]
    },
    {
        type: "work",
        title: "Be'ah – Oman Environmental Services Holding Company",
        role: "Information Technology Intern",
        date: "2026",
        location: "",
        details: [
            "Configured and deployed enterprise Windows devices.",
            "Worked with PowerShell, Microsoft 365, Active Directory, and Group Policy.",
            "Analyzed website architecture and contributed to development planning.",
            "Proposed UI/UX improvements using HTML, CSS, Java, and Liferay."
        ]
    },
    {
        type: "work",
        title: "Ashbal AlFiha Private School",
        role: "Teaching & Administrative Intern",
        date: "2025 – 2026",
        location: "",
        details: [
            "Supported daily administrative operations and coordination tasks.",
            "Assisted teachers with classroom activities and student supervision.",
            "Taught and guided students in academic activities."
        ]
    },
    {
        type: "work",
        title: "University of Technology and Applied Sciences",
        role: "Technical Instructor & Workshop Presenter",
        date: "2022 – 2026",
        location: "",
        details: [
            "Delivered programming workshops for university students and school summer programs.",
            "Conducted hands-on sessions in Python, Figma, and UI/UX design."
        ]
    }
];


const experienceTemplate = document.querySelector("#experience-template");
const experienceList = document.getElementById("experience-list");

experiences.forEach((experience) => {
    const card = experienceTemplate.content.cloneNode(true);

    card.querySelector(".experience-item").classList.add(experience.type);
    card.querySelector(".experience-title").textContent = experience.title;
    card.querySelector(".experience-role").textContent = experience.role;
    card.querySelector(".experience-date").textContent = experience.date;
    card.querySelector(".experience-location").textContent = experience.location;

    const detailsList = card.querySelector(".experience-details");

    experience.details.forEach((detail) => {
        const li = document.createElement("li");
        li.textContent = detail;
        detailsList.append(li);
    });

    experienceList.append(card);
});