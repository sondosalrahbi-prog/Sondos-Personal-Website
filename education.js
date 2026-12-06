

const education = [
    {
        degree: "Bachelor of Software Engineering",
        university: "University of Technology and Applied Sciences – Muscat",
        date: "2020 – 2026",
        description: "Certificate of Academic Excellence and Student Activities. Recipient of the Royal Grant of His Majesty Sultan Haitham bin Tarik for outstanding academic performance and active contributions to student activities, awarded for participation in the International Student Trip Program to China (2025)."
    },
    {
        degree: "General Diploma Secondary Education",
        university: "Aisha Umm Al-Moʼmeneen School",
        date: "2017 – 2019",
        description: ""
    }
];


const educationTemplate = document.querySelector(
    "#education-template"
);

const educationList = document.getElementById(
    "education-list"
);

education.forEach((item) => {

    const card = educationTemplate.content.cloneNode(true);

    card.querySelector(".education-degree").textContent =
        item.degree;

    card.querySelector(".education-university").textContent =
        item.university;

    card.querySelector(".education-date").textContent =
        item.date;

    card.querySelector(".education-description").textContent =
        item.description;

    educationList.append(card);

});
