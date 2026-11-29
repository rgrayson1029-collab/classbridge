
const subjects = {
    science: [
        { name: "⚛ Physics", chapters: ["Circular Motion", "Gravitational Fields", "Thermal Physics"] },
        { name: "🧪 Chemistry", chapters: ["Energetics", "Electrochemistry", "Equilibria"] },
        { name: "🌿 Biology", chapters: ["Energy and Respiration", "Photosynthesis", "Inheritance"] }
    ],

    commerce: [
        { name: "📊 Accountancy", chapters: ["Accounting Principles", "Income Statements", "Balance Sheets"] },
        { name: "📈 Economics", chapters: ["Demand and Supply", "Elasticity", "Market Failure"] },
        { name: "💼 Business Studies", chapters: ["Business Structure", "Human Resources", "Marketing"] },
        { name: "📐 Mathematics", chapters: ["Functions", "Differentiation", "Statistics"] }
    ]
};

const stream = document.body.dataset.stream;
const container = document.getElementById("resources-container");
const popup = document.getElementById("completion-popup");
const closeButton = document.getElementById("close-popup");

let completed = [];

try {
    completed = JSON.parse(localStorage.getItem("completedChapters")) || [];
} catch {
    completed = [];
}

function displaySubjects() {
    if (!container || !subjects[stream]) {
        console.error("Subject container or stream not found.");
        return;
    }

    container.innerHTML = "";

    subjects[stream].forEach((subject, subjectIndex) => {
        const card = document.createElement("div");
        card.className = "subject-card";

        const heading = document.createElement("h3");
        heading.textContent = subject.name;
        card.appendChild(heading);

        ["notes", "questions"].forEach(type => {
            const section = document.createElement("div");
            section.className = "resource-section";

            const title = document.createElement("h4");
            title.textContent = type === "notes"
                ? "📖 Notes"
                : "📝 Topical Questions";

            section.appendChild(title);

            subject.chapters.forEach((chapter, chapterIndex) => {
                const id = `${stream}-${subjectIndex}-${chapterIndex}-${type}`;

                const item = document.createElement("div");
                item.className = "chapter";

                const name = document.createElement("p");
                name.textContent = `${chapterIndex + 1}. ${chapter}`;

                const button = document.createElement("button");
                button.className = "complete-button";

                function updateButton() {
                    const done = completed.includes(id);
                    button.textContent = done ? "✓ Completed" : "Mark as Completed";
                    button.classList.toggle("completed", done);
                }

                updateButton();

                button.addEventListener("click", () => {
                    if (completed.includes(id)) {
                        completed = completed.filter(x => x !== id);
                    } else {
                        completed.push(id);
                        if (popup) popup.classList.add("show");
                    }

                    localStorage.setItem(
                        "completedChapters",
                        JSON.stringify(completed)
                    );

                    updateButton();
                });

                item.appendChild(name);
                item.appendChild(button);
                section.appendChild(item);
            });

            card.appendChild(section);
        });

        container.appendChild(card);
    });
}

if (closeButton && popup) {
    closeButton.addEventListener("click", () => {
        popup.classList.remove("show");
    });
}

displaySubjects();
