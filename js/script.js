/* SUBJECTS AND SAMPLE CHAPTERS */

const subjects = {

    science: [
        {
            name: "⚛ Physics",
            chapters: [
                "Circular Motion",
                "Gravitational Fields",
                "Thermal Physics"
            ]
        },
        {
            name: "🧪 Chemistry",
            chapters: [
                "Energetics",
                "Electrochemistry",
                "Equilibria"
            ]
        },
       
        {
            name: "🌿 Biology",
            chapters: [
                "Energy and Respiration",
                "Photosynthesis",
                "Inheritance"
            ]
        }
    ],

    commerce: [
        {
            name: "📊 Accountancy",
            chapters: [
                "Accounting Principles",
                "Income Statements",
                "Balance Sheets"
            ]
        },
        {
            name: "📈 Economics",
            chapters: [
                "Demand and Supply",
                "Elasticity",
                "Market Failure"
            ]
        },
        {
            name: "💼 Business Studies",
            chapters: [
                "Business Structure",
                "Human Resources",
                "Marketing"
            ]
        },
        {
            name: "📐 Mathematics",
            chapters: [
                "Functions",
                "Differentiation",
                "Statistics"
            ]
        }
    ]

};


/* PAGE ELEMENTS */

const subjectContainer =
    document.getElementById("subject-container");

const streamButtons =
    document.querySelectorAll(".stream-button");

const popup =
    document.getElementById("completion-popup");


/* CURRENT SETTINGS */

let currentStream = "science";
let currentTab = "notes";


/* LOAD SAVED COMPLETED CHAPTERS */

let completedChapters = [];

try {
    completedChapters = JSON.parse(
        localStorage.getItem("completedChapters") || "[]"
    );
} catch (error) {
    completedChapters = [];
}


/* DISPLAY SUBJECTS */

function displaySubjects(stream) {

    currentStream = stream;

    subjectContainer.innerHTML = "";

    subjects[stream].forEach((subject, subjectIndex) => {

        const card = document.createElement("div");

        card.className = "subject-card";

        const chapterHTML = subject.chapters.map(
            (chapter, chapterIndex) => {

                const chapterId =
                    `${stream}-${subjectIndex}-${chapterIndex}`;

                const isCompleted =
                    completedChapters.includes(chapterId);

                return `
                    <div class="chapter">

                        <p class="chapter-name">
                            ${chapterIndex + 1}. ${chapter}
                        </p>

                        <div class="chapter-links">

                            <a href="#" class="resource-link">
                                ${
                                    currentTab === "notes"
                                    ? "Open Notes"
                                    : "Open Questions"
                                }
                            </a>

                        </div>

                        <button
                            class="complete-button
                            ${isCompleted ? "completed" : ""}"
                            data-chapter="${chapterId}"
                        >
                            ${
                                isCompleted
                                ? "✓ Completed"
                                : "Mark as Completed"
                            }
                        </button>

                    </div>
                `;

            }
        ).join("");


        card.innerHTML = `

            <h3>${subject.name}</h3>

            <div class="subject-tabs">

                <button
                    class="tab-button
                    ${currentTab === "notes" ? "active" : ""}"
                    data-tab="notes"
                >
                    Notes
                </button>

                <button
                    class="tab-button
                    ${currentTab === "questions" ? "active" : ""}"
                    data-tab="questions"
                >
                    Topical Questions
                </button>

            </div>

            <div class="chapter-list">

                ${chapterHTML}

            </div>

        `;

        subjectContainer.appendChild(card);

    });

}


/* SWITCH BETWEEN SCIENCE AND COMMERCE */

streamButtons.forEach(button => {

    button.addEventListener("click", () => {

        streamButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displaySubjects(button.dataset.stream);

    });

});


/* NOTES AND TOPICAL QUESTIONS */

subjectContainer.addEventListener("click", event => {

    const tabButton = event.target.closest(".tab-button");

    if (tabButton) {

        currentTab = tabButton.dataset.tab;

        displaySubjects(currentStream);

        return;
    }


    const resourceLink = event.target.closest(".resource-link");

    if (resourceLink) {

        event.preventDefault();

        alert(
            "Study materials will be added here soon!"
        );

        return;
    }

});


/* MARK OR UNMARK A CHAPTER AS COMPLETED */

subjectContainer.addEventListener("click", event => {

    const completeButton =
        event.target.closest(".complete-button");

    if (!completeButton) return;

    const chapterId = completeButton.dataset.chapter;

    if (completedChapters.includes(chapterId)) {

        // UNSELECT THE CHAPTER

        completedChapters = completedChapters.filter(
            id => id !== chapterId
        );

        localStorage.setItem(
            "completedChapters",
            JSON.stringify(completedChapters)
        );

        displaySubjects(currentStream);

    } else {

        // MARK THE CHAPTER AS COMPLETED

        completedChapters.push(chapterId);

        localStorage.setItem(
            "completedChapters",
            JSON.stringify(completedChapters)
        );

        displaySubjects(currentStream);

        popup.classList.add("show");

    }

});


/* CLOSE THE COMPLETION POPUP */

function closePopup() {

    popup.classList.remove("show");

}

document
    .getElementById("close-popup")
    .addEventListener("click", closePopup);

document
    .getElementById("popup-ok")
    .addEventListener("click", closePopup);


/* SHOW SCIENCE WHEN WEBSITE OPENS */

displaySubjects("science");