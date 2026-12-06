




const experiences = [

    {
        type: "opportunity",
        title: "Currently Looking For",
        company: "Software Engineering Opportunities",
        date: "",
        details: [
            "Seeking opportunities in software development.",
            "Interested in digital transformation projects.",
            "Open to technical education opportunities.",
            "Looking to apply technical expertise and contribute to innovative solutions."
        ]
    },

    {
        type: "work",
        title: "Freelance Programming & Software Development Instructor",
        company: "Online",
        date: "2026 – Present",
        details: [
            "Deliver interactive online courses in Python, web technologies, data structures, and algorithms.",
            "Guide university students through hands-on coding exercises and practical lessons.",
            "Provide personalized mentoring, constructive feedback, and academic support."
        ]
    },

    {
        type: "work",
        title: "Huawei Graduate Training Program",
        company: "Huawei Oman | Intern",
        date: "2026",
        details: [
            "Completed two months of classroom-based technical training.",
            "Studied AI, networking, telecommunications, cloud core, and transmission technologies.",
            "Explored smart cities and Huawei solutions.",
            "Enhanced communication, teamwork, presentation, and interview skills."
        ]
    },

    {
        type: "work",
        title: "Information Technology Intern",
        company: "Be'ah – Oman Environmental Services Holding Company",
        date: "2026",
        details: [
            "Configured and deployed enterprise Windows devices.",
            "Used PowerShell automation, Microsoft 365, Active Directory, and Group Policy.",
            "Analyzed website architecture and participated in development planning.",
            "Proposed UI/UX improvements using HTML, CSS, Java, and Liferay."
        ]
    },

    {
        type: "work",
        title: "Teaching & Administrative Intern",
        company: "Ashbal AlFiha Private School",
        date: "2025 – 2026",
        details: [
            "Supported daily administrative operations and coordination tasks.",
            "Assisted teachers with classroom activities and student supervision.",
            "Guided students in academic activities to improve understanding and participation."
        ]
    },

    {
        type: "work",
        title: "Technical Instructor & Workshop Presenter",
        company: "University of Technology and Applied Sciences",
        date: "2022 – 2026",
        details: [
            "Delivered programming workshops for university students and school summer programs.",
            "Conducted hands-on sessions covering Python fundamentals, Figma, and UI/UX design."
        ]
    }

];

const experienceTemplate = document.querySelector("#experience-template");

const experienceList = document.getElementById("experience-list");
experiences.forEach((experience) => {

    const card = experienceTemplate.content.cloneNode(true);
card.querySelector(".experience-title").textContent =
    experience.title;

card.querySelector(".experience-company").textContent =
    experience.company;

card.querySelector(".experience-date").textContent =
    experience.date;

    
});