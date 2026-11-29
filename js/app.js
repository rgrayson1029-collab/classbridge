// ======================================
// SIGN UP
// ======================================

const signupForm = document.getElementById("signup-form");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("student-name").value.trim();
        const email = document.getElementById("student-email").value.trim();

        // SAVE STUDENT DETAILS
        localStorage.setItem("studentName", name);
        localStorage.setItem("studentEmail", email);
        localStorage.setItem(
            "studentPassword",
            document.getElementById("student-password").value
        );

        window.location.href = "customise.html";
    });
}
// LOGIN
const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        const savedEmail = localStorage.getItem("studentEmail");
        const savedPassword = localStorage.getItem("studentPassword");

        if (email === savedEmail && password === savedPassword) {
            window.location.href = "index.html";
        } else {
            alert("Incorrect email or password. Please try again.");
        }
    });
}

// ======================================
// CAMBRIDGE SUBJECT DATABASE
// ======================================

const subjectDatabase = {

    "IGCSE": {
        "SCIENCE": [
            { name: "Physics", code: "0625", tier: true },
            { name: "Chemistry", code: "0620", tier: true },
            { name: "Biology", code: "0610", tier: true }
        ],

        "COMMERCE": [
            { name: "Accounting", code: "0452" },
            { name: "Economics", code: "0455" },
            { name: "Business Studies", code: "0450" }
        ],

        "COMMON SUBJECTS": [
            { name: "Mathematics", code: "0580", tier: true }
        ],

        "LANGUAGES": [
            { name: "Hindi as a Second Language", code: "0549" },
            { name: "French – Foreign Language", code: "0520" },
            { name: "First Language English (FLE)", code: "0500" },
            { name: "English as a Second Language (ESL)", code: "0510" }
        ],

        "HUMANITIES": [
            { name: "Psychology", code: "0266" }
        ]
    },

    "AS Level": {
        "SCIENCE": [
            { name: "Physics", code: "9702" },
            { name: "Chemistry", code: "9701" },
            { name: "Biology", code: "9700" }
        ],

        "COMMERCE": [
            { name: "Accounting", code: "9706" },
            { name: "Economics", code: "9708" },
            { name: "Business Studies", code: "9609" },
            { name: "Mathematics", code: "9709" }
        ],

        "LANGUAGES": [
            { name: "Hindi Language", code: "8687" },
            { name: "Hindi Literature", code: "8675" },
            { name: "French Language", code: "8028" },
            { name: "English Language", code: "9093" },
            { name: "English General Paper", code: "8021" }

        ], 
           
        "HUMANITIES": [
            { name: "Psychology", code: "9990" },

        ]
    },

    "A Level": {
        "SCIENCE": [
            { name: "Physics", code: "9702" },
            { name: "Chemistry", code: "9701" },
            { name: "Biology", code: "9700" }
        ],

        "COMMERCE": [
            { name: "Accounting", code: "9706" },
            { name: "Economics", code: "9708" },
            { name: "Business Studies", code: "9609" },
            { name: "Mathematics", code: "9709" }
        ],

        "LANGUAGES": [
            { name: "Hindi", code: "9687" },
            { name: "French Language", code: "9898" },
            { name: "English Language", code: "9093" }
        ],

        "HUMANITIES": [
            { name: "Psychology", code: "9990" }
        ]
    }
};


// ======================================
// DISPLAY SUBJECTS
// ======================================

const gradeSelect = document.getElementById("grade");
const subjectArea = document.getElementById("subject-area");

function createSubjectCard(subject, grade) {

    let tierHTML = "";

    if (grade === "IGCSE" && subject.tier) {
        tierHTML = `
            <div class="tier-choice">
                <label for="tier-${subject.code}">Choose level:</label>

                <select
                    id="tier-${subject.code}"
                    class="tier-select"
                    data-code="${subject.code}"
                >
                    <option value="">Choose Core or Extended</option>
                    <option value="Core">Core</option>
                    <option value="Extended">Extended</option>
                </select>
            </div>
        `;
    }

    return `
        <div class="subject-selection-card">

            <label class="subject-option">
                <input
                    type="checkbox"
                    name="subject"
                    value="${subject.name}"
                    data-code="${subject.code}"
                    data-tier="${subject.tier ? "yes" : "no"}"
                >

                <span>${subject.name}</span>
                <span class="subject-code">${subject.code}</span>
            </label>

            ${tierHTML}

        </div>
    `;
}


function displaySubjectGroup(title, list, grade) {

    return `
        <section class="subject-group">

            <h3>${title}</h3>

            <div class="subject-options">
                ${list.map(subject =>
                    createSubjectCard(subject, grade)
                ).join("")}
            </div>

        </section>
    `;
}


if (gradeSelect && subjectArea) {

    gradeSelect.addEventListener("change", function() {

        const grade = gradeSelect.value;

        if (!grade) {
            subjectArea.innerHTML = "";
            return;
        }

        const groups = subjectDatabase[grade];

        subjectArea.innerHTML = Object.entries(groups)
            .map(([title, list]) =>
                displaySubjectGroup(title, list, grade)
            )
            .join("");

    });
}


// ======================================
// SAVE SUBJECTS AND QUALIFICATION
// ======================================

const customiseForm = document.getElementById("customise-form");

if (customiseForm) {

    customiseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const grade = gradeSelect.value;

        if (!grade) {
            alert("Please choose your qualification!");
            return;
        }

        const checkedSubjects = Array.from(
            document.querySelectorAll('input[name="subject"]:checked')
        );

        if (checkedSubjects.length === 0) {
            alert("Please select at least one subject!");
            return;
        }

        const selectedSubjects = [];

        for (const checkbox of checkedSubjects) {

            const name = checkbox.value;
            const code = checkbox.dataset.code;
            let tier = "";

            if (checkbox.dataset.tier === "yes") {

                const tierSelect = document.getElementById(
                    "tier-" + code
                );

                tier = tierSelect.value;

                if (!tier) {
                    alert("Please choose Core or Extended for " + name + "!");
                    return;
                }
            }

            selectedSubjects.push({
                name: name,
                code: code,
                tier: tier
            });
        }

        localStorage.setItem("studentGrade", grade);

        localStorage.setItem(
            "studentSubjects",
            JSON.stringify(selectedSubjects)
        );

        window.location.href = "index.html";

    });
}



 // ======================================
 // LOAD DASHBOARD
 // ======================================

const subjectGrid = document.getElementById("dashboard-subjects");


function loadDashboard() {
    console.log("Saved grade:", localStorage.getItem("studentGrade"));
console.log("Saved subjects:", localStorage.getItem("studentSubjects"));
    const subjectGrid = document.getElementById("dashboard-subjects");

    if (!subjectGrid) return;

    const name = localStorage.getItem("studentName") || "Student";
    const grade = localStorage.getItem("studentGrade") || "Not selected";

    const savedSubjects = JSON.parse(
        localStorage.getItem("studentSubjects") || "[]"
    );

    const completedData = JSON.parse(
        localStorage.getItem("completedChapters") || "{}"
    );

    document.getElementById("dashboard-name").textContent = name;
    document.getElementById("dashboard-grade").textContent = grade;
    document.getElementById("dashboard-stream").textContent =
        savedSubjects.length + " subjects selected";

    const icons = {
        Physics: "⚛️",
        Chemistry: "🧪",
        Biology: "🧬",
        Accounting: "🧾",
        Economics: "📊",
        "Business Studies": "💼",
        "Business": "💼",
        Mathematics: "📐"
    };

    if (savedSubjects.length === 0) {
        subjectGrid.innerHTML = `
            <p class="muted">
                No subjects selected.
                <a href="customise.html">Customise your dashboard</a>.
            </p>
        `;
        return;
    }

    subjectGrid.innerHTML = savedSubjects.map(subject => {
        const subjectName =
            typeof subject === "string" ? subject : subject.name;

        const subjectCode =
            typeof subject === "string" ? "" : subject.code;

        const subjectTier =
            typeof subject === "string" ? "" : subject.tier;

        const chapters =
            chapterDatabase[grade]?.[subjectName] || [];

     const completed = completedData[subjectName] || [];
        const total = chapters.length;
        const done = completed.filter(chapter =>
            chapters.includes(chapter)
        ).length;

        const percentage = total > 0
            ? Math.round((done / total) * 100)
            : 0;

return `
    <div class="subject-card">

        <h3>${subjectName}</h3>

        <div class="dashboard-progress">
            <div class="progress-circle"
                style="--progress: ${percentage}%">
                <span>${percentage}%</span>
            </div>
        </div>

        <button class="subject-open-button" type="button"
            onclick="openSubject('${encodeURIComponent(subjectName)}')">
            Open →
        </button>

    </div>
`;
    }).join("");
}


// OPEN SUBJECT PAGE
function openSubject(subjectName) {
    window.location.href =
        "subject.html?subject=" + subjectName;
}
// SUBJECT-SPECIFIC FLASHCARDS

const flashcardDatabase = {
   
"IGCSE": {
    "Physics": [
        { question: "What is speed?", answer: "Distance travelled per unit time." },
        { question: "What is acceleration?", answer: "Rate of change of velocity." }
    ],

    "Chemistry": [
        { question: "What is an isotope?", answer: "Atoms with the same proton number but different neutron numbers." },
        { question: "What is oxidation?", answer: "Loss of electrons." }
    ],

    "Biology": [
        { question: "What is osmosis?", answer: "Net movement of water through a partially permeable membrane." },
        { question: "Where does photosynthesis occur?", answer: "In the chloroplasts." }
    ],

    "Accounting": [
        { question: "What is an asset?", answer: "A resource owned or controlled by a business." },
        { question: "What is a liability?", answer: "An amount owed by a business." }
    ],

    "Economics": [
        { question: "What is opportunity cost?", answer: "The next best alternative forgone." },
        { question: "What is demand?", answer: "Willingness and ability to buy a product." }
    ],

    "Business Studies": [
        { question: "What is a stakeholder?", answer: "A person or group affected by a business." },
        { question: "What is market research?", answer: "Collecting information about a market." }
    ],

    "Mathematics": [
        { question: "What is a prime number?", answer: "A number with exactly two factors." },
        { question: "What is the gradient formula?", answer: "Change in y divided by change in x." }
    ],

    "Hindi as a Second Language": [
        { question: "What is a formal letter?", answer: "A letter written using polite and professional language." },
        { question: "What is a comprehension exercise?", answer: "Answering questions based on a given passage." }
    ],

    "French – Foreign Language": [
        { question: "What does 'Bonjour' mean?", answer: "Hello or good morning." },
        { question: "What is the French present tense called?", answer: "Le présent." }
    ],

    "First Language English (FLE)": [
        { question: "What is an inference?", answer: "A conclusion drawn from clues in a text." },
        { question: "What is imagery?", answer: "Descriptive language that creates sensory impressions." }
    ],

    "English as a Second Language (ESL)": [
        { question: "What is skimming?", answer: "Reading quickly to understand the main ideas." },
        { question: "What is scanning?", answer: "Reading quickly to locate specific information." }
    ],

    "Psychology": [
        { question: "What is psychology?", answer: "The scientific study of mind and behaviour." },
        { question: "What is an experiment?", answer: "A research method used to test a hypothesis." }
    ]
},
   
"AS Level": {
    "Physics": [
        { question: "What is electric field strength?", answer: "Force per unit positive charge." },
        { question: "What is momentum?", answer: "Mass multiplied by velocity." }
    ],

    "Chemistry": [
        { question: "What is enthalpy change?", answer: "Heat energy change at constant pressure." },
        { question: "What is a nucleophile?", answer: "An electron-pair donor." }
    ],

    "Biology": [
        { question: "What is competitive inhibition?", answer: "An inhibitor competes with the substrate for the active site." },
        { question: "What is transcription?", answer: "Production of mRNA from a DNA template." }
    ],

    "Accounting": [
        { question: "What is depreciation?", answer: "The reduction in value of a non-current asset over time." },
        { question: "What is a trial balance?", answer: "A list of ledger balances used to check arithmetic accuracy." }
    ],

    "Economics": [
        { question: "What is price elasticity of demand?", answer: "Responsiveness of demand to a change in price." },
        { question: "What is inflation?", answer: "A sustained increase in the general price level." }
    ],

    "Business Studies": [
        { question: "What is a stakeholder?", answer: "An individual or group with an interest in a business." },
        { question: "What is market segmentation?", answer: "Dividing a market into groups of customers." }
    ],

    "Mathematics": [
        { question: "What is differentiation?", answer: "Finding the rate of change of a function." },
        { question: "What is integration?", answer: "Finding the integral of a function." }
    ],

    "Hindi Language": [
        { question: "What is मुहावरा (Muhavara)?", answer: "An idiomatic expression with a figurative meaning." },
        { question: "What is संधि (Sandhi)?", answer: "The joining of sounds according to language rules." }
    ],

    "Hindi Literature": [
        { question: "What is रस (Rasa)?", answer: "The emotional flavour or aesthetic experience of literature." },
        { question: "What is अलंकार (Alankar)?", answer: "A literary device used to enhance expression." }
    ],

    "French Language": [
        { question: "What is the passé composé?", answer: "A French tense used for completed past actions." },
        { question: "What is the subjonctif?", answer: "A French mood expressing doubt, emotion or necessity." }
    ],

    "English Language": [
        { question: "What is pragmatics?", answer: "The study of meaning in context." },
        { question: "What is discourse?", answer: "Connected language used in communication." }
    ],

    "English General Paper": [
        { question: "What is a counterargument?", answer: "An opposing argument that challenges a viewpoint." },
        { question: "What is a thesis statement?", answer: "The central argument of an essay." }
    ],

    "Psychology": [
        { question: "What is operationalisation?", answer: "Defining variables so they can be measured." },
        { question: "What is a hypothesis?", answer: "A testable prediction about a research outcome." }
    ]
},


   
"A Level": {
    "Physics": [
        { question: "What is gravitational potential?", answer: "Work done per unit mass bringing it from infinity." },
        { question: "What is capacitance?", answer: "Charge stored per unit potential difference." }
    ],

    "Chemistry": [
        { question: "What is a buffer solution?", answer: "A solution that resists changes in pH." },
        { question: "What is a ligand?", answer: "A species that donates a lone pair to a central metal ion." }
    ],

    "Biology": [
        { question: "What is the Calvin cycle?", answer: "The light-independent stage of photosynthesis." },
        { question: "What is genetic drift?", answer: "A random change in allele frequencies." }
    ],

    "Accounting": [
        { question: "What is a variance?", answer: "The difference between a budgeted and actual figure." },
        { question: "What is marginal costing?", answer: "A costing method using variable costs." }
    ],

    "Economics": [
        { question: "What is a negative externality?", answer: "A cost imposed on a third party." },
        { question: "What is monetary policy?", answer: "Central bank actions affecting money supply and interest rates." }
    ],

    "Business Studies": [
        { question: "What is lean production?", answer: "Reducing waste while maintaining productivity." },
        { question: "What is organisational culture?", answer: "The shared values and beliefs within an organisation." }
    ],

    "Mathematics": [
        { question: "What is a stationary point?", answer: "A point where the derivative is zero." },
        { question: "What is a differential equation?", answer: "An equation involving a function and its derivatives." }
    ],

    "Hindi": [
        { question: "What is रस (Rasa)?", answer: "The emotional essence experienced by a reader." },
        { question: "What is छंद (Chhand)?", answer: "A poetic metre or rhythmic pattern." }
    ],

    "French Language": [
        { question: "What is the conditionnel?", answer: "A French mood used for hypothetical situations." },
        { question: "What is the plus-que-parfait?", answer: "A tense describing an action completed before another past action." }
    ],

    "English Language": [
        { question: "What is sociolect?", answer: "Language associated with a particular social group." },
        { question: "What is idiolect?", answer: "An individual's distinctive way of using language." }
    ],

    "Psychology": [
        { question: "What is neuroplasticity?", answer: "The brain's ability to change and reorganise." },
        { question: "What is a longitudinal study?", answer: "Research that follows participants over an extended period." }
    ]
}
};
// ======================================
// SUBJECT-SPECIFIC QUIZ DATABASE
// ======================================

// Shuffle quiz questions randomly
function shuffleQuizQuestions(questions) {
    const shuffled = [...questions];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}
const quizDatabase = {
    "IGCSE": {
        
"Physics": [
    // CORE QUESTIONS
    {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which instrument measures temperature?",
        options: ["Ammeter", "Thermometer", "Barometer"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is speed?",
        options: [
            "Distance travelled per unit time",
            "Mass multiplied by acceleration",
            "Force multiplied by distance"
        ],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which energy store does a moving object have?",
        options: [
            "Chemical",
            "Kinetic",
            "Nuclear"
        ],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What happens to the resistance of most metals when temperature increases?",
        options: [
            "It decreases",
            "It stays constant",
            "It increases"
        ],
        answer: 2,
        tier: "Core"
    },
    {
        question: "What is the unit of electric current?",
        options: ["Ampere", "Volt", "Ohm"],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which wave requires a medium to travel?",
        options: [
            "Light wave",
            "Sound wave",
            "Radio wave"
        ],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the approximate speed of light in a vacuum?",
        options: [
            "3.0 × 10⁶ m/s",
            "3.0 × 10⁸ m/s",
            "3.0 × 10¹⁰ m/s"
        ],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the unit of frequency?",
        options: ["Hertz", "Newton", "Joule"],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which device converts electrical energy into light?",
        options: ["Electric lamp", "Motor", "Generator"],
        answer: 0,
        tier: "Core"
    },

    // EXTENDED QUESTIONS
    {
        question: "What is the equation for acceleration?",
        options: [
            "Change in velocity / time",
            "Distance / time",
            "Force × distance"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What is the resultant force on an object moving at constant velocity?",
        options: [
            "Zero",
            "Equal to its weight",
            "Increasing"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "Which equation relates force, mass and acceleration?",
        options: [
            "F = mv",
            "F = ma",
            "F = m/a"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the moment of a force?",
        options: [
            "Force × perpendicular distance from pivot",
            "Mass × velocity",
            "Force / area"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What happens to the kinetic energy of an object if its speed doubles?",
        options: [
            "It doubles",
            "It triples",
            "It becomes four times greater"
        ],
        answer: 2,
        tier: "Extended"
    },
    {
        question: "Which equation is used to calculate electrical power?",
        options: [
            "P = IV",
            "P = I/V",
            "P = V/I"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What happens to the total resistance when resistors are connected in series?",
        options: [
            "It decreases",
            "It increases",
            "It becomes zero"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the relationship between wave speed, frequency and wavelength?",
        options: [
            "v = fλ",
            "v = f/λ",
            "v = λ/f"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What is the purpose of a step-up transformer?",
        options: [
            "To increase voltage",
            "To decrease frequency",
            "To convert AC into DC"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What happens to the half-life of a radioactive isotope when its temperature increases?",
        options: [
            "It increases",
            "It decreases",
            "It remains unchanged"
        ],
        answer: 2,
        tier: "Extended"
    }
],

"Chemistry": [
    // CORE QUESTIONS
    {
        question: "What is the chemical symbol for sodium?",
        options: ["S", "Na", "So"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the pH of a neutral solution?",
        options: ["0", "7", "14"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which gas turns limewater milky?",
        options: ["Oxygen", "Hydrogen", "Carbon dioxide"],
        answer: 2,
        tier: "Core"
    },
    {
        question: "What is the formula of water?",
        options: ["CO₂", "H₂O", "O₂"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which particle has a negative charge?",
        options: ["Proton", "Neutron", "Electron"],
        answer: 2,
        tier: "Core"
    },
    {
        question: "What is the usual test for hydrogen gas?",
        options: [
            "A glowing splint relights",
            "A lighted splint gives a squeaky pop",
            "Limewater turns milky"
        ],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which substance is an alkali?",
        options: ["Sodium hydroxide", "Hydrochloric acid", "Sulfuric acid"],
        answer: 0,
        tier: "Core"
    },
    {
        question: "What is the chemical formula of carbon dioxide?",
        options: ["CO", "CO₂", "C₂O"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which method separates an insoluble solid from a liquid?",
        options: ["Filtration", "Distillation", "Chromatography"],
        answer: 0,
        tier: "Core"
    },
    {
        question: "What is the relative charge of a neutron?",
        options: ["+1", "-1", "0"],
        answer: 2,
        tier: "Core"
    },

    // EXTENDED QUESTIONS
    {
        question: "What is the oxidation state of sulfur in H₂SO₄?",
        options: ["+4", "+6", "-2"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "Which type of bonding involves shared pairs of electrons?",
        options: ["Ionic", "Metallic", "Covalent"],
        answer: 2,
        tier: "Extended"
    },
    {
        question: "What is the general formula of alkanes?",
        options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the function of a catalyst?",
        options: [
            "To increase activation energy",
            "To lower activation energy",
            "To increase the energy of products"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the oxidation state of oxygen in most compounds?",
        options: ["+2", "-2", "0"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "Which process occurs at the cathode during electrolysis?",
        options: ["Oxidation", "Reduction", "Neutralisation"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What happens to the rate of reaction when temperature increases?",
        options: [
            "It usually increases",
            "It always decreases",
            "It becomes zero"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "Which reagent is commonly used to test for sulfate ions?",
        options: [
            "Silver nitrate",
            "Barium chloride solution acidified with dilute acid",
            "Limewater"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the formula of ethene?",
        options: ["C₂H₆", "C₂H₄", "CH₄"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the effect of increasing pressure on a gaseous equilibrium?",
        options: [
            "It favours the side with fewer gas molecules",
            "It always favours the reactants",
            "It has no effect on any equilibrium"
        ],
        answer: 0,
        tier: "Extended"
    }
],

       
"Biology": [
    // CORE QUESTIONS
    {
        question: "Which organelle is responsible for photosynthesis?",
        options: ["Mitochondrion", "Chloroplast", "Nucleus"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the basic unit of life?",
        options: ["Tissue", "Organ", "Cell"],
        answer: 2,
        tier: "Core"
    },
    {
        question: "Which blood cells transport oxygen?",
        options: ["Red blood cells", "White blood cells", "Platelets"],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which substance do plants absorb from the soil for photosynthesis?",
        options: ["Oxygen", "Water", "Glucose"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "Which part of the digestive system absorbs most digested nutrients?",
        options: ["Stomach", "Large intestine", "Small intestine"],
        answer: 2,
        tier: "Core"
    },
    {
        question: "What is the function of the cell membrane?",
        options: [
            "Controls movement of substances into and out of the cell",
            "Produces proteins",
            "Stores genetic information"
        ],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which gas is released during photosynthesis?",
        options: ["Carbon dioxide", "Oxygen", "Nitrogen"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the main function of the root hair cell?",
        options: [
            "Absorbing water and mineral ions",
            "Making glucose",
            "Transporting oxygen"
        ],
        answer: 0,
        tier: "Core"
    },
    {
        question: "Which organism makes its own food?",
        options: ["Consumer", "Producer", "Decomposer"],
        answer: 1,
        tier: "Core"
    },
    {
        question: "What is the process by which water moves through a partially permeable membrane?",
        options: ["Diffusion", "Osmosis", "Active transport"],
        answer: 1,
        tier: "Core"
    },

    // EXTENDED QUESTIONS
    {
        question: "Which enzyme breaks down starch into maltose?",
        options: ["Protease", "Amylase", "Lipase"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the role of DNA in inheritance?",
        options: [
            "It carries genetic information",
            "It transports oxygen",
            "It breaks down glucose"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "Where does aerobic respiration mainly take place?",
        options: ["Ribosomes", "Mitochondria", "Chloroplasts"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the function of xylem vessels?",
        options: [
            "Transporting sugars",
            "Transporting water and mineral ions",
            "Producing hormones"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "Which process produces genetically identical cells?",
        options: ["Meiosis", "Mitosis", "Fertilisation"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the role of insulin?",
        options: [
            "Raises blood glucose concentration",
            "Lowers blood glucose concentration",
            "Increases heart rate"
        ],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "Which structure controls the entry and exit of substances in a cell?",
        options: ["Cell wall", "Cell membrane", "Cytoplasm"],
        answer: 1,
        tier: "Extended"
    },
    {
        question: "What is the function of haemoglobin?",
        options: [
            "Transporting oxygen",
            "Destroying pathogens",
            "Clotting blood"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "Which type of immunity results from vaccination?",
        options: [
            "Artificial active immunity",
            "Natural passive immunity",
            "Artificial passive immunity"
        ],
        answer: 0,
        tier: "Extended"
    },
    {
        question: "What is the main purpose of meiosis?",
        options: [
            "Producing genetically identical body cells",
            "Producing haploid gametes",
            "Repairing damaged tissues"
        ],
        answer: 1,
        tier: "Extended"
    }
],

        
"Accounting": [
    {
        question: "What is the accounting equation?",
        options: [
            "Assets = Capital + Liabilities",
            "Assets = Income - Expenses",
            "Capital = Assets + Liabilities"
        ],
        answer: 0
    },
    {
        question: "Which book records credit purchases?",
        options: ["Sales journal", "Purchases journal", "Cash book"],
        answer: 1
    },
    {
        question: "What is a debit entry?",
        options: [
            "The left side of an account",
            "The right side of an account",
            "A type of liability"
        ],
        answer: 0
    },
    {
        question: "Which financial statement shows assets and liabilities?",
        options: ["Income statement", "Statement of financial position", "Cash book"],
        answer: 1
    },
    {
        question: "What is depreciation?",
        options: [
            "An increase in asset value",
            "The reduction in value of a non-current asset over time",
            "Money received from customers"
        ],
        answer: 1
    },
    {
        question: "Which account records money received and paid?",
        options: ["Cash book", "Sales ledger", "Purchases journal"],
        answer: 0
    },
    {
        question: "What is a trade receivable?",
        options: [
            "A person or business that owes the business money",
            "A person the business owes money to",
            "An owner of the business"
        ],
        answer: 0
    },
    {
        question: "Which of these is a current asset?",
        options: ["Buildings", "Inventory", "Long-term loan"],
        answer: 1
    },
    {
        question: "What is the purpose of a trial balance?",
        options: [
            "To calculate sales revenue",
            "To check the arithmetical accuracy of ledger balances",
            "To calculate depreciation"
        ],
        answer: 1
    },
    {
        question: "Which principle states that business and owner transactions are separate?",
        options: [
            "Business entity principle",
            "Going concern principle",
            "Consistency principle"
        ],
        answer: 0
    }
],

"Economics": [
    {
        question: "What is the basic economic problem?",
        options: [
            "Unlimited resources",
            "Scarcity",
            "Excess supply"
        ],
        answer: 1
    },
    {
        question: "What is opportunity cost?",
        options: [
            "The next best alternative forgone",
            "The total money spent",
            "The selling price of a product"
        ],
        answer: 0
    },
    {
        question: "Which factor of production receives wages?",
        options: ["Land", "Labour", "Capital"],
        answer: 1
    },
    {
        question: "What happens to demand when price falls, other things remaining equal?",
        options: [
            "Quantity demanded usually rises",
            "Quantity demanded falls",
            "Demand always disappears"
        ],
        answer: 0
    },
    {
        question: "Which institution controls the money supply in many economies?",
        options: ["Commercial shops", "Central bank", "Trade union"],
        answer: 1
    },
    {
        question: "What is inflation?",
        options: [
            "A general rise in the price level",
            "A fall in employment",
            "An increase in exports only"
        ],
        answer: 0
    },
    {
        question: "What is a public good?",
        options: [
            "A good that is non-excludable and non-rival",
            "A good sold only by private firms",
            "A good that is always free to produce"
        ],
        answer: 0
    },
    {
        question: "Which of these is a direct tax?",
        options: ["Value added tax", "Income tax", "Sales tax"],
        answer: 1
    },
    {
        question: "What does an increase in supply usually do to equilibrium price?",
        options: [
            "Raises it",
            "Lowers it",
            "Leaves it permanently unchanged"
        ],
        answer: 1
    },
    {
        question: "What is unemployment?",
        options: [
            "People working part-time",
            "People willing and able to work who cannot find a job",
            "People who have retired"
        ],
        answer: 1
    }
],

"Business Studies": [
    {
        question: "What is the main aim of most private-sector businesses?",
        options: [
            "To maximise profit",
            "To eliminate all competition",
            "To provide government services"
        ],
        answer: 0
    },
    {
        question: "What is market research?",
        options: [
            "Collecting information about customers and markets",
            "Calculating employee wages",
            "Recording business expenses"
        ],
        answer: 0
    },
    {
        question: "Which type of business is owned by one person?",
        options: ["Partnership", "Sole trader", "Public limited company"],
        answer: 1
    },
    {
        question: "What is a stakeholder?",
        options: [
            "A person or group affected by business activities",
            "Only the business owner",
            "Only the customers"
        ],
        answer: 0
    },
    {
        question: "What does advertising aim to do?",
        options: [
            "Increase awareness and encourage sales",
            "Reduce product quality",
            "Increase production costs only"
        ],
        answer: 0
    },
    {
        question: "What is a business plan?",
        options: [
            "A document outlining business objectives and how to achieve them",
            "A list of customer complaints",
            "A record of daily attendance"
        ],
        answer: 0
    },
    {
        question: "Which department is responsible for recruiting employees?",
        options: ["Marketing", "Human resources", "Production"],
        answer: 1
    },
    {
        question: "What is added value?",
        options: [
            "The difference between selling price and the cost of bought-in materials",
            "Total employee wages",
            "The amount of tax paid"
        ],
        answer: 0
    },
    {
        question: "What is the purpose of quality control?",
        options: [
            "To check products meet required standards",
            "To increase the number of competitors",
            "To reduce customer service"
        ],
        answer: 0
    },
    {
        question: "What is cash flow?",
        options: [
            "The movement of money into and out of a business",
            "The total value of buildings",
            "The number of products sold"
        ],
        answer: 0
    }
],

      
        "Mathematics": [

            // CORE QUESTIONS
            {
                question: "What is 25% of 200?",
                options: ["25", "50", "75"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "Solve: 3x + 5 = 20.",
                options: ["x = 3", "x = 5", "x = 10"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "What is the area of a rectangle with length 8 cm and width 5 cm?",
                options: ["13 cm²", "40 cm²", "26 cm²"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "Evaluate: 7² - 5².",
                options: ["24", "14", "49"],
                answer: 0,
                tier: "Core"
            },
            {
                question: "Convert 0.75 into a fraction in its simplest form.",
                options: ["3/4", "1/4", "7/10"],
                answer: 0,
                tier: "Core"
            },
            {
                question: "What is the mean of 4, 6, 8 and 10?",
                options: ["6", "7", "8"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "Find the circumference of a circle with radius 7 cm. Use π = 22/7.",
                options: ["22 cm", "44 cm", "154 cm"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "Simplify: 4a + 3a - 2a.",
                options: ["5a", "9a", "7a"],
                answer: 0,
                tier: "Core"
            },
            {
                question: "What is the probability of getting a head when a fair coin is tossed?",
                options: ["1/4", "1/2", "1"],
                answer: 1,
                tier: "Core"
            },
            {
                question: "Find the next number: 3, 6, 9, 12, ...",
                options: ["14", "15", "18"],
                answer: 1,
                tier: "Core"
            },

            // EXTENDED QUESTIONS
            {
                question: "Solve: x² - 5x + 6 = 0.",
                options: [
                    "x = 2 or x = 3",
                    "x = -2 or x = -3",
                    "x = 1 or x = 6"
                ],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "Differentiate y = 3x² + 4x - 7.",
                options: [
                    "6x + 4",
                    "3x + 4",
                    "6x² + 4"
                ],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "What is the gradient of 2y = 6x + 8?",
                options: ["2", "3", "6"],
                answer: 1,
                tier: "Extended"
            },
            {
                question: "Simplify: (x² - 9)/(x - 3), where x ≠ 3.",
                options: ["x - 3", "x + 3", "x² + 3"],
                answer: 1,
                tier: "Extended"
            },
            {
                question: "Find the exact value of sin 30°.",
                options: ["1/2", "√3/2", "1"],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "Solve simultaneously: x + y = 10 and x - y = 2.",
                options: [
                    "x = 6, y = 4",
                    "x = 4, y = 6",
                    "x = 5, y = 5"
                ],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "What is the discriminant of ax² + bx + c = 0?",
                options: [
                    "b² - 4ac",
                    "b² + 4ac",
                    "4ac - b"
                ],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "Find the stationary point of y = x² - 6x + 5.",
                options: [
                    "(3, -4)",
                    "(-3, 4)",
                    "(6, 5)"
                ],
                answer: 0,
                tier: "Extended"
            },
            {
                question: "If log₁₀ x = 2, what is x?",
                options: ["10", "20", "100"],
                answer: 2,
                tier: "Extended"
            },
            {
                question: "A vector a = (3, 4). Find its magnitude.",
                options: ["5", "7", "25"],
                answer: 0,
                tier: "Extended"
            }

        ]
    },

    
    "AS Level": {

        "Physics": [
            {
                question: "What is the SI unit of momentum?",
                options: ["kg m/s", "Newton", "Joule"],
                answer: 0
            },
            {
                question: "What is the gradient of a displacement-time graph?",
                options: ["Acceleration", "Velocity", "Force"],
                answer: 1
            },
            {
                question: "Which law explains the relationship between force and acceleration?",
                options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law"],
                answer: 1
            },
            {
                question: "What is the SI unit of power?",
                options: ["Watt", "Joule", "Newton"],
                answer: 0
            },
            {
                question: "What is the formula for kinetic energy?",
                options: ["mv", "½mv²", "mgh"],
                answer: 1
            },
            {
                question: "What does the area under a velocity-time graph represent?",
                options: ["Acceleration", "Displacement", "Force"],
                answer: 1
            },
            {
                question: "What is the SI unit of electric charge?",
                options: ["Ampere", "Coulomb", "Volt"],
                answer: 1
            },
            {
                question: "Which quantity is conserved in an isolated system during a collision?",
                options: ["Momentum", "Speed", "Kinetic energy in every collision"],
                answer: 0
            },
            {
                question: "What is the equation for density?",
                options: ["Mass × volume", "Mass / volume", "Volume / mass"],
                answer: 1
            },
            {
                question: "What is the period of a wave?",
                options: [
                    "Number of waves per second",
                    "Time taken for one complete cycle",
                    "Distance between two crests"
                ],
                answer: 1
            }
        ],

        "Chemistry": [
            {
                question: "What is the Avogadro constant approximately?",
                options: ["6.02 × 10²³", "3.00 × 10⁸", "9.81"],
                answer: 0
            },
            {
                question: "What is the oxidation state of oxygen in most compounds?",
                options: ["+2", "-2", "0"],
                answer: 1
            },
            {
                question: "Which type of bonding involves electrostatic attraction between oppositely charged ions?",
                options: ["Covalent", "Ionic", "Metallic"],
                answer: 1
            },
            {
                question: "What is the shape of a methane molecule?",
                options: ["Linear", "Trigonal planar", "Tetrahedral"],
                answer: 2
            },
            {
                question: "What is the pH of a neutral solution at 25°C?",
                options: ["0", "7", "14"],
                answer: 1
            },
            {
                question: "Which particle determines the identity of an element?",
                options: ["Proton", "Neutron", "Electron"],
                answer: 0
            },
            {
                question: "What is the general formula of alkanes?",
                options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂"],
                answer: 1
            },
            {
                question: "What happens to the rate of reaction when temperature increases?",
                options: ["Usually increases", "Always decreases", "Remains unchanged"],
                answer: 0
            },
            {
                question: "Which apparatus is commonly used to measure gas volume?",
                options: ["Burette", "Gas syringe", "Balance"],
                answer: 1
            },
            {
                question: "What is the conjugate acid of NH₃?",
                options: ["NH₂⁻", "NH₄⁺", "NO₃⁻"],
                answer: 1
            }
        ],

        "Biology": [
            {
                question: "Which organelle is the main site of aerobic respiration?",
                options: ["Ribosome", "Mitochondrion", "Chloroplast"],
                answer: 1
            },
            {
                question: "What is the function of ribosomes?",
                options: ["Protein synthesis", "Photosynthesis", "Lipid storage"],
                answer: 0
            },
            {
                question: "Which molecule carries genetic information?",
                options: ["ATP", "DNA", "Glucose"],
                answer: 1
            },
            {
                question: "What is the main function of the cell membrane?",
                options: [
                    "Controls movement of substances",
                    "Produces energy",
                    "Stores starch"
                ],
                answer: 0
            },
            {
                question: "Which process produces genetically identical daughter cells?",
                options: ["Meiosis", "Mitosis", "Fertilisation"],
                answer: 1
            },
            {
                question: "What is the role of ATP in cells?",
                options: ["Energy transfer", "Genetic inheritance", "Oxygen transport"],
                answer: 0
            },
            {
                question: "Which blood vessel carries blood away from the heart?",
                options: ["Vein", "Artery", "Capillary"],
                answer: 1
            },
            {
                question: "Which enzyme breaks down proteins?",
                options: ["Amylase", "Lipase", "Protease"],
                answer: 2
            },
            {
                question: "What is osmosis?",
                options: [
                    "Movement of water through a partially permeable membrane",
                    "Movement of proteins using ATP",
                    "Movement of oxygen into the blood"
                ],
                answer: 0
            },
            {
                question: "Where does translation occur?",
                options: ["Nucleus", "Ribosome", "Golgi apparatus"],
                answer: 1
            }
        ],

        "Accounting": [
            {
                question: "What is the accounting equation?",
                options: [
                    "Assets = Capital + Liabilities",
                    "Assets = Income - Expenses",
                    "Capital = Assets + Liabilities"
                ],
                answer: 0
            },
            {
                question: "What is a trial balance used for?",
                options: [
                    "Checking the arithmetical accuracy of ledger balances",
                    "Calculating gross profit",
                    "Recording credit sales"
                ],
                answer: 0
            },
            {
                question: "What is gross profit?",
                options: [
                    "Revenue minus cost of sales",
                    "Revenue minus all expenses",
                    "Assets minus liabilities"
                ],
                answer: 0
            },
            {
                question: "Which account records credit sales?",
                options: ["Sales journal", "Purchases journal", "Petty cash book"],
                answer: 0
            },
            {
                question: "What is depreciation?",
                options: [
                    "The allocation of an asset's depreciable amount over its useful life",
                    "An increase in asset value",
                    "A payment to suppliers"
                ],
                answer: 0
            },
            {
                question: "What is a current liability?",
                options: [
                    "A debt expected to be settled within one year",
                    "A building owned by the business",
                    "The owner's capital"
                ],
                answer: 0
            },
            {
                question: "Which error does not affect the agreement of a trial balance?",
                options: ["Error of omission", "Wrong addition", "One-sided entry"],
                answer: 0
            },
            {
                question: "What is the purpose of a bank reconciliation statement?",
                options: [
                    "To explain differences between cash book and bank statement balances",
                    "To calculate depreciation",
                    "To record inventory"
                ],
                answer: 0
            },
            {
                question: "What is a provision for doubtful debts?",
                options: [
                    "An estimate of receivables that may not be collected",
                    "A payment received in advance",
                    "A non-current asset"
                ],
                answer: 0
            },
            {
                question: "What is working capital?",
                options: [
                    "Current assets minus current liabilities",
                    "Non-current assets minus capital",
                    "Revenue minus expenses"
                ],
                answer: 0
            }
        ],

        "Economics": [
            {
                question: "What is price elasticity of demand?",
                options: [
                    "Responsiveness of quantity demanded to a change in price",
                    "Change in supply caused by income",
                    "Total revenue earned by firms"
                ],
                answer: 0
            },
            {
                question: "What is a normal good?",
                options: [
                    "A good whose demand rises when income rises",
                    "A good with zero demand",
                    "A good supplied only by government"
                ],
                answer: 0
            },
            {
                question: "What is the opportunity cost of a decision?",
                options: [
                    "The next best alternative forgone",
                    "The total money earned",
                    "The market price"
                ],
                answer: 0
            },
            {
                question: "What is meant by productive efficiency?",
                options: [
                    "Producing at the lowest possible average cost",
                    "Producing at the highest possible price",
                    "Producing without using labour"
                ],
                answer: 0
            },
            {
                question: "Which market structure has many firms selling identical products?",
                options: ["Perfect competition", "Monopoly", "Oligopoly"],
                answer: 0
            },
            {
                question: "What is inflation?",
                options: [
                    "A sustained increase in the general price level",
                    "A fall in national output",
                    "An increase in unemployment only"
                ],
                answer: 0
            },
            {
                question: "What is the main purpose of a progressive tax?",
                options: [
                    "Higher-income earners pay a higher proportion of income",
                    "Everyone pays the same amount",
                    "Only businesses pay tax"
                ],
                answer: 0
            },
            {
                question: "What is a negative externality?",
                options: [
                    "A cost imposed on a third party",
                    "A benefit received by consumers",
                    "A reduction in production costs"
                ],
                answer: 0
            },
            {
                question: "What does GDP measure?",
                options: [
                    "The value of final goods and services produced within a country",
                    "The total population of a country",
                    "The value of imports only"
                ],
                answer: 0
            },
            {
                question: "What is monetary policy mainly concerned with?",
                options: [
                    "Interest rates and money supply",
                    "Government spending on schools only",
                    "Import quotas"
                ],
                answer: 0
            }
        ],

        "Business Studies": [
            {
                question: "What is the main purpose of a business plan?",
                options: [
                    "To set out objectives and how they will be achieved",
                    "To record only employee attendance",
                    "To list competitors' salaries"
                ],
                answer: 0
            },
            {
                question: "What is market segmentation?",
                options: [
                    "Dividing a market into groups of customers",
                    "Increasing production costs",
                    "Removing all competitors"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of a cash flow forecast?",
                options: [
                    "To predict cash inflows and outflows",
                    "To calculate employee performance",
                    "To measure market share only"
                ],
                answer: 0
            },
            {
                question: "What is leadership?",
                options: [
                    "Influencing and guiding people towards objectives",
                    "Recording financial transactions",
                    "Setting product prices only"
                ],
                answer: 0
            },
            {
                question: "What is a competitive advantage?",
                options: [
                    "A feature that makes a business more competitive",
                    "A business with no customers",
                    "A compulsory government payment"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of quality assurance?",
                options: [
                    "Preventing defects through planned processes",
                    "Checking only finished products",
                    "Reducing all employee training"
                ],
                answer: 0
            },
            {
                question: "What is delegation?",
                options: [
                    "Giving responsibility and authority to another person",
                    "Removing all management roles",
                    "Transferring ownership to customers"
                ],
                answer: 0
            },
            {
                question: "What is market share?",
                options: [
                    "A firm's sales as a proportion of total market sales",
                    "The total number of employees",
                    "The amount of tax paid"
                ],
                answer: 0
            },
            {
                question: "What is the break-even point?",
                options: [
                    "The level of output where total revenue equals total costs",
                    "The point where profit is highest",
                    "The point where fixed costs become zero"
                ],
                answer: 0
            },
            {
                question: "What is internal recruitment?",
                options: [
                    "Filling a vacancy using an existing employee",
                    "Hiring someone from another company",
                    "Using an employment agency"
                ],
                answer: 0
            }
        ],

        "Mathematics": [
            {
                question: "Differentiate y = 5x³.",
                options: ["15x²", "5x²", "15x³"],
                answer: 0
            },
            {
                question: "Evaluate ∫ 4x³ dx.",
                options: ["12x² + C", "x⁴ + C", "4x⁴ + C"],
                answer: 1
            },
            {
                question: "What is the gradient of y = 7x - 3?",
                options: ["-3", "7", "4"],
                answer: 1
            },
            {
                question: "Solve: 2x² - 8 = 0.",
                options: ["x = ±2", "x = ±4", "x = 2 only"],
                answer: 0
            },
            {
                question: "What is sin 90°?",
                options: ["0", "1/2", "1"],
                answer: 2
            },
            {
                question: "What is the discriminant of ax² + bx + c = 0?",
                options: ["b² - 4ac", "b² + 4ac", "4ac - b"],
                answer: 0
            },
            {
                question: "If f(x) = 2x + 5, find f(3).",
                options: ["8", "11", "15"],
                answer: 1
            },
            {
                question: "What is the value of log₁₀ 1000?",
                options: ["2", "3", "10"],
                answer: 1
            },
            {
                question: "What is the derivative of sin x?",
                options: ["cos x", "-cos x", "-sin x"],
                answer: 0
            },
            {
                question: "Find the sum of the first 5 terms of the arithmetic sequence 2, 5, 8, 11, ...",
                options: ["35", "40", "45"],
                answer: 0
            }
        ]

    },

       "A Level": {

        "Physics": [
            {
                question: "What is the SI unit of electric field strength?",
                options: ["N/C", "J/C", "C/N"],
                answer: 0
            },
            {
                question: "What is the equation for centripetal acceleration?",
                options: ["v²/r", "vr", "r/v²"],
                answer: 0
            },
            {
                question: "What is the gradient of a displacement-time graph?",
                options: ["Acceleration", "Velocity", "Force"],
                answer: 1
            },
            {
                question: "Which law describes electromagnetic induction?",
                options: ["Faraday's law", "Newton's law", "Hooke's law"],
                answer: 0
            },
            {
                question: "What is the equation for gravitational potential energy near Earth's surface?",
                options: ["mgh", "½mv²", "Fv"],
                answer: 0
            },
            {
                question: "What happens to the resistance of a thermistor as temperature increases?",
                options: [
                    "It usually decreases",
                    "It always increases",
                    "It remains constant"
                ],
                answer: 0
            },
            {
                question: "What is the relationship between momentum and impulse?",
                options: [
                    "Impulse equals change in momentum",
                    "Impulse equals mass divided by velocity",
                    "Impulse equals kinetic energy"
                ],
                answer: 0
            },
            {
                question: "What is the SI unit of magnetic flux density?",
                options: ["Tesla", "Weber", "Henry"],
                answer: 0
            },
            {
                question: "What is the equation for the energy of a photon?",
                options: ["E = hf", "E = mc", "E = mv"],
                answer: 0
            },
            {
                question: "What is simple harmonic motion?",
                options: [
                    "Motion where acceleration is proportional to displacement and directed towards equilibrium",
                    "Motion at constant speed in a straight line",
                    "Motion with constant acceleration in one direction"
                ],
                answer: 0
            }
        ],

        "Chemistry": [
            {
                question: "What is the standard enthalpy change of formation?",
                options: [
                    "Enthalpy change when one mole of a compound forms from its elements in their standard states",
                    "Energy needed to break all bonds in a compound",
                    "Energy released when one mole of gas dissolves"
                ],
                answer: 0
            },
            {
                question: "What is the shape of a benzene molecule?",
                options: ["Tetrahedral", "Planar hexagonal", "Trigonal pyramidal"],
                answer: 1
            },
            {
                question: "Which reagent is used to test for aldehydes?",
                options: ["Tollens' reagent", "Bromine water", "Limewater"],
                answer: 0
            },
            {
                question: "What is the oxidation state of manganese in MnO₄⁻?",
                options: ["+5", "+6", "+7"],
                answer: 2
            },
            {
                question: "What is the function of a catalyst in a reversible reaction?",
                options: [
                    "It increases the rate of both forward and reverse reactions",
                    "It changes the equilibrium position",
                    "It increases the equilibrium constant"
                ],
                answer: 0
            },
            {
                question: "Which type of reaction occurs when an alkene reacts with bromine?",
                options: ["Addition", "Substitution", "Elimination"],
                answer: 0
            },
            {
                question: "What is the conjugate base of H₂SO₄ after losing one proton?",
                options: ["SO₄²⁻", "HSO₄⁻", "H₃SO₄⁺"],
                answer: 1
            },
            {
                question: "What does a high value of equilibrium constant Kc indicate?",
                options: [
                    "Products are favoured at equilibrium",
                    "Reactants are favoured at equilibrium",
                    "The reaction cannot occur"
                ],
                answer: 0
            },
            {
                question: "Which mechanism is typical of benzene reactions?",
                options: [
                    "Electrophilic substitution",
                    "Nucleophilic addition",
                    "Free-radical addition"
                ],
                answer: 0
            },
            {
                question: "What is the unit of rate of reaction when concentration is measured in mol dm⁻³ and time in seconds?",
                options: ["mol dm⁻³ s⁻¹", "mol² dm⁻⁶", "s mol dm⁻³"],
                answer: 0
            }
        ],

        "Biology": [
            {
                question: "Which enzyme joins Okazaki fragments during DNA replication?",
                options: ["DNA ligase", "DNA helicase", "RNA polymerase"],
                answer: 0
            },
            {
                question: "What is the role of ATP synthase?",
                options: [
                    "Synthesises ATP using a proton gradient",
                    "Breaks down DNA",
                    "Transports oxygen"
                ],
                answer: 0
            },
            {
                question: "Where does the Calvin cycle take place?",
                options: ["Stroma of chloroplast", "Thylakoid membrane", "Mitochondrial matrix"],
                answer: 0
            },
            {
                question: "What is the function of myelin in neurones?",
                options: [
                    "Increases the speed of nerve impulse transmission",
                    "Produces neurotransmitters",
                    "Connects muscles to bones"
                ],
                answer: 0
            },
            {
                question: "Which type of selection favours individuals at both extremes of a characteristic?",
                options: ["Directional", "Stabilising", "Disruptive"],
                answer: 2
            },
            {
                question: "What is the role of a promoter in gene expression?",
                options: [
                    "A DNA region where RNA polymerase binds to begin transcription",
                    "A protein that destroys mRNA",
                    "A region that stops DNA replication"
                ],
                answer: 0
            },
            {
                question: "Which cells produce antibodies?",
                options: ["Plasma cells", "Red blood cells", "Platelets"],
                answer: 0
            },
            {
                question: "What is the main function of the loop of Henle?",
                options: [
                    "Establishes a concentration gradient in the kidney medulla",
                    "Produces insulin",
                    "Filters proteins from blood"
                ],
                answer: 0
            },
            {
                question: "What is the role of NAD in respiration?",
                options: [
                    "Acts as a hydrogen and electron carrier",
                    "Stores genetic information",
                    "Breaks down starch directly"
                ],
                answer: 0
            },
            {
                question: "What is genetic drift?",
                options: [
                    "Random changes in allele frequencies in a population",
                    "Movement of organisms between habitats",
                    "Deliberate selection by humans"
                ],
                answer: 0
            }
        ],

        "Accounting": [
            {
                question: "What is the purpose of an income statement?",
                options: [
                    "To calculate profit or loss for an accounting period",
                    "To show assets and liabilities on one date",
                    "To record only cash transactions"
                ],
                answer: 0
            },
            {
                question: "What is the current ratio?",
                options: [
                    "Current assets / Current liabilities",
                    "Gross profit / Revenue",
                    "Non-current assets / Capital"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of a suspense account?",
                options: [
                    "To temporarily record an unexplained difference in a trial balance",
                    "To record all credit sales",
                    "To calculate depreciation"
                ],
                answer: 0
            },
            {
                question: "What is the residual value of a non-current asset?",
                options: [
                    "Estimated disposal value at the end of its useful life",
                    "Original purchase price",
                    "Annual depreciation charge"
                ],
                answer: 0
            },
            {
                question: "What does a favourable variance indicate?",
                options: [
                    "Actual performance is better than budgeted",
                    "Actual performance is always worse than budgeted",
                    "The business has no expenses"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of partnership appropriation accounts?",
                options: [
                    "To show how profit is distributed between partners",
                    "To calculate sales revenue",
                    "To record purchases of inventory"
                ],
                answer: 0
            },
            {
                question: "What is the acid test ratio?",
                options: [
                    "(Current assets - Inventory) / Current liabilities",
                    "Inventory / Current assets",
                    "Net profit / Revenue"
                ],
                answer: 0
            },
            {
                question: "What is a capital expenditure?",
                options: [
                    "Expenditure on acquiring or improving non-current assets",
                    "Payment of monthly electricity bills",
                    "Payment of employee wages"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of an aged receivables analysis?",
                options: [
                    "To identify how long customers have owed money",
                    "To calculate depreciation",
                    "To measure inventory turnover"
                ],
                answer: 0
            },
            {
                question: "What is a limiting factor in budgeting?",
                options: [
                    "A resource that restricts the level of activity",
                    "A guaranteed increase in profit",
                    "An expense that never changes"
                ],
                answer: 0
            }
        ],

        "Economics": [
            {
                question: "What is the marginal propensity to consume?",
                options: [
                    "The proportion of additional income spent on consumption",
                    "The proportion of income paid as tax",
                    "The total amount saved"
                ],
                answer: 0
            },
            {
                question: "What is the multiplier effect?",
                options: [
                    "An initial change in spending causing a larger change in national income",
                    "A fall in the money supply",
                    "A rise in import prices only"
                ],
                answer: 0
            },
            {
                question: "What is allocative efficiency?",
                options: [
                    "Resources are allocated where price equals marginal cost",
                    "Firms produce at the highest possible average cost",
                    "All firms earn equal profits"
                ],
                answer: 0
            },
            {
                question: "What is the main aim of supply-side policies?",
                options: [
                    "Increase the productive capacity of the economy",
                    "Reduce the size of the labour force",
                    "Increase imports only"
                ],
                answer: 0
            },
            {
                question: "What is a regressive tax?",
                options: [
                    "A tax taking a larger proportion of income from lower-income earners",
                    "A tax with a higher rate for higher incomes",
                    "A tax paid only by companies"
                ],
                answer: 0
            },
            {
                question: "What is meant by the terms of trade?",
                options: [
                    "The ratio of export prices to import prices",
                    "The total value of government spending",
                    "The difference between wages and profits"
                ],
                answer: 0
            },
            {
                question: "What is a current account deficit?",
                options: [
                    "When current account debits exceed credits",
                    "When government revenue exceeds spending",
                    "When exports exceed imports"
                ],
                answer: 0
            },
            {
                question: "What is the natural rate of unemployment?",
                options: [
                    "Unemployment associated with frictional and structural factors",
                    "Zero unemployment",
                    "Only seasonal unemployment"
                ],
                answer: 0
            },
            {
                question: "What is the main effect of an increase in interest rates?",
                options: [
                    "Borrowing becomes more expensive",
                    "Borrowing becomes free",
                    "The exchange rate must fall"
                ],
                answer: 0
            },
            {
                question: "What is meant by comparative advantage?",
                options: [
                    "Producing a good at a lower opportunity cost",
                    "Producing more goods using more resources",
                    "Having the largest workforce"
                ],
                answer: 0
            }
        ],

        "Business Studies": [
            {
                question: "What is corporate culture?",
                options: [
                    "The shared values, beliefs and practices within an organisation",
                    "The legal ownership of a business",
                    "The total value of business assets"
                ],
                answer: 0
            },
            {
                question: "What is strategic management?",
                options: [
                    "Setting long-term objectives and deciding how to achieve them",
                    "Recording daily attendance",
                    "Setting individual employee lunch breaks"
                ],
                answer: 0
            },
            {
                question: "What is lean production?",
                options: [
                    "Reducing waste while maintaining value",
                    "Increasing unused inventory",
                    "Producing without quality checks"
                ],
                answer: 0
            },
            {
                question: "What is a hostile takeover?",
                options: [
                    "An acquisition opposed by the target company's management",
                    "A merger agreed by all shareholders",
                    "A business closing voluntarily"
                ],
                answer: 0
            },
            {
                question: "What is a transformational leadership style?",
                options: [
                    "Inspiring employees through a shared vision and change",
                    "Making every decision without employee input",
                    "Avoiding all organisational change"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of a SWOT analysis?",
                options: [
                    "To assess strengths, weaknesses, opportunities and threats",
                    "To calculate only production costs",
                    "To record employee working hours"
                ],
                answer: 0
            },
            {
                question: "What is price discrimination?",
                options: [
                    "Charging different prices to different customers for the same product or service",
                    "Charging every customer the same price",
                    "Selling products below production cost in every case"
                ],
                answer: 0
            },
            {
                question: "What is organisational restructuring?",
                options: [
                    "Changing the structure of roles, departments or reporting relationships",
                    "Increasing product packaging",
                    "Changing the colour of a company logo"
                ],
                answer: 0
            },
            {
                question: "What is a stakeholder conflict?",
                options: [
                    "A situation where stakeholder objectives are incompatible",
                    "A situation where all stakeholders have identical aims",
                    "A business with no external influences"
                ],
                answer: 0
            },
            {
                question: "What is the purpose of contingency planning?",
                options: [
                    "Preparing responses to possible unexpected events",
                    "Guaranteeing that no risks occur",
                    "Replacing all business objectives"
                ],
                answer: 0
            }
        ],

        "Mathematics": [
            {
                question: "Differentiate y = 4x³ - 2x² + 5.",
                options: [
                    "12x² - 4x",
                    "12x³ - 4x",
                    "4x² - 2x"
                ],
                answer: 0
            },
            {
                question: "Evaluate ∫(6x² + 4x) dx.",
                options: [
                    "2x³ + 2x² + C",
                    "12x + 4 + C",
                    "6x³ + 4x² + C"
                ],
                answer: 0
            },
            {
                question: "What is the derivative of e^(3x)?",
                options: [
                    "e^(3x)",
                    "3e^(3x)",
                    "3e^x"
                ],
                answer: 1
            },
            {
                question: "Solve: ln(x) = 2.",
                options: ["x = e²", "x = 2e", "x = ln(2)"],
                answer: 0
            },
            {
                question: "What is the magnitude of the vector (6, 8)?",
                options: ["10", "14", "100"],
                answer: 0
            },
            {
                question: "What is the sum of the first n terms of an arithmetic progression?",
                options: [
                    "n/2 [2a + (n - 1)d]",
                    "arⁿ",
                    "a/(1 - r)"
                ],
                answer: 0
            },
            {
                question: "What is the derivative of cos x?",
                options: ["sin x", "-sin x", "cos x"],
                answer: 1
            },
            {
                question: "If z = 3 + 4i, what is its modulus?",
                options: ["5", "7", "25"],
                answer: 0
            },
            {
                question: "What is the value of the determinant of the matrix [[a,b],[c,d]]?",
                options: ["ad - bc", "ab - cd", "ac - bd"],
                answer: 0
            },
            {
                question: "What is the general solution of dy/dx = ky?",
                options: [
                    "y = Ae^(kx)",
                    "y = kx + A",
                    "y = A/kx"
                ],
                answer: 0
            }
        ]

    }
};

// ======================================
// OPEN SUBJECT PAGE
// ======================================

function openSubject(subjectName) {
    window.location.href =
        "subject.html?subject=" + subjectName;
}


// ======================================
// LOGOUT
// ======================================

const logoutButton = document.getElementById("logout");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        localStorage.clear();
    });
}


// ======================================
// SUBJECT STUDY PAGE
// ======================================

const subjectTitle = document.getElementById("subject-title");

if (subjectTitle) {

    const params = new URLSearchParams(window.location.search);
    const subjectName = params.get("subject") || "Subject";

    const grade = localStorage.getItem("studentGrade") || "";

    const savedSubjects = JSON.parse(
        localStorage.getItem("studentSubjects") || "[]"
    );

    const currentSubject = savedSubjects.find(subject => {
        return (typeof subject === "string" ? subject : subject.name)
            === subjectName;
    });

    if (!currentSubject) {
        window.location.href = "index.html";
    } else {

        const subjectCode =
            typeof currentSubject === "string"
                ? ""
                : currentSubject.code;

        const subjectTier =
            typeof currentSubject === "string"
                ? ""
                : currentSubject.tier;

        subjectTitle.textContent = subjectName;

        document.getElementById("subject-grade").textContent = grade;

        document.getElementById("subject-details").textContent =
            "CAIE Code: " + subjectCode +
            (subjectTier ? " | " + subjectTier : "");

    }
}


// ======================================
// CHAPTER DATABASE
// ======================================

const chapterDatabase = {

    "IGCSE": {

        "Physics": [
            "Motion, Speed and Acceleration",
            "Forces and Momentum",
            "Energy, Work and Power",
            "Thermal Physics",
            "Properties of Waves",
            "Light",
            "Sound",
            "Electricity",
            "Magnetism",
            "Electromagnetism",
            "Atomic Physics",
            "Space Physics"
        ],

        "Chemistry": [
            "States of Matter",
            "Atoms, Elements and Compounds",
            "Stoichiometry",
            "Electrochemistry",
            "Chemical Energetics",
            "Chemical Reactions",
            "Acids, Bases and Salts",
            "The Periodic Table",
            "Metals",
            "Air and Water",
            "Sulfur",
            "Carbonates",
            "Organic Chemistry",
            "Experimental Techniques"
        ],

        "Biology": [
            "Characteristics and Classification",
            "Cell Structure",
            "Movement In and Out of Cells",
            "Biological Molecules",
            "Enzymes",
            "Plant Nutrition",
            "Human Nutrition",
            "Transport in Plants",
            "Transport in Animals",
            "Diseases and Immunity",
            "Gas Exchange",
            "Respiration",
            "Excretion",
            "Coordination and Response",
            "Drugs",
            "Reproduction",
            "Inheritance",
            "Variation and Selection",
            "Organisms and Their Environment",
            "Biotechnology"
        ],

        "Accounting": [
            "The Fundamentals of Accounting",
            "Sources and Recording of Data",
            "Verification of Accounting Records",
            "Accounting Procedures",
            "Preparation of Financial Statements",
            "Analysis and Interpretation",
            "Accounting Principles and Policies"
        ],

        "Economics": [
            "The Basic Economic Problem",
            "The Allocation of Resources",
            "Microeconomic Decision Makers",
            "Government and the Macroeconomy",
            "Economic Development",
            "International Trade and Globalisation"
        ],

        "Business Studies": [
            "Understanding Business Activity",
            "People in Business",
            "Marketing",
            "Operations Management",
            "Business Finance",
            "External Influences on Business Activity"
        ],

        "Business": [
            "Understanding Business Activity",
            "People in Business",
            "Marketing",
            "Operations Management",
            "Business Finance",
            "External Influences on Business Activity"
        ],

               "Mathematics": [
            "Number",
            "Algebra and Graphs",
            "Coordinate Geometry",
            "Geometry",
            "Mensuration",
            "Trigonometry",
            "Transformations and Vectors",
            "Probability",
            "Statistics"
        ],

        "Psychology": [
            "Memory and Forgetting",
            "Sleep and Dreams",
            "Prosocial Behaviour",
            "Visual Perception",
            "Motivation and Needs",
            "Language Development",
            "Research Methods"
        ],

        "Hindi as a Second Language": [
            "Reading Comprehension",
            "Writing Skills",
            "Listening Skills",
            "Grammar and Vocabulary",
            "Everyday Communication"
        ],

        "French – Foreign Language": [
            "Everyday Activities",
            "Personal and Social Life",
            "The World Around Us",
            "The World of Work",
            "The International World",
            "Grammar and Vocabulary"
        ],

        "First Language English (FLE)": [
            "Reading Comprehension",
            "Understanding Writer's Effects",
            "Directed Writing",
            "Composition",
            "Vocabulary and Language Skills"
        ],

        "English as a Second Language (ESL)": [
            "Reading",
            "Writing",
            "Listening",
            "Speaking",
            "Grammar and Vocabulary",
            "Everyday Communication"
        ]
    },

    // ======================================
    // AS LEVEL
    // ======================================

    "AS Level": {

        "Physics": [
            "Physical Quantities and Units",
            "Kinematics",
            "Dynamics",
            "Forces, Density and Pressure",
            "Work, Energy and Power",
            "Deformation of Solids",
            "Waves",
            "Superposition",
            "Electric Fields",
            "Capacitance",
            "Current of Electricity"
        ],

        "Chemistry": [
            "Atomic Structure",
            "Atoms, Molecules and Stoichiometry",
            "Chemical Bonding",
            "States of Matter",
            "Chemical Energetics",
            "Electrochemistry",
            "Equilibria",
            "Reaction Kinetics",
            "The Periodic Table",
            "Group 2",
            "Chemistry of Transition Elements",
            "An Introduction to Organic Chemistry",
            "Hydrocarbons",
            "Halogen Compounds",
            "Hydroxy Compounds",
            "Carbonyl Compounds",
            "Carboxylic Acids",
            "Nitrogen Compounds",
            "Polymerisation",
            "Analytical Techniques"
        ],

        "Biology": [
            "Cell Structure",
            "Biological Molecules",
            "Enzymes",
            "Cell Membranes and Transport",
            "The Mitotic Cell Cycle",
            "Nucleic Acids and Protein Synthesis",
            "Transport in Plants",
            "Transport in Mammals",
            "Gas Exchange",
            "Infectious Diseases",
            "Immunity",
            "Energy and Respiration",
            "Photosynthesis",
            "Homeostasis",
            "Control and Coordination",
            "Inheritance"
        ],

        "Accounting": [
            "The Accounting System",
            "Recording Financial Information",
            "Verification of Accounting Records",
            "Preparation of Financial Statements",
            "Adjustments to Financial Statements",
            "Accounting for Partnerships",
            "Analysis and Interpretation"
        ],

        "Economics": [
            "Basic Economic Ideas",
            "Resource Allocation",
            "Microeconomic Decision Makers",
            "The Price System",
            "Government Intervention",
            "The Macroeconomy",
            "Government Macroeconomic Policies"
        ],

        "Business": [
            "Business and Its Environment",
            "Human Resource Management",
            "Marketing",
            "Operations Management",
            "Finance and Accounting",
            "External Influences"
        ],

        "Business Studies": [
            "Business and Its Environment",
            "Human Resource Management",
            "Marketing",
            "Operations Management",
            "Finance and Accounting",
            "External Influences"
        ],

        "Mathematics": [
            "Quadratics",
            "Functions",
            "Coordinate Geometry",
            "Circular Measure",
            "Trigonometry",
            "Series",
            "Differentiation",
            "Integration",
            "Probability",
            "Statistical Distributions"
        ],

        "Hindi Language": [
            "Reading Comprehension",
            "Directed Writing",
            "Essay Writing",
            "Translation",
            "Grammar and Vocabulary",
            "Language Analysis"
        ],

        "Hindi Literature": [
            "Prose",
            "Poetry",
            "Literary Analysis",
            "Themes and Characters",
            "Language and Style",
            "Critical Appreciation"
        ],

        "French Language": [
            "Reading Comprehension",
            "Essay Writing",
            "Translation",
            "Grammar and Vocabulary",
            "Listening and Speaking Skills",
            "Language Analysis"
        ],

        "Psychology": [
            "Research Methods",
            "Core Studies",
            "Approaches and Perspectives",
            "Psychological Concepts",
            "Applications of Psychology"
        ],

        "English General Paper": [
            "The Environment",
            "Science and Technology",
            "Education",
            "Society and Culture",
            "Politics and Governance",
            "Economics",
            "Media",
            "Global Issues",
            "Essay Writing and Argumentation"
        ],

        "English Language": [
            "Text Analysis",
            "Directed Writing",
            "Writing for Different Audiences",
            "Language and Context",
            "Linguistic Frameworks",
            "Language Change",
            "Child Language Acquisition"
        ]
    },


    // ======================================
    // A LEVEL
    // ======================================

    "A Level": {

        "Physics": [
            "Circular Motion",
            "Gravitational Fields",
            "Temperature and Thermal Properties",
            "Ideal Gases",
            "Thermodynamics",
            "Oscillations",
            "Electric Fields",
            "Capacitance",
            "Magnetic Fields",
            "Electromagnetic Induction",
            "Alternating Currents",
            "Quantum Physics",
            "Nuclear Physics",
            "Medical Physics",
            "Astronomy and Cosmology"
        ],

        "Chemistry": [
            "Chemical Energetics",
            "Electrochemistry",
            "Equilibria",
            "Reaction Kinetics",
            "Group 2",
            "Chemistry of Transition Elements",
            "An Introduction to Organic Chemistry",
            "Hydrocarbons",
            "Halogen Compounds",
            "Hydroxy Compounds",
            "Carbonyl Compounds",
            "Carboxylic Acids and Derivatives",
            "Nitrogen Compounds",
            "Polymerisation",
            "Organic Synthesis",
            "Analytical Techniques"
        ],

        "Biology": [
            "Energy and Respiration",
            "Photosynthesis",
            "Homeostasis",
            "Control and Coordination",
            "Inheritance",
            "Selection and Evolution",
            "Classification and Biodiversity",
            "Conservation",
            "Genetic Technology"
        ],

        "Accounting": [
            "Financial Reporting",
            "Business Purchase and Merger",
            "Advanced Partnership Accounts",
            "Company Accounts",
            "Business Analysis",
            "Management Accounting",
            "Budgeting",
            "Standard Costing",
            "Investment Appraisal"
        ],

        "Economics": [
            "The Price System and Microeconomic Decision Making",
            "Government Microeconomic Intervention",
            "The Macroeconomy",
            "Government Macroeconomic Intervention",
            "International Economic Issues",
            "Economic Development"
        ],

        "Business": [
            "Business and Its Environment",
            "Human Resource Management",
            "Marketing",
            "Operations Management",
            "Finance and Accounting",
            "Strategic Management"
        ],

        "Business Studies": [
            "Business and Its Environment",
            "Human Resource Management",
            "Marketing",
            "Operations Management",
            "Finance and Accounting",
            "Strategic Management"
        ],

        "Mathematics": [
            "Functions",
            "Sequences and Series",
            "Differentiation",
            "Integration",
            "Numerical Solutions",
            "Vectors",
            "Differential Equations",
            "Complex Numbers",
            "Probability",
            "Statistical Distributions"
        ],

        "Hindi": [
            "Reading Comprehension",
            "Essay Writing",
            "Translation",
            "Language Analysis",
            "Literary and Cultural Contexts"
        ],

        "French Language": [
            "Reading Comprehension",
            "Essay Writing",
            "Translation",
            "Grammar and Vocabulary",
            "French Society",
            "French Culture",
            "Literary and Cultural Topics"
        ],

        "Psychology": [
            "Research Methods",
            "Psychological Approaches",
            "Biological Psychology",
            "Cognitive Psychology",
            "Learning Psychology",
            "Social Psychology",
            "Psychological Issues and Debates"
        ],

        "English Language": [
            "Text Analysis",
            "Directed Writing",
            "Writing for Different Audiences",
            "Language and Context",
            "Linguistic Frameworks",
            "Language Change",
            "Child Language Acquisition"
        ]
    }
};

    const notesOutlineDatabase = {
        "IGCSE": {

            "Physics": {

                "Motion, Speed and Acceleration": {
                    "1. Distance and Displacement": [
                        "<mark><b>CORE:</b> Distance is the total length of the path travelled. It is a scalar quantity.</mark>",
                        "<mark><b>CORE:</b> Displacement is the distance travelled in a specified direction from the starting point. It is a vector quantity.</mark>",
                        "<b>EXTENDED:</b> Displacement is the straight-line distance and direction from the starting point to the finishing point."
                    ],
                    "2. Speed and Velocity": [
                        "<mark><b>CORE:</b> Speed = distance / time.</mark>",
                        "<mark><b>CORE:</b> Average speed = total distance / total time.</mark>",
                        "<b>EXTENDED:</b> Velocity is speed in a specified direction. Velocity is a vector quantity."
                    ],
                    "3. Acceleration": [
                        "<mark><b>CORE:</b> Acceleration is the change in velocity per unit time.</mark>",
                        "<mark><b>CORE:</b> Acceleration = change in velocity / time taken.</mark>",
                        "<b>EXTENDED:</b> Negative acceleration is also called deceleration."
                    ],
                    "4. Motion Graphs": [
                        "<mark><b>CORE:</b> The gradient of a distance-time graph gives speed.</mark>",
                        "<mark><b>CORE:</b> A horizontal line on a distance-time graph represents an object at rest.</mark>",
                        "<b>EXTENDED:</b> The gradient of a speed-time graph gives acceleration. The area under a speed-time graph gives distance travelled."
                    ]
                },

                "Forces and Momentum": {
                    "1. Types of Forces": [
                        "<mark><b>CORE:</b> Forces can change the speed, direction or shape of an object.</mark>",
                        "<mark><b>CORE:</b> Contact forces require objects to touch. Non-contact forces act at a distance.</mark>",
                        "<b>EXTENDED:</b> Examples of non-contact forces include gravitational, magnetic and electrostatic forces."
                    ],
                    "2. Resultant Forces": [
                        "<mark><b>CORE:</b> The resultant force is the single force that has the same effect as all the forces acting together.</mark>",
                        "<mark><b>CORE:</b> If the resultant force is zero, an object remains at rest or continues moving at constant velocity.</mark>",
                        "<b>EXTENDED:</b> An unbalanced resultant force causes acceleration in the direction of the resultant force."
                    ],
                    "3. Mass and Weight": [
                        "<mark><b>CORE:</b> Mass is the amount of matter in an object, measured in kilograms (kg).</mark>",
                        "<mark><b>CORE:</b> Weight is the gravitational force acting on an object. Weight = mass × gravitational field strength.</mark>",
                        "<b>EXTENDED:</b> Mass remains constant, while weight changes with gravitational field strength."
                    ],
                    "4. Momentum": [
                        "<mark><b>CORE:</b> Momentum = mass × velocity.</mark>",
                        "<b>EXTENDED:</b> Momentum is a vector quantity and has the same direction as velocity.",
                        "<b>EXTENDED:</b> The principle of conservation of momentum states that total momentum before a collision equals total momentum after it, provided no resultant external force acts."
                    ]
                },

                "Energy, Work and Power": {
                    "1. Forms of Energy": [
                        "<mark><b>CORE:</b> Common energy stores include kinetic, gravitational potential, chemical, thermal, elastic and nuclear.</mark>",
                        "<mark><b>CORE:</b> Energy cannot be created or destroyed; it can only be transferred from one store to another.</mark>",
                        "<b>EXTENDED:</b> Energy may be transferred mechanically, electrically, by heating or by radiation."
                    ],
                    "2. Kinetic and Potential Energy": [
                        "<mark><b>CORE:</b> Kinetic energy is the energy an object has because of its motion.</mark>",
                        "<mark><b>CORE:</b> Gravitational potential energy is energy stored because of an object's position in a gravitational field.</mark>",
                        "<b>EXTENDED:</b> Kinetic energy = ½ × mass × speed².",
                        "<b>EXTENDED:</b> Change in gravitational potential energy = mass × gravitational field strength × change in height."
                    ],
                    "3. Work Done": [
                        "<mark><b>CORE:</b> Work is done when a force moves an object through a distance in the direction of the force.</mark>",
                        "<mark><b>CORE:</b> Work done = force × distance moved in the direction of the force.</mark>",
                        "<b>EXTENDED:</b> Work done is equal to the energy transferred."
                    ],
                    "4. Power": [
                        "<mark><b>CORE:</b> Power is the rate of energy transfer or work done.</mark>",
                        "<mark><b>CORE:</b> Power = energy transferred / time taken.</mark>",
                        "<b>EXTENDED:</b> Power = work done / time taken."
                    ],
                    "5. Efficiency": [
                        "<mark><b>CORE:</b> Efficiency = useful energy output / total energy input.</mark>",
                        "<b>EXTENDED:</b> Efficiency can also be calculated using useful power output divided by total power input. Multiply by 100 to obtain a percentage."
                    ]
                },

                "Thermal Physics": {
                    "1. Temperature": [
                        "<mark><b>CORE:</b> Temperature is a measure of how hot or cold an object is.</mark>",
                        "<mark><b>CORE:</b> Temperature is related to the average kinetic energy of particles.</mark>",
                        "<b>EXTENDED:</b> Temperature is measured using a thermometer."
                    ],
                    "2. Thermal Expansion": [
                        "<mark><b>CORE:</b> Most substances expand when heated and contract when cooled.</mark>",
                        "<mark><b>CORE:</b> Expansion occurs because particles move further apart on average.</mark>",
                        "<b>EXTENDED:</b> Gases generally expand more than liquids, and liquids expand more than solids for the same temperature rise."
                    ],
                    "3. Specific Heat Capacity": [
                        "<mark><b>CORE:</b> Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1°C.</mark>",
                        "<b>EXTENDED:</b> Energy = mass × specific heat capacity × temperature change."
                    ],
                    "4. Change of State": [
                        "<mark><b>CORE:</b> Melting changes a solid into a liquid. Boiling changes a liquid into a gas.</mark>",
                        "<mark><b>CORE:</b> During a change of state, temperature remains constant while energy is transferred.</mark>",
                        "<b>EXTENDED:</b> Specific latent heat is the energy required to change the state of 1 kg of a substance without changing its temperature."
                    ],
                    "5. Thermal Transfer": [
                        "<mark><b>CORE:</b> Thermal energy is transferred by conduction, convection and radiation.</mark>",
                        "<mark><b>CORE:</b> Conduction mainly occurs in solids. Convection occurs in fluids.</mark>",
                        "<b>EXTENDED:</b> Radiation is transferred by infrared electromagnetic waves and does not require a medium."
                    ]
                },

                "Properties of Waves": {
                    "1. Wave Properties": [
                        "<mark><b>CORE:</b> Waves transfer energy without transferring matter overall.</mark>",
                        "<mark><b>CORE:</b> Amplitude is the maximum displacement from the equilibrium position.</mark>",
                        "<mark><b>CORE:</b> Wavelength is the distance between two consecutive points in phase.</mark>",
                        "<b>EXTENDED:</b> Frequency is the number of complete waves passing a point each second."
                    ],
                    "2. Wave Equation": [
                        "<mark><b>CORE:</b> Wave speed = frequency × wavelength.</mark>",
                        "<b>EXTENDED:</b> Frequency is measured in hertz (Hz), wavelength in metres (m), and wave speed in metres per second (m/s)."
                    ],
                    "3. Transverse and Longitudinal Waves": [
                        "<mark><b>CORE:</b> In transverse waves, oscillations are perpendicular to the direction of energy transfer.</mark>",
                        "<mark><b>CORE:</b> In longitudinal waves, oscillations are parallel to the direction of energy transfer.</mark>",
                        "<b>EXTENDED:</b> Electromagnetic waves are transverse, while sound waves in air are longitudinal."
                    ]
                },

                "Light": {
                    "1. Reflection": [
                        "<mark><b>CORE:</b> Reflection is the bouncing back of light from a surface.</mark>",
                        "<mark><b>CORE:</b> The angle of incidence equals the angle of reflection.</mark>",
                        "<b>EXTENDED:</b> The incident ray, reflected ray and normal all lie in the same plane."
                    ],
                    "2. Refraction": [
                        "<mark><b>CORE:</b> Refraction is the change in direction of light when it passes between materials because its speed changes.</mark>",
                        "<mark><b>CORE:</b> Light bends towards the normal when it enters a more optically dense medium.</mark>",
                        "<b>EXTENDED:</b> Refractive index = speed of light in vacuum / speed of light in the medium."
                    ],
                    "3. Total Internal Reflection": [
                        "<b>EXTENDED:</b> Total internal reflection occurs when light travels from a more optically dense medium to a less optically dense medium and the angle of incidence exceeds the critical angle.",
                        "<b>EXTENDED:</b> At the critical angle, the angle of refraction is 90°."
                    ],
                    "4. Lenses": [
                        "<mark><b>CORE:</b> A converging lens brings parallel rays of light together at a principal focus.</mark>",
                        "<mark><b>CORE:</b> A diverging lens spreads parallel rays apart.</mark>",
                        "<b>EXTENDED:</b> Magnification = image height / object height."
                    ]
                },

                "Sound": {
                    "1. Production of Sound": [
                        "<mark><b>CORE:</b> Sound is produced by vibrating objects.</mark>",
                        "<mark><b>CORE:</b> Sound travels through a medium as a longitudinal wave.</mark>",
                        "<mark><b>CORE:</b> Sound cannot travel through a vacuum.</mark>"
                    ],
                    "2. Properties of Sound": [
                        "<mark><b>CORE:</b> Frequency determines the pitch of a sound.</mark>",
                        "<mark><b>CORE:</b> Amplitude is related to the loudness of a sound.</mark>",
                        "<b>EXTENDED:</b> The human audible frequency range is approximately 20 Hz to 20 000 Hz."
                    ],
                    "3. Echoes and Ultrasound": [
                        "<mark><b>CORE:</b> An echo is a reflected sound wave.</mark>",
                        "<b>EXTENDED:</b> Ultrasound has a frequency greater than 20 000 Hz.",
                        "<b>EXTENDED:</b> Ultrasound is used in medical imaging and distance measurement."
                    ]
                },

                "Electricity": {
                    "1. Electric Charge": [
                        "<mark><b>CORE:</b> There are two types of electric charge: positive and negative.</mark>",
                        "<mark><b>CORE:</b> Like charges repel and unlike charges attract.</mark>",
                        "<b>EXTENDED:</b> Charge is measured in coulombs (C)."
                    ],
                    "2. Electric Current": [
                        "<mark><b>CORE:</b> Electric current is the rate of flow of electric charge.</mark>",
                        "<mark><b>CORE:</b> Current = charge / time.</mark>",
                        "<b>EXTENDED:</b> Conventional current flows from positive to negative in the external circuit."
                    ],
                    "3. Potential Difference": [
                        "<mark><b>CORE:</b> Potential difference is the energy transferred per unit charge.</mark>",
                        "<mark><b>CORE:</b> Potential difference = energy transferred / charge.</mark>"
                    ],
                    "4. Resistance": [
                        "<mark><b>CORE:</b> Resistance is the opposition to the flow of electric current.</mark>",
                        "<mark><b>CORE:</b> Resistance = potential difference / current.</mark>",
                        "<b>EXTENDED:</b> For an ohmic conductor at constant temperature, current is directly proportional to potential difference."
                    ]
                },

                "Magnetism": {
                    "1. Magnetic Materials": [
                        "<mark><b>CORE:</b> Magnetic materials include iron, steel, nickel and cobalt.</mark>",
                        "<mark><b>CORE:</b> Magnets have a north pole and a south pole.</mark>",
                        "<mark><b>CORE:</b> Like poles repel and unlike poles attract.</mark>"
                    ],
                    "2. Magnetic Fields": [
                        "<mark><b>CORE:</b> A magnetic field is a region where a magnetic material or magnet experiences a force.</mark>",
                        "<mark><b>CORE:</b> Magnetic field lines go from north to south outside a magnet.</mark>",
                        "<b>EXTENDED:</b> Magnetic field lines never cross and are closer together where the field is stronger."
                    ],
                    "3. Induced Magnetism": [
                        "<mark><b>CORE:</b> An unmagnetised magnetic material can become magnetised when placed in a magnetic field.</mark>",
                        "<b>EXTENDED:</b> Soft iron is easily magnetised and demagnetised, while steel retains its magnetism."
                    ]
                },

                "Electromagnetism": {
                    "1. Magnetic Effect of Current": [
                        "<mark><b>CORE:</b> A current-carrying wire produces a magnetic field around it.</mark>",
                        "<mark><b>CORE:</b> The direction of the magnetic field depends on the direction of current.</mark>",
                        "<b>EXTENDED:</b> The right-hand grip rule can be used to determine the magnetic field direction around a straight wire."
                    ],
                    "2. Electromagnets": [
                        "<mark><b>CORE:</b> An electromagnet is a coil of wire that produces a magnetic field when current flows through it.</mark>",
                        "<mark><b>CORE:</b> Increasing the current or number of turns makes the electromagnet stronger.</mark>",
                        "<b>EXTENDED:</b> A soft iron core increases the strength of an electromagnet."
                    ],
                    "3. Electromagnetic Induction": [
                        "<b>EXTENDED:</b> An e.m.f. is induced when the magnetic flux linking a conductor changes.",
                        "<b>EXTENDED:</b> A faster rate of change of magnetic flux produces a larger induced e.m.f."
                    ]
                },

                "Atomic Physics": {
                    "1. Structure of the Atom": [
                        "<mark><b>CORE:</b> Atoms contain protons, neutrons and electrons.</mark>",
                        "<mark><b>CORE:</b> Protons have positive charge, electrons have negative charge and neutrons have no charge.</mark>",
                        "<mark><b>CORE:</b> Nearly all the mass of an atom is concentrated in its nucleus.</mark>"
                    ],
                    "2. Radioactivity": [
                        "<mark><b>CORE:</b> Radioactivity is the spontaneous emission of radiation from unstable atomic nuclei.</mark>",
                        "<mark><b>CORE:</b> Alpha, beta and gamma are the three main types of nuclear radiation.</mark>",
                        "<b>EXTENDED:</b> Alpha particles are strongly ionising and have low penetrating power. Gamma rays are weakly ionising and highly penetrating."
                    ],
                    "3. Half-life": [
                        "<mark><b>CORE:</b> Half-life is the time taken for the number of undecayed nuclei or the activity of a radioactive sample to fall to half its initial value.</mark>",
                        "<b>EXTENDED:</b> Radioactive decay is random and cannot be predicted for an individual nucleus."
                    ],
                    "4. Uses and Safety": [
                        "<mark><b>CORE:</b> Radioactive sources are used in medicine, industry and scientific research.</mark>",
                        "<mark><b>CORE:</b> Radiation can damage living cells.</mark>",
                        "<b>EXTENDED:</b> Exposure can be reduced by using shielding, increasing distance and reducing exposure time."
                    ]
                },

                "Space Physics": {
                    "1. The Solar System": [
                        "<mark><b>CORE:</b> The Solar System consists of the Sun and objects that orbit it.</mark>",
                        "<mark><b>CORE:</b> Planets orbit the Sun because of gravitational attraction.</mark>"
                    ],
                    "2. Stars": [
                        "<mark><b>CORE:</b> Stars produce energy through nuclear fusion.</mark>",
                        "<b>EXTENDED:</b> A star's life cycle depends mainly on its initial mass."
                    ],
                    "3. Galaxies and the Universe": [
                        "<mark><b>CORE:</b> A galaxy is a large collection of stars, gas and dust held together by gravity.</mark>",
                        "<mark><b>CORE:</b> The Universe contains billions of galaxies.</mark>",
                        "<b>EXTENDED:</b> Redshift in the light from distant galaxies provides evidence that the Universe is expanding."
                    ]
                }
            },

            "Chemistry": {

                "States of Matter": {
                    "1. Particle Theory": [
                        "<mark><b>CORE:</b> Solids have particles closely packed in fixed positions.</mark>",
                        "<mark><b>CORE:</b> Liquids have particles close together but able to move past one another.</mark>",
                        "<mark><b>CORE:</b> Gases have particles far apart and moving randomly.</mark>"
                    ],
                    "2. Changes of State": [
                        "<mark><b>CORE:</b> Melting is the change from solid to liquid. Freezing is the change from liquid to solid.</mark>",
                        "<mark><b>CORE:</b> Evaporation and boiling change a liquid into a gas.</mark>",
                        "<b>EXTENDED:</b> Sublimation is the direct change from solid to gas."
                    ],
                    "3. Diffusion": [
                        "<mark><b>CORE:</b> Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.</mark>",
                        "<b>EXTENDED:</b> Diffusion occurs faster at higher temperatures because particles have more kinetic energy."
                    ]
                },

                "Atoms, Elements and Compounds": {
                    "1. Atomic Structure": [
                        "<mark><b>CORE:</b> An atom contains protons, neutrons and electrons.</mark>",
                        "<mark><b>CORE:</b> The proton number is the number of protons in an atom.</mark>",
                        "<mark><b>CORE:</b> The nucleon number is the total number of protons and neutrons.</mark>"
                    ],
                    "2. Isotopes": [
                        "<mark><b>CORE:</b> Isotopes are atoms of the same element with the same proton number but different numbers of neutrons.</mark>",
                        "<b>EXTENDED:</b> Isotopes have similar chemical properties because they have the same electronic configuration."
                    ],
                    "3. Elements and Compounds": [
                        "<mark><b>CORE:</b> An element contains only one type of atom.</mark>",
                        "<mark><b>CORE:</b> A compound contains two or more elements chemically combined in fixed proportions.</mark>",
                        "<mark><b>CORE:</b> A mixture contains substances that are not chemically combined.</mark>"
                    ]
                },

                "Stoichiometry": {
                    "1. Chemical Formulae": [
                        "<mark><b>CORE:</b> A chemical formula shows the types and numbers of atoms in a substance.</mark>",
                        "<mark><b>CORE:</b> A balanced chemical equation has the same number of each type of atom on both sides.</mark>"
                    ],
                    "2. Relative Masses": [
                        "<mark><b>CORE:</b> Relative atomic mass (Ar) is the weighted average mass of an atom compared with 1/12 of the mass of a carbon-12 atom.</mark>",
                        "<mark><b>CORE:</b> Relative formula mass (Mr) is the sum of the relative atomic masses in a formula.</mark>"
                    ],
                    "3. The Mole": [
                        "<mark><b>CORE:</b> Amount of substance in moles = mass / molar mass.</mark>",
                        "<b>EXTENDED:</b> One mole contains approximately 6.02 × 10²³ particles."
                    ],
                    "4. Reacting Masses": [
                        "<mark><b>CORE:</b> A balanced equation gives the mole ratio of reacting substances.</mark>",
                        "<b>EXTENDED:</b> Use the mole ratio from the balanced equation to calculate reacting masses and product masses."
                    ]
                },

                "Electrochemistry": {
                    "1. Electrolysis": [
                        "<mark><b>CORE:</b> Electrolysis is the decomposition of an ionic compound using electricity.</mark>",
                        "<mark><b>CORE:</b> Positive ions move towards the negative cathode, while negative ions move towards the positive anode.</mark>",
                        "<mark><b>CORE:</b> Reduction occurs at the cathode and oxidation occurs at the anode.</mark>"
                    ],
                    "2. Electrodes": [
                        "<mark><b>CORE:</b> The cathode is the negative electrode in electrolysis.</mark>",
                        "<mark><b>CORE:</b> The anode is the positive electrode in electrolysis.</mark>",
                        "<b>EXTENDED:</b> In molten ionic compounds, the metal is produced at the cathode and the non-metal at the anode."
                    ],
                    "3. Applications": [
                        "<mark><b>CORE:</b> Electrolysis is used in metal extraction and electroplating.</mark>",
                        "<b>EXTENDED:</b> Electroplating coats an object with a thin layer of another metal."
                    ]
                },

                "Chemical Energetics": {
                    "1. Exothermic Reactions": [
                        "<mark><b>CORE:</b> Exothermic reactions release energy to the surroundings.</mark>",
                        "<mark><b>CORE:</b> The temperature of the surroundings increases during an exothermic reaction.</mark>",
                        "<b>EXTENDED:</b> The products have less chemical energy than the reactants."
                    ],
                    "2. Endothermic Reactions": [
                        "<mark><b>CORE:</b> Endothermic reactions absorb energy from the surroundings.</mark>",
                        "<mark><b>CORE:</b> The temperature of the surroundings decreases during an endothermic reaction.</mark>",
                        "<b>EXTENDED:</b> The products have more chemical energy than the reactants."
                    ],
                    "3. Energy Level Diagrams": [
                        "<b>EXTENDED:</b> Activation energy is the minimum energy that particles need to react.",
                        "<b>EXTENDED:</b> In an exothermic reaction, the energy change is negative. In an endothermic reaction, it is positive."
                    ]
                },

                "Chemical Reactions": {
                    "1. Rates of Reaction": [
                        "<mark><b>CORE:</b> The rate of reaction measures how quickly reactants are used up or products are formed.</mark>",
                        "<mark><b>CORE:</b> Increasing temperature, concentration, pressure for gases, or surface area can increase reaction rate.</mark>",
                        "<b>EXTENDED:</b> A catalyst increases reaction rate without being used up."
                    ],
                    "2. Collision Theory": [
                        "<mark><b>CORE:</b> Particles must collide for a reaction to occur.</mark>",
                        "<b>EXTENDED:</b> Successful collisions require sufficient energy to overcome the activation energy."
                    ],
                    "3. Reversible Reactions": [
                        "<mark><b>CORE:</b> Reversible reactions can proceed in both forward and backward directions.</mark>",
                        "<b>EXTENDED:</b> A dynamic equilibrium is reached in a closed system when forward and backward reaction rates are equal."
                    ]
                },

                "Acids, Bases and Salts": {
                    "1. Acids and Bases": [
                        "<mark><b>CORE:</b> Acids produce hydrogen ions (H⁺) in aqueous solution.</mark>",
                        "<mark><b>CORE:</b> Alkalis are soluble bases that produce hydroxide ions (OH⁻) in water.</mark>",
                        "<mark><b>CORE:</b> Acids have a pH below 7, neutral solutions have pH 7 and alkalis have pH above 7.</mark>"
                    ],
                    "2. Neutralisation": [
                        "<mark><b>CORE:</b> Acid + base → salt + water.</mark>",
                        "<mark><b>CORE:</b> Acid + carbonate → salt + water + carbon dioxide.</mark>",
                        "<b>EXTENDED:</b> The ionic equation for neutralisation is H⁺ + OH⁻ → H₂O."
                    ],
                    "3. Preparing Salts": [
                        "<mark><b>CORE:</b> Salts can be prepared by reacting acids with metals, bases or carbonates.</mark>",
                        "<b>EXTENDED:</b> Soluble salts can be obtained by crystallisation after preparing a suitable salt solution."
                    ]
                },

                "The Periodic Table": {
                    "1. Arrangement of Elements": [
                        "<mark><b>CORE:</b> Elements are arranged in order of increasing proton number.</mark>",
                        "<mark><b>CORE:</b> Elements in the same group have the same number of outer-shell electrons.</mark>",
                        "<mark><b>CORE:</b> Elements in the same period have the same number of occupied electron shells.</mark>"
                    ],
                    "2. Group Properties": [
                        "<mark><b>CORE:</b> Group 1 elements are called alkali metals.</mark>",
                        "<mark><b>CORE:</b> Group 7 elements are called halogens.</mark>",
                        "<b>EXTENDED:</b> Group 0 elements are noble gases and have full outer electron shells."
                    ],
                    "3. Periodic Trends": [
                        "<mark><b>CORE:</b> Elements in the same group have similar chemical properties.</mark>",
                        "<b>EXTENDED:</b> Reactivity trends depend on how easily atoms lose or gain electrons."
                    ]
                },

                "Metals": {
                    "1. Properties of Metals": [
                        "<mark><b>CORE:</b> Metals generally conduct heat and electricity.</mark>",
                        "<mark><b>CORE:</b> Metals are generally malleable and ductile.</mark>",
                        "<b>EXTENDED:</b> Most metals form positive ions by losing electrons."
                    ],
                    "2. Reactivity Series": [
                        "<mark><b>CORE:</b> The reactivity series arranges metals in order of their reactivity.</mark>",
                        "<mark><b>CORE:</b> A more reactive metal can displace a less reactive metal from its compound.</mark>",
                        "<b>EXTENDED:</b> Metals above carbon in the reactivity series are generally extracted by electrolysis."
                    ],
                    "3. Corrosion": [









                        "<mark><b>CORE:</b> Rusting is the corrosion of iron in the presence of oxygen and water.</mark>",
                        "<mark><b>CORE:</b> Painting, oiling and galvanising can prevent rusting.</mark>",
                        "<b>EXTENDED:</b> Galvanising coats iron or steel with zinc."
                    ]
                },

                "Air and Water": {
                    "1. Composition of Air": [
                        "<mark><b>CORE:</b> Air contains approximately 78% nitrogen and 21% oxygen.</mark>",
                        "<mark><b>CORE:</b> Air also contains small amounts of argon, carbon dioxide and other gases.</mark>"
                    ],
                    "2. Water": [
                        "<mark><b>CORE:</b> Water is essential for life and is a good solvent for many substances.</mark>",
                        "<mark><b>CORE:</b> Pure water can be tested using anhydrous copper(II) sulfate, which changes from white to blue.</mark>",
                        "<b>EXTENDED:</b> Water can be purified by distillation."
                    ],
                    "3. Pollution": [
                        "<mark><b>CORE:</b> Carbon dioxide contributes to global warming.</mark>",
                        "<mark><b>CORE:</b> Sulfur dioxide and nitrogen oxides contribute to acid rain.</mark>",
                        "<b>EXTENDED:</b> Carbon monoxide is poisonous because it reduces the blood's ability to carry oxygen."
                    ]
                },

                "Sulfur": {
                    "1. Sulfur and Its Compounds": [
                        "<mark><b>CORE:</b> Sulfur is a non-metal found naturally in the Earth's crust.</mark>",
                        "<mark><b>CORE:</b> Sulfur dioxide is produced when sulfur burns in oxygen.</mark>",
                        "<b>EXTENDED:</b> Sulfur dioxide can be oxidised to sulfur trioxide during the manufacture of sulfuric acid."
                    ],
                    "2. Acid Rain": [
                        "<mark><b>CORE:</b> Sulfur dioxide dissolves in rainwater and contributes to acid rain.</mark>",
                        "<mark><b>CORE:</b> Acid rain damages buildings, aquatic life and plants.</mark>",
                        "<b>EXTENDED:</b> Removing sulfur from fuels reduces sulfur dioxide emissions."
                    ]
                },

                "Carbonates": {
                    "1. Properties of Carbonates": [
                        "<mark><b>CORE:</b> Most carbonates react with acids to produce a salt, water and carbon dioxide.</mark>",
                        "<mark><b>CORE:</b> Carbon dioxide turns limewater milky.</mark>"
                    ],
                    "2. Thermal Decomposition": [
                        "<mark><b>CORE:</b> Many metal carbonates decompose when heated to form a metal oxide and carbon dioxide.</mark>",
                        "<b>EXTENDED:</b> Calcium carbonate decomposes to form calcium oxide and carbon dioxide."
                    ]
                },

                "Organic Chemistry": {
                    "1. Introduction to Organic Chemistry": [
                        "<mark><b>CORE:</b> Organic compounds are mainly compounds containing carbon.</mark>",
                        "<mark><b>CORE:</b> Hydrocarbons contain only carbon and hydrogen.</mark>",
                        "<b>EXTENDED:</b> Organic compounds can form a homologous series with similar chemical properties."
                    ],
                    "2. Alkanes": [
                        "<mark><b>CORE:</b> Alkanes are saturated hydrocarbons containing only single carbon-carbon bonds.</mark>",
                        "<mark><b>CORE:</b> The general formula of alkanes is CₙH₂ₙ₊₂.</mark>",
                        "<b>EXTENDED:</b> Alkanes undergo combustion and substitution reactions."
                    ],
                    "3. Alkenes": [
                        "<mark><b>CORE:</b> Alkenes are unsaturated hydrocarbons containing a carbon-carbon double bond.</mark>",
                        "<mark><b>CORE:</b> The general formula of alkenes is CₙH₂ₙ.</mark>",
                        "<mark><b>CORE:</b> Alkenes decolourise bromine water from orange to colourless.</mark>"
                    ],
                    "4. Fuels": [
                        "<mark><b>CORE:</b> Fuels release energy when they burn.</mark>",
                        "<mark><b>CORE:</b> Complete combustion of hydrocarbons produces carbon dioxide and water.</mark>",
                        "<b>EXTENDED:</b> Incomplete combustion can produce carbon monoxide and carbon."
                    ]
                },

                "Experimental Techniques": {
                    "1. Separation Techniques": [
                        "<mark><b>CORE:</b> Filtration separates an insoluble solid from a liquid.</mark>",
                        "<mark><b>CORE:</b> Crystallisation separates a dissolved solid from a solution.</mark>",
                        "<mark><b>CORE:</b> Distillation separates substances using differences in boiling points.</mark>",
                        "<b>EXTENDED:</b> Chromatography separates substances according to their different attractions to the stationary and mobile phases."
                    ],
                    "2. Chromatography": [
                        "<mark><b>CORE:</b> Chromatography can be used to separate and identify substances in a mixture.</mark>",
                        "<b>EXTENDED:</b> Rf value = distance travelled by substance / distance travelled by solvent front."
                    ],
                    "3. Gas Tests": [
                        "<mark><b>CORE:</b> Hydrogen gives a squeaky pop with a lighted splint.</mark>",
                        "<mark><b>CORE:</b> Oxygen relights a glowing splint.</mark>",
                        "<mark><b>CORE:</b> Carbon dioxide turns limewater milky.</mark>",
                        "<mark><b>CORE:</b> Ammonia turns damp red litmus paper blue.</mark>"
                    ],
                    "4. Flame Tests": [
                        "<mark><b>CORE:</b> Lithium gives a crimson flame.</mark>",
                        "<mark><b>CORE:</b> Sodium gives a yellow flame.</mark>",
                        "<mark><b>CORE:</b> Potassium gives a lilac flame.</mark>",
                        "<mark><b>CORE:</b> Copper gives a blue-green flame.</mark>"
                    ]
                }
            },

            "Biology": {

                "Characteristics and Classification": {
                    "1. Characteristics of Living Organisms": [
                        "<mark><b>CORE:</b> Living organisms carry out movement, respiration, sensitivity, growth, reproduction, excretion and nutrition (MRS GREN).</mark>",
                        "<b>EXTENDED:</b> These characteristics are used to distinguish living organisms from non-living things."
                    ],
                    "2. Classification": [
                        "<mark><b>CORE:</b> Classification is the organisation of organisms into groups based on shared characteristics.</mark>",
                        "<mark><b>CORE:</b> The main classification groups are kingdom, phylum, class, order, family, genus and species.</mark>",
                        "<b>EXTENDED:</b> Binomial naming gives each organism a two-part scientific name consisting of its genus and species."
                    ],
                    "3. Features of Organisms": [
                        "<mark><b>CORE:</b> Vertebrates have a backbone, while invertebrates do not.</mark>",
                        "<b>EXTENDED:</b> Organisms can be classified using observable features and genetic similarities."
                    ]
                },

                "Cell Structure": {
                    "1. Animal Cells": [
                        "<mark><b>CORE:</b> Animal cells contain a nucleus, cytoplasm, cell membrane, mitochondria and ribosomes.</mark>",
                        "<mark><b>CORE:</b> The nucleus contains genetic material and controls cell activities.</mark>",
                        "<mark><b>CORE:</b> Mitochondria are the site of aerobic respiration.</mark>"
                    ],
                    "2. Plant Cells": [
                        "<mark><b>CORE:</b> Plant cells contain a cellulose cell wall, chloroplasts and a permanent vacuole.</mark>",
                        "<mark><b>CORE:</b> Chloroplasts contain chlorophyll for photosynthesis.</mark>",
                        "<b>EXTENDED:</b> The cell wall provides support and prevents the cell from bursting when water enters."
                    ],
                    "3. Specialised Cells": [
                        "<mark><b>CORE:</b> Specialised cells have structures adapted to their functions.</mark>",
                        "<b>EXTENDED:</b> Examples include red blood cells, root hair cells, sperm cells and nerve cells."
                    ]
                },

                "Movement In and Out of Cells": {
                    "1. Diffusion": [
                        "<mark><b>CORE:</b> Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.</mark>",
                        "<mark><b>CORE:</b> Diffusion does not require energy from respiration.</mark>"
                    ],
                    "2. Osmosis": [
                        "<mark><b>CORE:</b> Osmosis is the net movement of water molecules through a partially permeable membrane from a region of higher water potential to lower water potential.</mark>",
                        "<b>EXTENDED:</b> Plant cells become turgid when water enters and flaccid when they lose water."
                    ],
                    "3. Active Transport": [
                        "<mark><b>CORE:</b> Active transport moves substances against their concentration gradient using energy from respiration.</mark>",
                        "<b>EXTENDED:</b> Active transport uses carrier proteins in cell membranes."
                    ]
                },

                "Biological Molecules": {
                    "1. Carbohydrates": [
                        "<mark><b>CORE:</b> Carbohydrates contain carbon, hydrogen and oxygen.</mark>",
                        "<mark><b>CORE:</b> Glucose is a monosaccharide used in respiration.</mark>",
                        "<b>EXTENDED:</b> Starch and glycogen are storage polysaccharides."
                    ],
                    "2. Proteins": [
                        "<mark><b>CORE:</b> Proteins are made from amino acids.</mark>",
                        "<mark><b>CORE:</b> Proteins contain carbon, hydrogen, oxygen and nitrogen.</mark>",
                        "<b>EXTENDED:</b> Proteins are used for growth, repair, enzymes and structural functions."
                    ],
                    "3. Lipids": [
                        "<mark><b>CORE:</b> Lipids are made from glycerol and fatty acids.</mark>",
                        "<mark><b>CORE:</b> Lipids are used for energy storage and insulation.</mark>"
                    ],
                    "4. Food Tests": [
                        "<mark><b>CORE:</b> Benedict's solution tests for reducing sugars and changes from blue to green, yellow, orange or brick-red when heated.</mark>",
                        "<mark><b>CORE:</b> Iodine solution turns blue-black in the presence of starch.</mark>",
                        "<mark><b>CORE:</b> Biuret reagent turns purple in the presence of protein.</mark>",
                        "<mark><b>CORE:</b> The ethanol emulsion test produces a cloudy white emulsion if lipids are present.</mark>"
                    ]
                },

                "Enzymes": {
                    "1. Enzyme Function": [
                        "<mark><b>CORE:</b> Enzymes are biological catalysts that speed up chemical reactions without being used up.</mark>",
                        "<mark><b>CORE:</b> Enzymes are proteins with specific active sites.</mark>",
                        "<b>EXTENDED:</b> The substrate binds to the enzyme's active site to form an enzyme-substrate complex."
                    ],
                    "2. Temperature and pH": [
                        "<mark><b>CORE:</b> Increasing temperature increases enzyme activity up to the optimum temperature.</mark>",
                        "<mark><b>CORE:</b> High temperatures can denature enzymes.</mark>",
                        "<mark><b>CORE:</b> Each enzyme has an optimum pH.</mark>",
                        "<b>EXTENDED:</b> Extreme pH changes the shape of the active site and reduces enzyme activity."
                    ]
                },

                "Plant Nutrition": {
                    "1. Photosynthesis": [
                        "<mark><b>CORE:</b> Photosynthesis is the process by which plants use light energy to produce glucose from carbon dioxide and water.</mark>",
                        "<mark><b>CORE:</b> Word equation: carbon dioxide + water → glucose + oxygen.</mark>",
                        "<mark><b>CORE:</b> Photosynthesis occurs in chloroplasts containing chlorophyll.</mark>"
                    ],
                    "2. Limiting Factors": [
                        "<mark><b>CORE:</b> Light intensity, carbon dioxide concentration and temperature can limit the rate of photosynthesis.</mark>",
                        "<b>EXTENDED:</b> A limiting factor is the factor in shortest supply that restricts the rate of a process."
                    ],
                    "3. Mineral Requirements": [
                        "<mark><b>CORE:</b> Nitrate ions are needed to make amino acids and proteins.</mark>",
                        "<mark><b>CORE:</b> Magnesium ions are needed to make chlorophyll.</mark>"
                    ]
                },

                "Human Nutrition": {
                    "1. Balanced Diet": [
                        "<mark><b>CORE:</b> A balanced diet contains carbohydrates, proteins, lipids, vitamins, minerals, fibre and water.</mark>",
                        "<mark><b>CORE:</b> Carbohydrates provide energy, proteins support growth and repair, and lipids provide energy storage.</mark>"
                    ],
                    "2. Digestive System": [
                        "<mark><b>CORE:</b> The digestive system breaks down large insoluble food molecules into small soluble molecules.</mark>",
                        "<mark><b>CORE:</b> The mouth, oesophagus, stomach, small intestine and large intestine are parts of the alimentary canal.</mark>",
                        "<b>EXTENDED:</b> The liver produces bile, which is stored in the gall bladder."
                    ],
                    "3. Digestive Enzymes": [
                        "<mark><b>CORE:</b> Amylase breaks down starch into maltose.</mark>",
                        "<mark><b>CORE:</b> Proteases break down proteins into amino acids.</mark>",
                        "<mark><b>CORE:</b> Lipases break down lipids into fatty acids and glycerol.</mark>"
                    ],
                    "4. Absorption": [
                        "<mark><b>CORE:</b> Most absorption of digested food occurs in the small intestine.</mark>",
                        "<b>EXTENDED:</b> Villi increase the surface area for absorption and have a good blood supply."
                    ]
                },

                "Transport in Plants": {
                    "1. Xylem": [
                        "<mark><b>CORE:</b> Xylem transports water and mineral ions from roots to leaves.</mark>",
                        "<mark><b>CORE:</b> Xylem vessels are strengthened with lignin.</mark>",
                        "<b>EXTENDED:</b> Xylem vessels are made from dead cells joined end to end."
                    ],
                    "2. Phloem": [
                        "<mark><b>CORE:</b> Phloem transports sucrose and amino acids around the plant.</mark>",
                        "<b>EXTENDED:</b> Translocation is the movement of assimilates through the phloem."
                    ],
                    "3. Transpiration": [
                        "<mark><b>CORE:</b> Transpiration is the loss of water vapour from leaves through the stomata.</mark>",
                        "<mark><b>CORE:</b> Higher temperature, wind speed and light intensity can increase transpiration.</mark>",
                        "<b>EXTENDED:</b> Guard cells control the opening and closing of stomata."
                    ]
                },

                "Transport in Animals": {
                    "1. Circulatory System": [
                        "<mark><b>CORE:</b> Humans have a double circulatory system.</mark>",
                        "<mark><b>CORE:</b> The heart pumps blood around the body.</mark>",
                        "<mark><b>CORE:</b> Arteries carry blood away from the heart, veins carry blood towards the heart and capillaries allow exchange of substances.</mark>"
                    ],
                    "2. Blood Components": [
                        "<mark><b>CORE:</b> Red blood cells transport oxygen using haemoglobin.</mark>",
                        "<mark><b>CORE:</b> White blood cells defend the body against pathogens.</mark>",
                        "<mark><b>CORE:</b> Platelets help blood clot.</mark>",
                        "<b>EXTENDED:</b> Plasma transports dissolved substances, including nutrients, hormones and waste products."
                    ],
                    "3. The Heart": [
                        "<mark><b>CORE:</b> The heart has four chambers: two atria and two ventricles.</mark>",
                        "<mark><b>CORE:</b> Valves prevent the backward flow of blood.</mark>",
                        "<b>EXTENDED:</b> The left ventricle has a thicker muscular wall because it pumps blood around the whole body."
                    ]
                },

                "Diseases and Immunity": {
                    "1. Pathogens": [
                        "<mark><b>CORE:</b> Pathogens are microorganisms that cause disease.</mark>",
                        "<mark><b>CORE:</b> Pathogens include bacteria, viruses, fungi and protoctists.</mark>"
                    ],
                    "2. Transmission of Diseases": [
                        "<mark><b>CORE:</b> Diseases can spread through direct contact, air, contaminated food and water, and vectors.</mark>",
                        "<b>EXTENDED:</b> Good hygiene, vaccination and controlling vectors can reduce disease transmission."
                    ],
                    "3. Body Defences": [
                        "<mark><b>CORE:</b> The skin acts as a physical barrier against pathogens.</mark>",
                        "<mark><b>CORE:</b> White blood cells help protect the body from infection.</mark>",
                        "<b>EXTENDED:</b> Phagocytes engulf pathogens, while lymphocytes produce antibodies."
                    ],
                    "4. Vaccination": [
                        "<mark><b>CORE:</b> Vaccination introduces harmless forms of antigens to stimulate an immune response.</mark>",
                        "<b>EXTENDED:</b> Memory cells allow a faster response if the same pathogen enters the body again."
                    ]
                },

                "Gas Exchange": {
                    "1. Gas Exchange in Humans": [
                        "<mark><b>CORE:</b> Gas exchange takes place in the alveoli of the lungs.</mark>",
                        "<mark><b>CORE:</b> Oxygen diffuses from the alveoli into the blood, while carbon dioxide diffuses from the blood into the alveoli.</mark>"
                    ],
                    "2. Adaptations of Alveoli": [
                        "<mark><b>CORE:</b> Alveoli have a large surface area, thin walls and a good blood supply.</mark>",
                        "<b>EXTENDED:</b> These adaptations allow rapid diffusion of gases."
                    ],
                    "3. Breathing": [
                        "<mark><b>CORE:</b> The diaphragm and intercostal muscles help change the volume of the thorax during breathing.</mark>",
                        "<b>EXTENDED:</b> During inhalation, thoracic volume increases and pressure decreases, causing air to enter the lungs."
                    ]
                },

                "Respiration": {
                    "1. Aerobic Respiration": [
                        "<mark><b>CORE:</b> Aerobic respiration releases energy from glucose using oxygen.</mark>",
                        "<mark><b>CORE:</b> Word equation: glucose + oxygen → carbon dioxide + water.</mark>",
                        "<b>EXTENDED:</b> Most aerobic respiration takes place in mitochondria."
                    ],
                    "2. Anaerobic Respiration": [
                        "<mark><b>CORE:</b> Anaerobic respiration releases energy without using oxygen.</mark>",
                        "<mark><b>CORE:</b> In human muscles, glucose is converted into lactic acid.</mark>",
                        "<b>EXTENDED:</b> Anaerobic respiration releases less energy per glucose molecule than aerobic respiration."
                    ],
                    "3. Energy Use": [
                        "<mark><b>CORE:</b> Energy from respiration is used for muscle contraction, active transport, cell division and maintaining body temperature.</mark>",
                        "<b>EXTENDED:</b> ATP acts as an immediate energy source for cellular activities."
                    ]
                },

                "Excretion": {
                    "1. Excretion": [
                        "<mark><b>CORE:</b> Excretion is the removal of toxic materials, waste products of metabolism and substances in excess of requirements.</mark>",
                        "<mark><b>CORE:</b> The lungs remove carbon dioxide, while the kidneys remove urea and excess water.</mark>"
                    ],
                    "2. The Kidneys": [
                        "<mark><b>CORE:</b> The kidneys filter blood and produce urine.</mark>",
                        "<mark><b>CORE:</b> Urea is produced in the liver from the breakdown of excess amino acids.</mark>",
                        "<b>EXTENDED:</b> The nephron is the functional unit of the kidney."
                    ],
                    "3. Urine Formation": [
                        "<b>EXTENDED:</b> Ultrafiltration occurs in the glomerulus.",
                        "<b>EXTENDED:</b> Selective reabsorption returns useful substances, including glucose and some water, to the blood."
                    ]
                },

                "Coordination and Response": {
                    "1. Nervous System": [
                        "<mark><b>CORE:</b> The nervous system coordinates responses using electrical impulses.</mark>",
                        "<mark><b>CORE:</b> The central nervous system consists of the brain and spinal cord.</mark>",
                        "<b>EXTENDED:</b> Receptors detect stimuli and effectors produce responses."
                    ],
                    "2. Reflex Actions": [
                        "<mark><b>CORE:</b> A reflex action is a rapid, automatic response to a stimulus.</mark>",
                        "<b>EXTENDED:</b> A reflex arc involves a receptor, sensory neurone, relay neurone, motor neurone and effector."
                    ],
                    "3. Hormones": [
                        "<mark><b>CORE:</b> Hormones are chemical messengers carried in the blood.</mark>",
                        "<mark><b>CORE:</b> Insulin lowers blood glucose concentration.</mark>",
                        "<b>EXTENDED:</b> Hormones are produced by endocrine glands and act on target organs."
                    ]
                },

                "Drugs": {
                    "1. Medicinal Drugs": [
                        "<mark><b>CORE:</b> Medicinal drugs are used to prevent or treat disease.</mark>",
                        "<mark><b>CORE:</b> Antibiotics are used to treat bacterial infections, not viral infections.</mark>",
                        "<b>EXTENDED:</b> Antibiotic resistance can develop when resistant bacteria survive and reproduce."
                    ],
                    "2. Effects of Drugs": [
                        "<mark><b>CORE:</b> Drugs can affect the functioning of the body.</mark>",
                        "<b>EXTENDED:</b> Some drugs affect the nervous system and can change the transmission of nerve impulses."
                    ]
                },

                "Reproduction": {
                    "1. Sexual Reproduction": [
                        "<mark><b>CORE:</b> Sexual reproduction involves the fusion of male and female gametes.</mark>",
                        "<mark><b>CORE:</b> Fertilisation is the fusion of the nuclei of two gametes.</mark>",
                        "<b>EXTENDED:</b> Sexual reproduction produces genetically varied offspring."
                    ],
                    "2. Human Reproductive System": [
                        "<mark><b>CORE:</b> The testes produce sperm and testosterone.</mark>",
                        "<mark><b>CORE:</b> The ovaries produce eggs, oestrogen and progesterone.</mark>",
                        "<b>EXTENDED:</b> Fertilisation normally occurs in the oviduct."
                    ],
                    "3. Plant Reproduction": [
                        "<mark><b>CORE:</b> The anther produces pollen, while the ovary contains ovules.</mark>",
                        "<mark><b>CORE:</b> Pollination is the transfer of pollen from anther to stigma.</mark>",
                        "<b>EXTENDED:</b> Fertilisation occurs when the male nucleus fuses with the female nucleus in the ovule."
                    ]
                },

                "Inheritance": {
                    "1. DNA and Genes": [
                        "<mark><b>CORE:</b> DNA carries genetic information.</mark>",
                        "<mark><b>CORE:</b> A gene is a length of DNA that codes for a protein.</mark>",
                        "<mark><b>CORE:</b> Chromosomes are structures made of DNA and proteins.</mark>"
                    ],
                    "2. Alleles": [
                        "<mark><b>CORE:</b> Alleles are different versions of the same gene.</mark>",
                        "<mark><b>CORE:</b> A dominant allele is expressed when present, while a recessive allele is expressed only when two copies are present.</mark>",
                        "<b>EXTENDED:</b> Genotype is an organism's genetic makeup, while phenotype is its observable characteristics."
                    ],
                    "3. Genetic Crosses": [
                        "<mark><b>CORE:</b> A genetic diagram can be used to predict the possible genotypes and phenotypes of offspring.</mark>",
                        "<b>EXTENDED:</b> A heterozygous individual has two different alleles for a gene, while a homozygous individual has two identical alleles."
                    ]
                },

                "Variation and Selection": {
                    "1. Variation": [
                        "<mark><b>CORE:</b> Variation refers to differences between individuals of the same species.</mark>",
                        "<mark><b>CORE:</b> Genetic variation is caused by differences in genes and alleles.</mark>",
                        "<b>EXTENDED:</b> Environmental factors can also influence an organism's phenotype."
                    ],
                    "2. Natural Selection": [
                        "<mark><b>CORE:</b> Natural selection is the process in which individuals with advantageous inherited characteristics are more likely to survive and reproduce.</mark>",
                        "<b>EXTENDED:</b> Advantageous alleles can become more common in a population over generations."
                    ],
                    "3. Evolution": [
                        "<mark><b>CORE:</b> Evolution is the change in the inherited characteristics of a population over generations.</mark>",
                        "<b>EXTENDED:</b> Natural selection is an important mechanism of evolution."
                    ]
                },

                "Organisms and Their Environment": {
                    "1. Ecosystems": [
                        "<mark><b>CORE:</b> An ecosystem consists of a community of organisms interacting with their environment.</mark>",
                        "<mark><b>CORE:</b> A habitat is the place where an organism lives.</mark>",
                        "<mark><b>CORE:</b> A population is a group of organisms of the same species living in an area.</mark>"
                    ],
                    "2. Food Chains": [
                        "<mark><b>CORE:</b> Producers make their own organic nutrients, usually through photosynthesis.</mark>",
                        "<mark><b>CORE:</b> Consumers obtain energy by feeding on other organisms.</mark>",
                        "<b>EXTENDED:</b> Energy is lost between trophic levels through respiration, movement, heat and waste."
                    ],
                    "3. Nutrient Cycles": [
                        "<mark><b>CORE:</b> Decomposers break down dead organisms and waste materials.</mark>",
                        "<b>EXTENDED:</b> Decomposition returns mineral ions to the environment."
                    ]
                },

                "Biotechnology": {
                    "1. Uses of Microorganisms": [
                        "<mark><b>CORE:</b> Microorganisms are used in food production and industrial processes.</mark>",
                        "<mark><b>CORE:</b> Yeast is used in bread-making and fermentation.</mark>",
                        "<b>EXTENDED:</b> Bacteria can be used to produce useful substances such as insulin."
                    ],
                    "2. Genetic Modification": [
                        "<b>EXTENDED:</b> Genetic modification involves changing an organism's genetic material by inserting a gene from another organism.",
                        "<b>EXTENDED:</b> Genetically modified organisms can be used in agriculture and medicine."
                    ],
                    "3. Fermentation": [
                        "<mark><b>CORE:</b> Yeast carries out anaerobic respiration, producing ethanol and carbon dioxide.</mark>",
                        "<b>EXTENDED:</b> Fermentation is used in brewing and bread production."
                    ]
                }
            },

            "Accounting": {

                "The Fundamentals of Accounting": {
                    "1. Introduction to Accounting": [
                        "<mark><b>CORE:</b> Accounting is the process of recording, classifying, summarising and interpreting financial information.</mark>",
                        "<mark><b>CORE:</b> Accounting helps businesses make decisions and monitor their financial performance.</mark>",
                        "<mark><b>CORE:</b> Internal users include managers and owners. External users include banks, suppliers and investors.</mark>"
                    ],
                    "2. Business Ownership": [
                        "<mark><b>CORE:</b> A sole trader is a business owned and controlled by one person.</mark>",
                        "<mark><b>CORE:</b> A partnership is a business owned by two or more people.</mark>",
                        "<mark><b>CORE:</b> A limited company is legally separate from its owners.</mark>",
                        "<mark><b>CORE:</b> Limited liability means owners can only lose the amount they invested.</mark>"
                    ],
                    "3. The Accounting Equation": [
                        "<mark><b>CORE:</b> Assets = Capital + Liabilities.</mark>",
                        "<mark><b>CORE:</b> Assets are resources owned by a business.</mark>",
                        "<mark><b>CORE:</b> Liabilities are amounts owed by a business.</mark>",
                        "<mark><b>CORE:</b> Capital is the owner's investment in the business.</mark>"
                    ]
                },

                "Sources and Recording of Data": {
                    "1. Source Documents": [
                        "<mark><b>CORE:</b> Source documents provide evidence of business transactions.</mark>",
                        "<mark><b>CORE:</b> Examples include invoices, receipts, credit notes and bank statements.</mark>"
                    ],
                    "2. Books of Prime Entry": [
                        "<mark><b>CORE:</b> Books of prime entry are used to record transactions before they are transferred to ledger accounts.</mark>",
                        "<mark><b>CORE:</b> Examples include the sales journal, purchases journal, sales returns journal and purchases returns journal.</mark>",
                        "<mark><b>CORE:</b> The cash book records money received and paid.</mark>"
                    ],
                    "3. Double-Entry Bookkeeping": [
                        "<mark><b>CORE:</b> Every transaction is recorded in two accounts.</mark>",
                        "<mark><b>CORE:</b> Each transaction has a debit entry and a credit entry.</mark>",
                        "<mark><b>CORE:</b> Assets and expenses normally increase on the debit side.</mark>",
                        "<mark><b>CORE:</b> Liabilities, capital and income normally increase on the credit side.</mark>"
                    ]
                },

                "Verification of Accounting Records": {
                    "1. Trial Balance": [
                        "<mark><b>CORE:</b> A trial balance is a list of ledger account balances prepared to check the arithmetic accuracy of double-entry bookkeeping.</mark>",
                        "<mark><b>CORE:</b> The total debit balances should equal the total credit balances.</mark>",
                        "<mark><b>CORE:</b> A balanced trial balance does not guarantee that all errors have been found.</mark>"
                    ],
                    "2. Types of Errors": [
                        "<mark><b>CORE:</b> An error of omission occurs when a transaction is completely left out.</mark>",
                        "<mark><b>CORE:</b> An error of commission occurs when an entry is made in the wrong account of the same type.</mark>",
                        "<mark><b>CORE:</b> An error of principle occurs when a transaction is recorded in the wrong class of account.</mark>",
                        "<mark><b>CORE:</b> A compensating error occurs when two or more errors cancel each other out.</mark>"
                    ],
                    "3. Suspense Accounts": [
                        "<mark><b>CORE:</b> A suspense account is a temporary account used when the trial balance does not agree.</mark>",
                        "<mark><b>CORE:</b> It is used until the errors causing the difference are identified and corrected.</mark>"
                    ]
                },

                "Accounting Procedures": {
                    "1. Capital and Revenue Expenditure": [
                        "<mark><b>CORE:</b> Capital expenditure is spending on non-current assets that provide benefits over more than one accounting period.</mark>",
                        "<mark><b>CORE:</b> Revenue expenditure is spending on the day-to-day running of a business.</mark>",
                        "<mark><b>CORE:</b> Examples of revenue expenditure include rent, wages and electricity.</mark>"
                    ],
                    "2. Depreciation": [
                        "<mark><b>CORE:</b> Depreciation is the allocation of the cost of a non-current asset over its useful life.</mark>",
                        "<mark><b>CORE:</b> Depreciation reduces the carrying value of a non-current asset.</mark>",
                        "<mark><b>CORE:</b> The straight-line method charges an equal amount of depreciation each year.</mark>",
                        "<mark><b>CORE:</b> The reducing-balance method calculates depreciation using a percentage of the asset's carrying value.</mark>"
                    ],
                    "3. Disposal of Non-Current Assets": [
                        "<mark><b>CORE:</b> A non-current asset is disposed of when it is sold, scrapped or otherwise removed from the business.</mark>",
                        "<mark><b>CORE:</b> A profit or loss on disposal is calculated by comparing the disposal proceeds with the carrying value.</mark>"
                    ]
                },

                "Preparation of Financial Statements": {
                    "1. Income Statement": [
                        "<mark><b>CORE:</b> An income statement shows the profit or loss made by a business during an accounting period.</mark>",
                        "<mark><b>CORE:</b> Gross profit = Revenue − Cost of sales.</mark>",
                        "<mark><b>CORE:</b> Profit for the year = Gross profit + Other income − Expenses.</mark>"
                    ],
                    "2. Statement of Financial Position": [
                        "<mark><b>CORE:</b> A statement of financial position shows the assets, liabilities and capital of a business at a particular date.</mark>",
                        "<mark><b>CORE:</b> Current assets are expected to be converted into cash within the operating cycle or normally within one year.</mark>",
                        "<mark><b>CORE:</b> Non-current assets are held for long-term use in the business.</mark>",
                        "<mark><b>CORE:</b> Current liabilities are amounts expected to be paid within one year.</mark>"
                    ],
                    "3. Adjustments": [
                        "<mark><b>CORE:</b> Accruals are expenses incurred but not yet paid.</mark>",
                        "<mark><b>CORE:</b> Prepayments are expenses paid in advance.</mark>",
                        "<mark><b>CORE:</b> Closing inventory is included when calculating cost of sales and is shown as a current asset.</mark>"
                    ]
                },

                "Analysis and Interpretation": {
                    "1. Accounting Ratios": [
                        "<mark><b>CORE:</b> Accounting ratios are used to analyse the financial performance and position of a business.</mark>",
                        "<mark><b>CORE:</b> Gross profit margin = Gross profit / Revenue × 100.</mark>",
                        "<mark><b>CORE:</b> Profit margin = Profit for the year / Revenue × 100.</mark>",
                        "<mark><b>CORE:</b> Current ratio = Current assets / Current liabilities.</mark>"
                    ],
                    "2. Interpreting Results": [
                        "<mark><b>CORE:</b> Profitability ratios measure how effectively a business generates profit.</mark>",
                        "<mark><b>CORE:</b> Liquidity ratios measure the ability of a business to pay its short-term debts.</mark>",
                        "<mark><b>CORE:</b> Ratios can be compared with previous years or other businesses.</mark>"
                    ]
                },

                "Accounting Principles and Policies": {
                    "1. Accounting Principles": [
                        "<mark><b>CORE:</b> The business entity principle treats the business as separate from its owner.</mark>",
                        "<mark><b>CORE:</b> The going concern principle assumes that a business will continue operating for the foreseeable future.</mark>",
                        "<mark><b>CORE:</b> The consistency principle means accounting methods should be applied consistently.</mark>",
                        "<mark><b>CORE:</b> The prudence principle means accountants should exercise caution when making estimates.</mark>"
                    ],
                    "2. Accounting Policies": [
                        "<mark><b>CORE:</b> Accounting policies are the specific methods and rules used when preparing financial statements.</mark>",
                        "<mark><b>CORE:</b> Accounting policies should produce reliable and comparable financial information.</mark>"
                    ]
                }
            },

            "Economics": {

                "The Basic Economic Problem": {
                    "1. Scarcity and Choice": [
                        "<mark><b>CORE:</b> Scarcity exists because resources are limited while human wants are unlimited.</mark>",
                        "<mark><b>CORE:</b> Scarcity means individuals, businesses and governments must make choices.</mark>",
                        "<mark><b>CORE:</b> Opportunity cost is the next best alternative forgone when a choice is made.</mark>"
                    ],
                    "2. Factors of Production": [
                        "<mark><b>CORE:</b> Land refers to natural resources.</mark>",
                        "<mark><b>CORE:</b> Labour refers to human effort used in production.</mark>",
                        "<mark><b>CORE:</b> Capital refers to man-made resources used to produce goods and services.</mark>",
                        "<mark><b>CORE:</b> Enterprise involves organising the other factors of production and taking risks.</mark>"
                    ],
                    "3. Specialisation": [
                        "<mark><b>CORE:</b> Specialisation occurs when individuals or businesses concentrate on producing a particular good or service.</mark>",
                        "<mark><b>CORE:</b> Division of labour involves breaking production into separate tasks.</mark>",
                        "<b>EXTENDED:</b> Specialisation can increase productivity but may make workers dependent on others."
                    ]
                },

                "The Allocation of Resources": {
                    "1. Economic Systems": [
                        "<mark><b>CORE:</b> A market economy allocates resources mainly through the price mechanism.</mark>",
                        "<mark><b>CORE:</b> A planned economy involves government decisions about resource allocation.</mark>",
                        "<mark><b>CORE:</b> A mixed economy combines private businesses with government involvement.</mark>"
                    ],
                    "2. Demand": [
                        "<mark><b>CORE:</b> Demand is the quantity of a good or service consumers are willing and able to buy at different prices.</mark>",
                        "<mark><b>CORE:</b> When price rises, quantity demanded usually falls.</mark>",
                        "<mark><b>CORE:</b> Demand can change because of income, tastes, population and the prices of related goods.</mark>"
                    ],
                    "3. Supply": [
                        "<mark><b>CORE:</b> Supply is the quantity of a good or service producers are willing and able to sell at different prices.</mark>",
                        "<mark><b>CORE:</b> When price rises, quantity supplied usually increases.</mark>",
                        "<mark><b>CORE:</b> Supply can change because of production costs, technology, taxes and subsidies.</mark>"
                    ],
                    "4. Market Equilibrium": [
                        "<mark><b>CORE:</b> Market equilibrium occurs where demand equals supply.</mark>",
                        "<mark><b>CORE:</b> A shortage occurs when quantity demanded exceeds quantity supplied.</mark>",
                        "<mark><b>CORE:</b> A surplus occurs when quantity supplied exceeds quantity demanded.</mark>"
                    ]
                },

                "Microeconomic Decision Makers": {
                    "1. Households": [
                        "<mark><b>CORE:</b> Households provide factors of production and receive income in return.</mark>",
                        "<mark><b>CORE:</b> Households decide how to spend, save and borrow their income.</mark>",
                        "<mark><b>CORE:</b> Disposable income is income remaining after direct taxes have been deducted.</mark>"
                    ],
                    "2. Workers and Trade Unions": [
                        "<mark><b>CORE:</b> Workers supply labour to businesses in return for wages.</mark>",
                        "<mark><b>CORE:</b> Trade unions represent workers and negotiate with employers.</mark>",
                        "<mark><b>CORE:</b> Trade unions may negotiate for higher wages, improved working conditions and better employment benefits.</mark>"
                    ],
                    "3. Firms": [
                        "<mark><b>CORE:</b> Firms combine factors of production to produce goods and services.</mark>",
                        "<mark><b>CORE:</b> Businesses may aim to maximise profit, increase market share or survive.</mark>",
                        "<mark><b>CORE:</b> Productivity measures output produced per unit of input.</mark>"
                    ]
                },

                "Government and the Macroeconomy": {
                    "1. Government Objectives": [
                        "<mark><b>CORE:</b> Common government objectives include economic growth, low unemployment and price stability.</mark>",
                        "<mark><b>CORE:</b> Governments may also aim to reduce income inequality and maintain a stable balance of payments.</mark>"
                    ],
                    "2. Inflation and Unemployment": [
                        "<mark><b>CORE:</b> Inflation is a sustained increase in the general price level.</mark>",
                        "<mark><b>CORE:</b> Unemployment occurs when people who are willing and able to work cannot find a job.</mark>",
                        "<mark><b>CORE:</b> High inflation reduces the purchasing power of money.</mark>"
                    ],
                    "3. Government Policies": [
                        "<mark><b>CORE:</b> Fiscal policy involves changes in government spending and taxation.</mark>",
                        "<mark><b>CORE:</b> Monetary policy involves changes in interest rates and the money supply.</mark>",
                        "<b>EXTENDED:</b> Supply-side policies aim to increase the productive capacity of an economy."
                    ]
                },

                "Economic Development": {
                    "1. Economic Growth and Development": [
                        "<mark><b>CORE:</b> Economic growth is an increase in the real output of an economy over time.</mark>",
                        "<mark><b>CORE:</b> Economic development involves improvements in living standards and quality of life.</mark>",
                        "<mark><b>CORE:</b> GDP measures the total value of goods and services produced within a country.</mark>"
                    ],
                    "2. Living Standards": [
                        "<mark><b>CORE:</b> Living standards are influenced by income, healthcare, education and access to goods and services.</mark>",
                        "<mark><b>CORE:</b> GDP per head is calculated by dividing GDP by the population.</mark>",
                        "<b>EXTENDED:</b> Non-income factors such as life expectancy and education also affect living standards."
                    ],
                    "3. Poverty and Inequality": [
                        "<mark><b>CORE:</b> Poverty occurs when people do not have sufficient resources to meet basic needs.</mark>",
                        "<mark><b>CORE:</b> Income inequality refers to the uneven distribution of income.</mark>",
                        "<b>EXTENDED:</b> Governments may reduce poverty through education, benefits and progressive taxation."
                    ]
                },

                "International Trade and Globalisation": {
                    "1. International Trade": [
                        "<mark><b>CORE:</b> International trade is the exchange of goods and services between countries.</mark>",
                        "<mark><b>CORE:</b> Exports are goods and services sold to other countries.</mark>",
                        "<mark><b>CORE:</b> Imports are goods and services bought from other countries.</mark>",
                        "<b>EXTENDED:</b> Specialisation allows countries to concentrate on producing goods and services they can produce efficiently."
                    ],
                    "2. Globalisation": [
                        "<mark><b>CORE:</b> Globalisation is the increasing integration and interdependence of economies around the world.</mark>",
                        "<mark><b>CORE:</b> Multinational companies operate in more than one country.</mark>",
                        "<b>EXTENDED:</b> Globalisation can increase trade, investment and employment opportunities."
                    ],
                    "3. Protectionism": [
                        "<mark><b>CORE:</b> Protectionism involves government policies that restrict international trade.</mark>",
                        "<mark><b>CORE:</b> Tariffs are taxes placed on imported goods.</mark>",
                        "<mark><b>CORE:</b> Quotas limit the quantity of a good that can be imported.</mark>",
                        "<b>EXTENDED:</b> Protectionism may protect domestic industries but can increase prices for consumers."
                    ]
                }
            },

            "Business": {

                "Understanding Business Activity": {
                    "1. Business Activity": [
                        "<mark><b>CORE:</b> Businesses combine factors of production to produce goods and services.</mark>",
                        "<mark><b>CORE:</b> The main factors of production are land, labour, capital and enterprise.</mark>",
                        "<mark><b>CORE:</b> Added value is the difference between the selling price of a product and the cost of bought-in materials and components.</mark>"
                    ],
                    "2. Business Objectives": [
                        "<mark><b>CORE:</b> Business objectives are targets that a business aims to achieve.</mark>",
                        "<mark><b>CORE:</b> Common objectives include survival, profit, growth and increasing market share.</mark>",
                        "<b>EXTENDED:</b> Business objectives may change as a business develops."
                    ],
                    "3. Business Ownership": [
                        "<mark><b>CORE:</b> A sole trader is owned by one person.</mark>",
                        "<mark><b>CORE:</b> A partnership is owned by two or more people.</mark>",
                        "<mark><b>CORE:</b> A private limited company sells shares privately.</mark>",
                        "<mark><b>CORE:</b> A public limited company can sell shares to the public.</mark>"
                    ]
                },

                "People in Business": {
                    "1. Recruitment and Selection": [
                        "<mark><b>CORE:</b> Recruitment is the process of finding suitable people to fill job vacancies.</mark>",
                        "<mark><b>CORE:</b> A job description explains the duties and responsibilities of a job.</mark>",
                        "<mark><b>CORE:</b> A person specification describes the qualities and qualifications required for a job.</mark>",
                        "<mark><b>CORE:</b> Selection methods include interviews, application forms and tests.</mark>"
                    ],
                    "2. Training and Motivation": [
                        "<mark><b>CORE:</b> Training improves employees' knowledge and skills.</mark>",
                        "<mark><b>CORE:</b> On-the-job training takes place while employees are working.</mark>",
                        "<mark><b>CORE:</b> Off-the-job training takes place away from the normal workplace.</mark>",
                        "<mark><b>CORE:</b> Motivation is the willingness of employees to work effectively.</mark>"
                    ],
                    "3. Leadership and Communication": [
                        "<mark><b>CORE:</b> Leadership involves guiding and directing employees towards business objectives.</mark>",
                        "<mark><b>CORE:</b> Autocratic leaders make decisions without consulting employees.</mark>",
                        "<mark><b>CORE:</b> Democratic leaders involve employees in decision-making.</mark>",
                        "<mark><b>CORE:</b> Effective communication helps prevent misunderstandings and improves coordination.</mark>"
                    ]
                },

                "Marketing": {
                    "1. Market Research": [
                        "<mark><b>CORE:</b> Market research involves collecting and analysing information about customers and markets.</mark>",
                        "<mark><b>CORE:</b> Primary research involves collecting new information directly.</mark>",
                        "<mark><b>CORE:</b> Secondary research uses information that already exists.</mark>",
                        "<mark><b>CORE:</b> Market segmentation divides a market into groups of customers with similar characteristics.</mark>"
                    ],
                    "2. Marketing Mix": [
                        "<mark><b>CORE:</b> The marketing mix consists of product, price, place and promotion.</mark>",
                        "<mark><b>CORE:</b> A product is the good or service being offered to customers.</mark>",
                        "<mark><b>CORE:</b> Price is the amount customers pay.</mark>",
                        "<mark><b>CORE:</b> Place refers to how a product is distributed.</mark>",
                        "<mark><b>CORE:</b> Promotion involves communicating with customers to encourage purchases.</mark>"
                    ],
                    "3. Product Life Cycle": [
                        "<mark><b>CORE:</b> The product life cycle includes development, introduction, growth, maturity and decline.</mark>",
                        "<mark><b>CORE:</b> Sales usually increase during the growth stage.</mark>",
                        "<b>EXTENDED:</b> Businesses may use extension strategies to lengthen a product's life cycle."
                    ]
                },

                "Operations Management": {
                    "1. Methods of Production": [
                        "<mark><b>CORE:</b> Job production makes individual products to meet specific customer requirements.</mark>",
                        "<mark><b>CORE:</b> Batch production makes groups of identical products.</mark>",
                        "<mark><b>CORE:</b> Flow production involves producing large quantities continuously.</mark>"
                    ],
                    "2. Productivity and Quality": [
                        "<mark><b>CORE:</b> Productivity measures output per unit of input.</mark>",
                        "<mark><b>CORE:</b> Quality means producing goods and services that meet customer expectations.</mark>",
                        "<mark><b>CORE:</b> Quality control involves checking products for faults.</mark>",
                        "<b>EXTENDED:</b> Quality assurance aims to prevent mistakes throughout the production process."
                    ],
                    "3. Inventory Management": [
                        "<mark><b>CORE:</b> Inventory is the stock of raw materials, work in progress and finished goods.</mark>",
                        "<mark><b>CORE:</b> Businesses hold inventory to ensure production and sales can continue.</mark>",
                        "<b>EXTENDED:</b> Too much inventory increases storage costs, while too little can cause shortages."
                    ]
                },

                "Business Finance": {
                    "1. Sources of Finance": [
                        "<mark><b>CORE:</b> Internal sources of finance come from within the business, such as retained profit.</mark>",
                        "<mark><b>CORE:</b> External sources of finance come from outside the business.</mark>",
                        "<mark><b>CORE:</b> Examples include bank loans, overdrafts, share capital and trade credit.</mark>"
                    ],
                    "2. Costs, Revenue and Profit": [
                        "<mark><b>CORE:</b> Fixed costs do not change with the level of output in the short term.</mark>",
                        "<mark><b>CORE:</b> Variable costs change with the level of output.</mark>",
                        "<mark><b>CORE:</b> Total cost = Fixed costs + Variable costs.</mark>",
                        "<mark><b>CORE:</b> Revenue = Selling price × Quantity sold.</mark>",
                        "<mark><b>CORE:</b> Profit = Total revenue − Total costs.</mark>"
                    ],
                    "3. Break-Even": [
                        "<mark><b>CORE:</b> Break-even is the level of output where total revenue equals total costs.</mark>",
                        "<mark><b>CORE:</b> At break-even, a business makes neither a profit nor a loss.</mark>",
                        "<b>EXTENDED:</b> Margin of safety is the difference between actual output and break-even output."
                    ]
                },

                "External Influences on Business Activity": {
                    "1. Economic Influences": [
                        "<mark><b>CORE:</b> Changes in interest rates can affect the cost of borrowing.</mark>",
                        "<mark><b>CORE:</b> Inflation increases the general price level and may increase business costs.</mark>",
                        "<mark><b>CORE:</b> Changes in unemployment can affect consumer spending and the availability of workers.</mark>"
                    ],
                    "2. Government and Legal Influences": [
                        "<mark><b>CORE:</b> Governments influence businesses through taxation, laws and regulations.</mark>",
                        "<mark><b>CORE:</b> Employment laws protect workers' rights.</mark>",
                        "<mark><b>CORE:</b> Consumer protection laws help protect customers from unfair business practices.</mark>"
                    ],
                    "3. Environmental and Ethical Influences": [
                        "<mark><b>CORE:</b> Businesses may reduce pollution by using sustainable production methods.</mark>",
                        "<mark><b>CORE:</b> Ethical businesses consider the effects of their decisions on employees, customers and society.</mark>",
                        "<b>EXTENDED:</b> Corporate social responsibility involves businesses considering their social and environmental impact."
                    ]
                }
            },

            "Mathematics": {

                "Number": {
                    "1. Basic Number Skills": [
                        "<mark><b>CORE:</b> Understand positive numbers, negative numbers, integers, factors, multiples and prime numbers.</mark>",
                        "<mark><b>CORE:</b> Use the correct order of operations: brackets, orders, division and multiplication, addition and subtraction.</mark>",
                        "<b>EXTENDED:</b> Express numbers in standard form as A × 10ⁿ, where 1 ≤ A < 10.",
                        "<b>EXTENDED:</b> Work with upper and lower bounds of rounded numbers."
                    ],
                    "2. Fractions, Decimals and Percentages": [
                        "<mark><b>CORE:</b> Convert between fractions, decimals and percentages.</mark>",
                        "<mark><b>CORE:</b> Calculate percentages of quantities and find percentage increases and decreases.</mark>",
                        "<mark><b>CORE:</b> Simplify fractions and perform calculations involving fractions.</mark>",
                        "<b>EXTENDED:</b> Solve problems involving repeated percentage changes and reverse percentages."
                    ],
                    "3. Ratio and Proportion": [
                        "<mark><b>CORE:</b> Simplify ratios by dividing all parts by their highest common factor.</mark>",
                        "<mark><b>CORE:</b> Divide quantities into a given ratio.</mark>",
                        "<b>EXTENDED:</b> Solve problems involving direct and inverse proportion."
                    ],
                    "4. Indices and Standard Form": [
                        "<mark><b>CORE:</b> Understand square numbers, cube numbers and their roots.</mark>",
                        "<b>EXTENDED:</b> Apply the laws of indices when multiplying and dividing powers.",
                        "<b>EXTENDED:</b> Express very large and very small numbers in standard form."
                    ]
                },

                "Algebra and Graphs": {
                    "1. Algebraic Expressions": [
                        "<mark><b>CORE:</b> Collect like terms and simplify algebraic expressions.</mark>",
                        "<mark><b>CORE:</b> Expand brackets and factorise simple expressions.</mark>",
                        "<b>EXTENDED:</b> Factorise quadratic expressions, including expressions with a coefficient of x² greater than 1."
                    ],
                    "2. Equations and Inequalities": [
                        "<mark><b>CORE:</b> Solve linear equations in one unknown.</mark>",
                        "<mark><b>CORE:</b> Solve simple inequalities and represent solutions on a number line.</mark>",
                        "<b>EXTENDED:</b> Solve quadratic equations by factorisation and using the quadratic formula.",
                        "<b>EXTENDED:</b> Solve simultaneous equations, including one linear and one quadratic equation."
                    ],
                    "3. Sequences and Graphs": [
                        "<mark><b>CORE:</b> Find the next terms in a sequence and describe its pattern.</mark>",
                        "<mark><b>CORE:</b> Recognise and continue linear sequences.</mark>",
                        "<mark><b>CORE:</b> Draw and interpret straight-line graphs.</mark>",
                        "<b>EXTENDED:</b> Find the nth term of quadratic and other more complex sequences.",
                        "<b>EXTENDED:</b> Sketch and interpret quadratic graphs."
                    ]
                },

                "Coordinate Geometry": {
                    "1. Coordinates": [
                        "<mark><b>CORE:</b> Coordinates are written as (x, y) and identify positions on a Cartesian plane.</mark>",
                        "<mark><b>CORE:</b> The gradient of a straight line measures its steepness.</mark>",
                        "<b>EXTENDED:</b> Gradient = (y₂ − y₁) / (x₂ − x₁)."
                    ],
                    "2. Straight-Line Graphs": [
                        "<mark><b>CORE:</b> A straight-line graph can be written in the form y = mx + c.</mark>",
                        "<mark><b>CORE:</b> In y = mx + c, m represents the gradient and c represents the y-intercept.</mark>",
                        "<b>EXTENDED:</b> Find the equation of a straight line using its gradient and a known point.",
                        "<b>EXTENDED:</b> Parallel lines have equal gradients and perpendicular lines have gradients whose product is −1."
                    ]
                },

                "Geometry": {
                    "1. Angles": [
                        "<mark><b>CORE:</b> Angles on a straight line add up to 180°.</mark>",
                        "<mark><b>CORE:</b> Angles around a point add up to 360°.</mark>",
                        "<mark><b>CORE:</b> Vertically opposite angles are equal.</mark>",
                        "<mark><b>CORE:</b> Angles in a triangle add up to 180°.</mark>",
                        "<b>EXTENDED:</b> Use angle properties of parallel lines, including alternate and corresponding angles."
                    ],
                    "2. Polygons and Circles": [
                        "<mark><b>CORE:</b> The interior angles of a quadrilateral add up to 360°.</mark>",
                        "<mark><b>CORE:</b> The exterior angles of any polygon add up to 360°.</mark>",
                        "<b>EXTENDED:</b> Interior angle sum of an n-sided polygon = (n − 2) × 180°.",
                        "<b>EXTENDED:</b> Apply circle theorems involving angles at the centre, angles in the same segment and angles in a semicircle."
                    ],
                    "3. Similarity and Congruence": [
                        "<mark><b>CORE:</b> Congruent shapes have exactly the same size and shape.</mark>",
                        "<mark><b>CORE:</b> Similar shapes have the same shape but may have different sizes.</mark>",
                        "<b>EXTENDED:</b> For similar shapes, corresponding lengths have the same scale factor and areas have the square of the scale factor."
                    ]
                },

                "Mensuration": {
                    "1. Perimeter and Area": [
                        "<mark><b>CORE:</b> Perimeter is the total distance around a two-dimensional shape.</mark>",
                        "<mark><b>CORE:</b> Area is the amount of surface covered by a two-dimensional shape.</mark>",
                        "<mark><b>CORE:</b> Area of a rectangle = length × width.</mark>",
                        "<mark><b>CORE:</b> Area of a triangle = ½ × base × perpendicular height.</mark>",
                        "<b>EXTENDED:</b> Area of a trapezium = ½ × (sum of parallel sides) × perpendicular height."
                    ],
                    "2. Circles": [
                        "<mark><b>CORE:</b> Circumference of a circle = 2πr or πd.</mark>",
                        "<mark><b>CORE:</b> Area of a circle = πr².</mark>",
                        "<b>EXTENDED:</b> Arc length = (angle at centre / 360°) × 2πr.",
                        "<b>EXTENDED:</b> Area of a sector = (angle at centre / 360°) × πr²."
                    ],
                    "3. Volume and Surface Area": [
                        "<mark><b>CORE:</b> Volume of a cuboid = length × width × height.</mark>",
                        "<mark><b>CORE:</b> Volume of a prism = cross-sectional area × length.</mark>",
                        "<b>EXTENDED:</b> Volume of a cylinder = πr²h.",
                        "<b>EXTENDED:</b> Volume of a cone = ⅓πr²h.",
                        "<b>EXTENDED:</b> Volume of a sphere = ⁴⁄₃πr³."
                    ]
                },

                "Trigonometry": {
                    "1. Right-Angled Triangles": [
                        "<mark><b>CORE:</b> Use Pythagoras' theorem: hypotenuse² = opposite² + adjacent².</mark>",
                        "<mark><b>CORE:</b> sin θ = opposite / hypotenuse.</mark>",
                        "<mark><b>CORE:</b> cos θ = adjacent / hypotenuse.</mark>",
                        "<mark><b>CORE:</b> tan θ = opposite / adjacent.</mark>"
                    ],
                    "2. Finding Angles and Sides": [
                        "<mark><b>CORE:</b> Use sine, cosine and tangent to calculate missing sides and angles in right-angled triangles.</mark>",
                        "<b>EXTENDED:</b> Use inverse trigonometric functions to calculate unknown angles.",
                        "<b>EXTENDED:</b> Apply trigonometry to problems involving bearings and angles of elevation and depression."
                    ],
                    "3. Non-Right-Angled Triangles": [
                        "<b>EXTENDED:</b> Use the sine rule: a / sin A = b / sin B = c / sin C.",
                        "<b>EXTENDED:</b> Use the cosine rule: a² = b² + c² − 2bc cos A.",
                        "<b>EXTENDED:</b> Area of a triangle = ½ab sin C."
                    ]
                },

                "Transformations and Vectors": {
                    "1. Transformations": [
                        "<mark><b>CORE:</b> A translation moves a shape by a given distance and direction.</mark>",
                        "<mark><b>CORE:</b> A reflection produces a mirror image across a line.</mark>",
                        "<mark><b>CORE:</b> A rotation turns a shape around a fixed centre through a given angle.</mark>",
                        "<b>EXTENDED:</b> An enlargement changes the size of a shape using a centre of enlargement and a scale factor."
                    ],
                    "2. Vectors": [
                        "<b>EXTENDED:</b> A vector has both magnitude and direction.",
                        "<b>EXTENDED:</b> Vectors can be added and subtracted to find resultant vectors.",
                        "<b>EXTENDED:</b> A position vector describes the position of a point relative to an origin."
                    ]
                },

                "Probability": {
                    "1. Basic Probability": [
                        "<mark><b>CORE:</b> Probability measures how likely an event is to occur.</mark>",
                        "<mark><b>CORE:</b> Probability values lie between 0 and 1.</mark>",
                        "<mark><b>CORE:</b> Probability = number of successful outcomes / total number of possible outcomes.</mark>",
                        "<mark><b>CORE:</b> The sum of probabilities of all possible outcomes is 1.</mark>"
                    ],
                    "2. Combined Events": [
                        "<mark><b>CORE:</b> The probability of an event not happening = 1 − probability of the event happening.</mark>",
                        "<b>EXTENDED:</b> Use probability diagrams and tree diagrams to calculate probabilities of combined events.",
                        "<b>EXTENDED:</b> For independent events, multiply the probabilities of the events occurring together."
                    ]
                },

    "Statistics": {
                    "1. Averages and Range": [
                        "<mark><b>CORE:</b> Mean = sum of values / number of values.</mark>",
                        "<mark><b>CORE:</b> Median is the middle value when data is arranged in order.</mark>",
                        "<mark><b>CORE:</b> Mode is the most frequently occurring value.</mark>",
                        "<mark><b>CORE:</b> Range = highest value − lowest value.</mark>"
                    ],
                    "2. Representing Data": [
                        "<mark><b>CORE:</b> Bar charts are used to compare categories of data.</mark>",
                        "<mark><b>CORE:</b> Pie charts show proportions of a whole.</mark>",
                        "<mark><b>CORE:</b> Line graphs show changes over time.</mark>",
                        "<b>EXTENDED:</b> Histograms are used to represent continuous grouped data."
                    ],
                    "3. Cumulative Frequency and Scatter Graphs": [
                        "<b>EXTENDED:</b> Cumulative frequency is the running total of frequencies.",
                        "<b>EXTENDED:</b> A cumulative frequency graph can be used to estimate the median and quartiles.",
                        "<b>EXTENDED:</b> Scatter graphs show the relationship between two variables.",
                        "<b>EXTENDED:</b> Correlation can be positive, negative or absent."
                                     ]
                }
            },

            "Psychology": {

            "Memory and Forgetting": {
                "Types of Memory": [
                    "Sensory memory briefly stores information received through the senses.",
                    "Short-term memory holds a limited amount of information for a short period.",
                    "Long-term memory stores information for extended periods.",
                    "Memory can be affected by rehearsal, interference and retrieval cues."
                ],
                "Forgetting": [
                    "Forgetting is the inability to retrieve previously learned information.",
                    "Interference occurs when information learned earlier or later disrupts recall.",
                    "Retrieval failure occurs when information is stored but cannot be accessed.",
                    "Context and state can influence the retrieval of memories."
                ]
            },

            "Sleep and Dreams": {
                "Sleep": [
                    "Sleep is a naturally recurring state involving changes in awareness and brain activity.",
                    "The sleep cycle includes different stages, including non-REM and REM sleep.",
                    "REM sleep is commonly associated with vivid dreaming.",
                    "Sleep is important for physical restoration, learning and memory."
                ],
                "Dreams": [
                    "Dreams are experiences that occur during sleep.",
                    "Dreams may involve images, emotions, thoughts and remembered experiences.",
                    "Psychologists have proposed different explanations for why people dream.",
                    "Dream research can use self-reports and observations."
                ]
            },

            "Prosocial Behaviour": {
                "Helping Behaviour": [
                    "Prosocial behaviour refers to actions intended to benefit another person.",
                    "Altruism is helping behaviour motivated by concern for others.",
                    "The presence of other people can influence whether an individual offers help.",
                    "Situational factors and personal characteristics can affect helping behaviour."
                ],
                "Factors Affecting Helping": [
                    "The bystander effect describes how the presence of others can reduce an individual's likelihood of helping.",
                    "Diffusion of responsibility occurs when people share the perceived responsibility to act.",
                    "Empathy can increase the likelihood of helping another person.",
                    "Social norms can influence decisions to help."
                ]
            },

            "Visual Perception": {
                "Perception": [
                    "Perception is the process of interpreting information received through the senses.",
                    "Visual perception involves interpreting information received by the eyes.",
                    "Perceptual organisation helps people make sense of visual information.",
                    "Perception can be influenced by experience and expectations."
                ],
                "Visual Illusions": [
                    "A visual illusion occurs when visual information is interpreted in a way that differs from physical reality.",
                    "Illusions demonstrate that perception is not always a direct representation of the environment.",
                    "Context and surrounding information can influence visual interpretation.",
                    "Psychologists use visual illusions to investigate perceptual processes."
                ]
            },

            "Motivation and Needs": {
                "Motivation": [
                    "Motivation refers to the internal and external factors that direct behaviour.",
                    "Intrinsic motivation comes from personal interest or enjoyment.",
                    "Extrinsic motivation is influenced by external rewards or consequences.",
                    "Motivation can affect effort, persistence and performance."
                ],
                "Needs": [
                    "Needs are requirements that influence behaviour and wellbeing.",
                    "Psychological theories explain how different needs can influence motivation.",
                    "Individual and environmental factors can affect a person's priorities.",
                    "Motivation may change depending on circumstances."
                ]
            },

            "Language Development": {
                "Language Acquisition": [
                    "Language development involves learning to understand and use language.",
                    "Children develop language skills through interaction and exposure.",
                    "Vocabulary and grammar develop over time.",
                    "Psychologists investigate the influence of biological and environmental factors on language development."
                ],
                "Language and Communication": [
                    "Communication involves exchanging information through verbal and non-verbal methods.",
                    "Language allows people to express thoughts, feelings and ideas.",
                    "Social interaction provides opportunities to develop communication skills.",
                    "Psychologists study how language development changes with age and experience."
                ]
            },

            "Research Methods": {
                "Research Methods": [
                    "Psychologists use scientific methods to investigate behaviour and mental processes.",
                    "Experiments investigate relationships between variables.",
                    "Observations involve systematically recording behaviour.",
                    "Questionnaires and interviews collect information from participants.",
                    "Case studies investigate individuals or small groups in detail."
                ],
                "Research Concepts": [
                    "The independent variable is the variable manipulated by the researcher.",
                    "The dependent variable is the variable measured in an experiment.",
                    "Reliability refers to the consistency of research findings.",
                    "Validity refers to whether a study measures what it intends to measure.",
                    "Ethical guidelines include informed consent, confidentiality and protection from harm."
                ]
            }
        },

        "Hindi as a Second Language": {

            "Reading Comprehension": {
                "Understanding Texts": [
                    "अपठित गद्यांश को ध्यानपूर्वक पढ़कर उसके मुख्य विचार को समझना चाहिए।",
                    "प्रश्नों के उत्तर पाठ में दी गई जानकारी के आधार पर लिखने चाहिए।",
                    "मुख्य विचार और सहायक विवरणों में अंतर समझना आवश्यक है।",
                    "संदर्भ के अनुसार कठिन शब्दों का अर्थ समझने का अभ्यास करें।"
                ],
                "Inference and Vocabulary": [
                    "लेखक के विचार और भाव को समझकर उत्तर लिखें।",
                    "संदर्भ के आधार पर शब्दों का अर्थ पहचानें।",
                    "उत्तर स्पष्ट, सटीक और अपने शब्दों में लिखने का अभ्यास करें।"
                ]
            },

            "Writing Skills": {
                "Formal and Informal Writing": [
                    "औपचारिक पत्र में उचित संबोधन, विषय और विनम्र भाषा का प्रयोग करें।",
                    "अनौपचारिक पत्र में मित्रों और परिवार के साथ सहज भाषा का प्रयोग किया जा सकता है।",
                    "लेखन में विचारों को क्रमबद्ध और स्पष्ट रूप से प्रस्तुत करें।"
                ],
                "Paragraph and Essay Writing": [
                    "अनुच्छेद में एक मुख्य विचार पर ध्यान केंद्रित करें।",
                    "निबंध में भूमिका, मुख्य भाग और निष्कर्ष शामिल करें।",
                    "उचित उदाहरणों और संबंधित विवरणों से अपने विचार स्पष्ट करें।",
                    "वर्तनी, व्याकरण और विराम चिह्नों की जाँच करें।"
                ]
            },

            "Listening Skills": {
                "Understanding Spoken Hindi": [
                    "बोली गई हिंदी को ध्यान से सुनकर मुख्य जानकारी पहचानें।",
                    "व्यक्ति, स्थान, समय और घटनाओं से संबंधित विवरण समझें।",
                    "बातचीत के संदर्भ और वक्ता के उद्देश्य को पहचानने का अभ्यास करें।"
                ]
            },

            "Grammar and Vocabulary": {
                "Grammar": [
                    "संज्ञा किसी व्यक्ति, स्थान, वस्तु या भाव का नाम बताती है।",
                    "सर्वनाम संज्ञा के स्थान पर प्रयोग किया जाता है।",
                    "विशेषण संज्ञा या सर्वनाम की विशेषता बताता है।",
                    "क्रिया किसी कार्य या अवस्था को दर्शाती है।",
                    "काल से कार्य के होने के समय का पता चलता है।"
                ],
                "Sentence Construction": [
                    "वाक्य में शब्दों का सही क्रम और व्याकरण आवश्यक है।",
                    "लिंग और वचन के अनुसार शब्दों का सही प्रयोग करें।",
                    "सही विराम चिह्नों का प्रयोग अर्थ को स्पष्ट बनाता है।"
                ]
            },

            "Everyday Communication": {
                "Everyday Situations": [
                    "दैनिक जीवन में अभिवादन और परिचय देना सीखें।",
                    "रास्ता पूछने, खरीदारी करने और जानकारी प्राप्त करने से संबंधित भाषा का अभ्यास करें।",
                    "अपनी पसंद, रुचियों और अनुभवों को स्पष्ट रूप से व्यक्त करें।"
                ],
                "Conversation Skills": [
                    "बातचीत में उचित शब्दों और विनम्र भाषा का प्रयोग करें।",
                    "दूसरे व्यक्ति की बात ध्यान से सुनें और उचित उत्तर दें।",
                    "अपने विचारों को सरल और स्पष्ट वाक्यों में व्यक्त करें।"
                ]
            }
        },

        "French – Foreign Language": {

            "Everyday Activities": {
                "Daily Routine": [
                    "Use common French verbs to describe daily routines.",
                    "Learn vocabulary for meals, school, hobbies and free-time activities.",
                    "Use the present tense to describe regular activities.",
                    "Use time expressions to explain when activities take place."
                ],
                "Food and Drink": [
                    "Learn vocabulary for food, drinks and meals.",
                    "Use appropriate expressions when ordering food.",
                    "Express likes and dislikes using aimer, préférer and détester."
                ]
            },

            "Personal and Social Life": {
                "Family and Relationships": [
                    "Learn vocabulary for family members and relationships.",
                    "Describe people using adjectives.",
                    "Use possessive adjectives such as mon, ma, mes, ton and ta."
                ],
                "Health and Lifestyle": [
                    "Describe healthy habits and everyday problems.",
                    "Learn vocabulary for parts of the body and common illnesses.",
                    "Use modal expressions such as devoir and pouvoir."
                ]
            },

            "The World Around Us": {
                "Home and Local Area": [
                    "Describe your house, rooms and furniture.",
                    "Learn vocabulary for places in a town and local facilities.",
                    "Use prepositions to describe locations."
                ],
                "Environment and Travel": [
                    "Learn vocabulary related to weather, transport and the environment.",
                    "Describe places and give directions.",
                    "Use future expressions to discuss travel plans."
                ]
            },

            "The World of Work": {
                "Education and Employment": [
                    "Learn vocabulary for school subjects and educational activities.",
                    "Describe future ambitions and career choices.",
                    "Use the near future and simple future to discuss plans."
                ],
                "Workplace Communication": [
                    "Understand common workplace vocabulary.",
                    "Describe jobs, responsibilities and working conditions.",
                    "Give opinions about different careers."
                ]
            },

            "The International World": {
                "Countries and Cultures": [
                    "Learn the names of countries, nationalities and languages.",
                    "Discuss cultural activities and traditions.",
                    "Describe holidays and international experiences."
                ],
                "Global Issues": [
                    "Learn vocabulary related to the environment and global issues.",
                    "Express opinions about international topics.",
                    "Give reasons to support an opinion using parce que and car."
                ]
            },

            "Grammar and Vocabulary": {
                "Verb Conjugation": [
                    "Conjugate regular -er, -ir and -re verbs in the present tense.",
                    "Learn common irregular verbs such as être, avoir, aller and faire.",
                    "Use the passé composé to describe completed past events.",
                    "Use the imperfect tense for descriptions and repeated past actions."
                ],
                "Sentence Structure": [
                    "Use articles, adjectives and pronouns correctly.",
                    "Understand masculine and feminine nouns.",
                    "Use negative constructions such as ne...pas.",
                    "Form questions using est-ce que, inversion and question words."
                ]
            }
        },

        "First Language English (FLE)": {

            "Reading Comprehension": {
                "Understanding Texts": [
                    "Identify explicit information and key details in a passage.",
                    "Make inferences using evidence from the text.",
                    "Summarise the main ideas in a passage.",
                    "Select relevant information without unnecessary repetition."
                ],
                "Writer's Purpose and Audience": [
                    "Identify the purpose of a text, such as to inform, describe, explain or persuade.",
                    "Consider the intended audience and the effect of the text.",
                    "Support interpretations with relevant textual evidence."
                ]
            },

            "Understanding Writer's Effects": {
                "Language Analysis": [
                    "Identify words and phrases that create particular effects.",
                    "Explain how imagery and figurative language influence the reader.",
                    "Analyse the impact of word choice and connotations.",
                    "Explain how sentence structure contributes to meaning and tone."
                ],
                "Structure and Tone": [
                    "Identify changes in tone and mood throughout a text.",
                    "Explain how the organisation of ideas affects the reader.",
                    "Analyse how openings and endings contribute to the overall effect."
                ]
            },

            "Directed Writing": {
                "Writing for a Purpose": [
                    "Adapt language and style to suit the task and intended audience.",
                    "Use relevant information from the given passage.",
                    "Develop ideas clearly rather than copying large sections of the source.",
                    "Use an appropriate format, such as a speech, letter, article or report."
                ],
                "Organisation and Argument": [
                    "Present ideas in a logical sequence.",
                    "Use paragraphs to organise different points.",
                    "Support opinions with explanations and relevant examples.",
                    "Use an appropriate opening and conclusion."
                ]
            },

            "Composition": {
                "Descriptive Writing": [
                    "Create a clear picture using precise vocabulary and sensory details.",
                    "Use imagery and varied sentence structures.",
                    "Organise descriptions carefully to guide the reader."
                ],
                "Narrative Writing": [
                    "Develop a clear plot with a beginning, development and ending.",
                    "Create believable characters and settings.",
                    "Use dialogue and description effectively.",
                    "Maintain a consistent viewpoint and tense."
                ]
            },

            "Vocabulary and Language Skills": {
                "Vocabulary": [
                    "Choose precise words to communicate ideas effectively.",
                    "Use varied vocabulary while maintaining clarity.",
                    "Understand how connotations influence meaning."
                ],
                "Accuracy": [
                    "Use a range of sentence structures accurately.",
                    "Maintain consistent tense and agreement.",
                    "Check spelling, punctuation and grammar.",
                    "Use paragraphs and linking expressions to improve cohesion."
                ]
            }
        },

        "English as a Second Language (ESL)": {

            "Reading": {
                "Comprehension": [
                    "Identify the main idea and specific details in a text.",
                    "Understand vocabulary from context.",
                    "Identify the purpose and intended audience of a text.",
                    "Make simple inferences using information from the passage."
                ],
                "Reading Techniques": [
                    "Skim a text to understand its general meaning.",
                    "Scan a text to locate specific information.",
                    "Read questions carefully and select relevant evidence."
                ]
            },

            "Writing": {
                "Writing Skills": [
                    "Organise ideas into clear and logical paragraphs.",
                    "Use appropriate vocabulary and sentence structures.",
                    "Write accurately using correct grammar and punctuation."
                ],
                "Functional Writing": [
                    "Write emails, letters, reports and articles using suitable formats.",
                    "Adapt tone and language to suit the reader.",
                    "Include relevant details and organise information clearly."
                ]
            },

            "Listening": {
                "Listening Comprehension": [
                    "Identify the main points in spoken English.",
                    "Listen for specific information such as names, dates and places.",
                    "Recognise opinions, attitudes and feelings.",
                    "Use context to understand unfamiliar words."
                ],
                "Listening Strategies": [
                    "Read questions before listening when permitted.",
                    "Focus on key words and relevant details.",
                    "Check answers against the information heard."
                ]
            },

            "Speaking": {
                "Spoken Communication": [
                    "Express ideas and opinions clearly.",
                    "Give explanations and examples to support answers.",
                    "Ask and answer questions appropriately.",
                    "Use suitable pronunciation, stress and intonation."
                ],
                "Discussion Skills": [
                    "Take turns during a conversation.",
                    "Agree and disagree politely.",
                    "Develop answers with relevant details."
                ]
            },

            "Grammar and Vocabulary": {
                "Grammar": [
                    "Use present, past and future tenses correctly.",
                    "Understand subject-verb agreement.",
                    "Use articles, prepositions and pronouns accurately.",
                    "Construct questions and negative sentences."
                ],
                "Vocabulary": [
                    "Build vocabulary related to school, work, travel and everyday life.",
                    "Use synonyms to avoid unnecessary repetition.",
                    "Choose words appropriate to the context."
                ]
            },

              "Everyday Communication": {
                "Practical English": [
                    "Understand common signs, notices and instructions.",
                    "Make requests and give suggestions politely.",
                    "Describe experiences, plans and preferences.",
                    "Communicate effectively in everyday situations."
                ]
            }
        }
    },

    "AS Level": {

        "Physics": {

            "Physical Quantities and Units": {
                "Physical Quantities": [
                    "A physical quantity is a measurable property expressed using a numerical value and a unit.",
                    "Base quantities include length, mass, time, electric current, temperature and amount of substance.",
                    "Derived quantities are obtained by combining base quantities, such as velocity, force and density."
                ],
                "Units and Measurements": [
                    "SI units are internationally accepted standard units.",
                    "Prefixes include micro (μ), milli (m), kilo (k) and mega (M).",
                    "Scalar quantities have magnitude only, while vector quantities have magnitude and direction."
                ],
                "Measurement Errors": [
                    "Random errors cause readings to vary unpredictably.",
                    "Systematic errors cause readings to differ consistently from the true value.",
                    "Percentage uncertainty = (absolute uncertainty / measured value) × 100%."
                ]
            },

            "Kinematics": {
                "Distance and Displacement": [
                    "Distance is the total length of the path travelled and is a scalar.",
                    "Displacement is the straight-line change in position in a specified direction and is a vector.",
                    "Speed is the rate of change of distance."
                ],
                "Velocity and Acceleration": [
                    "Velocity is the rate of change of displacement.",
                    "Acceleration is the rate of change of velocity.",
                    "Average velocity = displacement / time.",
                    "Acceleration = change in velocity / time."
                ],
                "Motion Graphs": [
                    "The gradient of a displacement-time graph gives velocity.",
                    "The gradient of a velocity-time graph gives acceleration.",
                    "The area under a velocity-time graph gives displacement.",
                    "The area under an acceleration-time graph gives change in velocity."
                ],
                "Equations of Motion": [
                    "For constant acceleration: v = u + at.",
                    "s = ut + ½at².",
                    "v² = u² + 2as.",
                    "s = ½(u + v)t.",
                    "u is initial velocity, v is final velocity, a is acceleration, s is displacement and t is time."
                ]
            },

            "Dynamics": {
                "Newton's Laws": [
                    "Newton's First Law: an object remains at rest or moves with constant velocity unless acted upon by a resultant external force.",
                    "Newton's Second Law: resultant force equals the rate of change of momentum.",
                    "For constant mass, F = ma.",
                    "Newton's Third Law: when two objects interact, they exert equal and opposite forces on each other."
                ],
                "Momentum": [
                    "Momentum = mass × velocity.",
                    "p = mv.",
                    "Momentum is a vector quantity.",
                    "Impulse = change in momentum = FΔt."
                ],
                "Conservation of Momentum": [
                    "The total momentum of a system remains constant if no resultant external force acts on it.",
                    "Total momentum before a collision equals total momentum after the collision.",
                    "In an elastic collision, both momentum and kinetic energy are conserved."
                ]
            },

            "Forces, Density and Pressure": {
                "Types of Forces": [
                    "Weight is the gravitational force acting on an object: W = mg.",
                    "Normal contact force acts perpendicular to a surface.",
                    "Friction opposes relative motion or attempted motion between surfaces.",
                    "Tension is the pulling force transmitted through a string or cable."
                ],
                "Density": [
                    "Density is mass per unit volume.",
                    "Density = mass / volume.",
                    "ρ = m/V.",
                    "The SI unit of density is kg m⁻³."
                ],
                "Pressure": [
                    "Pressure is force acting normally per unit area.",
                    "Pressure = force / area.",
                    "P = F/A.",
                    "The SI unit of pressure is the pascal (Pa).",
                    "Liquid pressure increases with depth and density: p = ρgh."
                ]
            },

            "Work, Energy and Power": {
                "Work Done": [
                    "Work is done when a force causes displacement.",
                    "Work done = force × displacement in the direction of the force.",
                    "W = Fs cos θ.",
                    "The SI unit of work is the joule (J)."
                ],
                "Energy": [
                    "Kinetic energy = ½mv².",
                    "Gravitational potential energy change = mgΔh.",
                    "Energy can be transferred between stores but cannot be created or destroyed.",
                    "Efficiency = useful energy output / total energy input × 100%."
                ],
                "Power": [
                    "Power is the rate of doing work or transferring energy.",
                    "P = W/t.",
                    "Power = energy transferred / time.",
                    "The SI unit of power is the watt (W)."
                ]
            },

            "Deformation of Solids": {
                "Stress and Strain": [
                    "Stress is force per unit cross-sectional area.",
                    "Stress = F/A.",
                    "Strain is the ratio of extension to original length.",
                    "Strain = x/L and has no unit."
                ],
                "Hooke's Law": [
                    "For a spring obeying Hooke's law, extension is directly proportional to applied force.",
                    "F = kx, where k is the spring constant.",
                    "The limit of proportionality is the point beyond which force is no longer directly proportional to extension."
                ],
                "Elastic and Plastic Deformation": [
                    "Elastic deformation is reversed when the force is removed.",
                    "Plastic deformation causes permanent change in shape or length.",
                    "The Young modulus is stress divided by strain.",
                    "Young modulus = FL/Ax."
                ],
                "Energy Stored in a Spring": [
                    "The elastic potential energy stored is E = ½Fx.",
                    "For a spring obeying Hooke's law, E = ½kx².",
                    "The area under a force-extension graph represents work done."
                ]
            },

            "Waves": {
                "Wave Properties": [
                    "Waves transfer energy without transferring matter overall.",
                    "Transverse waves have oscillations perpendicular to the direction of energy transfer.",
                    "Longitudinal waves have oscillations parallel to the direction of energy transfer.",
                    "Amplitude is the maximum displacement from equilibrium."
                ],
                "Wave Equation": [
                    "Wave speed = frequency × wavelength.",
                    "v = fλ.",
                    "Frequency is the number of complete oscillations per second.",
                    "Period is the time taken for one complete oscillation: T = 1/f."
                ],
                "Wave Behaviour": [
                    "Reflection occurs when waves bounce off a boundary.",
                    "Refraction occurs when wave speed changes as a wave enters another medium.",
                    "Diffraction is the spreading of waves through a gap or around an obstacle.",
                    "Diffraction is greatest when the gap size is similar to the wavelength."
                ]
            },

            "Superposition": {
                "Principle of Superposition": [
                    "When two or more waves overlap, the resultant displacement is the sum of their individual displacements.",
                    "Constructive interference occurs when waves meet in phase.",
                    "Destructive interference occurs when waves meet in antiphase."
                ],
                "Coherence and Interference": [
                    "Coherent sources have the same frequency and a constant phase difference.",
                    "A path difference of nλ produces constructive interference.",
                    "A path difference of (n + ½)λ produces destructive interference."
                ],
                "Stationary Waves": [
                    "Stationary waves form when two waves of the same frequency and similar amplitude travel in opposite directions.",
                    "Nodes are points of zero displacement.",
                    "Antinodes are points of maximum displacement.",
                    "Adjacent nodes are separated by λ/2."
                ],
                "Diffraction Gratings": [
                    "A diffraction grating contains many equally spaced slits.",
                    "The grating equation is d sin θ = nλ.",
                    "d is slit separation, θ is diffraction angle and n is the order."
                ]
            },

            "Electric Fields": {
                "Electric Charge": [
                    "There are two types of electric charge: positive and negative.",
                    "Like charges repel and unlike charges attract.",
                    "Charge is measured in coulombs (C).",
                    "Charge is conserved."
                ],
                "Coulomb's Law": [
                    "The electrostatic force between two point charges depends on the product of their charges and the inverse square of their separation.",
                    "F = Q₁Q₂ / (4πε₀r²).",
                    "The force acts along the line joining the charges."
                ],
                "Electric Fields": [
                    "An electric field is a region where an electric charge experiences a force.",
                    "Electric field strength is force per unit positive test charge.",
                    "E = F/Q.",
                    "For a uniform field, E = V/d.",
                    "Electric field lines point away from positive charges and towards negative charges."
                ],
                "Electric Potential": [
                    "Electric potential is work done per unit positive charge in bringing a charge from infinity.",
                    "Potential difference = energy transferred / charge.",
                    "V = W/Q.",
                    "The SI unit of potential is the volt (V)."
                ]
            },

            "Capacitance": {
                "Capacitors": [
                    "A capacitor stores charge and electrical energy.",
                    "Capacitance is the charge stored per unit potential difference.",
                    "C = Q/V.",
                    "The SI unit of capacitance is the farad (F)."
                ],
                "Parallel Plate Capacitors": [
                    "Capacitance increases with plate area.",
                    "Capacitance decreases when plate separation increases.",
                    "A dielectric increases capacitance by reducing the electric field between the plates."
                ],
                "Energy Stored": [
                    "Energy stored in a capacitor = ½QV.",
                    "E = ½CV².",
                    "E = Q²/(2C)."
                ],
                "Charging and Discharging": [
                    "During charging, capacitor charge and potential difference increase.",
                    "During discharging, charge and potential difference decrease exponentially.",
                    "The time constant is τ = RC.",
                    "After one time constant, a discharging capacitor has approximately 37% of its initial charge."
                ]
            },

            "Current of Electricity": {
                "Electric Current": [
                    "Current is the rate of flow of charge.",
                    "I = Q/t.",
                    "The SI unit of current is the ampere (A).",
                    "Conventional current flows from positive to negative."
                ],
                "Resistance and Ohm's Law": [
                    "Resistance is the ratio of potential difference to current.",
                    "R = V/I.",
                    "Ohm's law states that current is directly proportional to potential difference when temperature and other physical conditions remain constant.",
                    "The SI unit of resistance is the ohm (Ω)."
                ],
                "Resistors in Circuits": [
                    "For resistors in series, total resistance is R = R₁ + R₂ + ...",
                    "For resistors in parallel, 1/R = 1/R₁ + 1/R₂ + ...",
                    "Current is the same through components in series.",
                    "Potential difference is the same across components in parallel."
                ],
                "Electrical Power": [
                    "Electrical power = IV.",
                    "Using Ohm's law, P = I²R and P = V²/R.",
                    "Electrical energy transferred = Pt.",
                    "Electrical energy can also be calculated using E = QV."
                ]
            }
        },

        "Chemistry": {

            "Atomic Structure": {
                "Subatomic Particles": [
                    "Atoms contain protons, neutrons and electrons.",
                    "Protons have a relative charge of +1 and relative mass of 1.",
                    "Neutrons have no charge and relative mass of 1.",
                    "Electrons have a relative charge of -1 and a very small relative mass."
                ],
                "Atomic and Proton Numbers": [
                    "The proton number is the number of protons in the nucleus.",
                    "The nucleon number is the total number of protons and neutrons.",
                    "Number of neutrons = nucleon number − proton number.",
                    "Atoms are electrically neutral because they contain equal numbers of protons and electrons."
                ],
                "Isotopes and Electron Configuration": [
                    "Isotopes are atoms of the same element with the same proton number but different neutron numbers.",
                    "Electrons occupy shells and subshells with specific energy levels.",
                    "Electrons fill lower-energy orbitals before higher-energy orbitals.",
                    "Orbitals can hold a maximum of two electrons with opposite spins."
                ]
            },

            "Atoms, Molecules and Stoichiometry": {
                "The Mole": [
                    "One mole contains 6.02 × 10²³ particles.",
                    "The Avogadro constant is 6.02 × 10²³ mol⁻¹.",
                    "Amount of substance = mass / molar mass.",
                    "n = m/M."
                ],
                "Chemical Equations": [
                    "A balanced chemical equation has equal numbers of each type of atom on both sides.",
                    "The coefficients in an equation represent mole ratios.",
                    "State symbols include (s), (l), (g) and (aq)."
                ],
                "Concentration and Gas Calculations": [
                    "Concentration = amount of substance / volume.",
                    "c = n/V.",
                    "For gases, pV = nRT.",
                    "At room conditions, one mole of gas occupies approximately 24 dm³."
                ],
                "Empirical and Molecular Formulae": [
                    "The empirical formula gives the simplest whole-number ratio of atoms.",
                    "The molecular formula gives the actual number of each type of atom.",
                    "Molecular formula = empirical formula × integer multiplier."
                ],
                "Titrations": [
                    "Titration determines the concentration of an unknown solution using a solution of known concentration.",
                    "A suitable indicator is selected according to the reaction.",
                    "Use the balanced equation to calculate mole ratios."
                ]
            },

            "Chemical Bonding": {
                "Ionic Bonding": [
                    "Ionic bonding involves electrostatic attraction between oppositely charged ions.",
                    "Ions form through electron transfer.",
                    "Ionic compounds usually have high melting and boiling points.",
                    "Ionic compounds conduct electricity when molten or dissolved in water because their ions are mobile."
                ],
                "Covalent Bonding": [
                    "Covalent bonding involves the sharing of electron pairs between atoms.",
                    "A single bond contains one shared pair of electrons.",
                    "Double and triple bonds contain two and three shared pairs respectively.",
                    "Coordinate bonding occurs when both electrons in a shared pair are donated by one atom."
                ],
                "Metallic Bonding": [
                    "Metallic bonding is the electrostatic attraction between positive metal ions and delocalised electrons.",
                    "Metals conduct electricity because delocalised electrons are mobile.",
                    "Metal layers can slide over one another, making metals malleable."
                ],
                "Shapes and Intermolecular Forces": [
                    "Electron pairs repel and arrange themselves as far apart as possible.",
                    "Lone pairs repel more strongly than bonding pairs.",
                    "Intermolecular forces include London forces, permanent dipole-dipole attractions and hydrogen bonding.",
                    "Hydrogen bonding occurs when hydrogen is bonded to nitrogen, oxygen or fluorine."
                ]
            },

            "States of Matter": {
                "Gases": [
                    "Gas particles move randomly and collide with the walls of their container.",
                    "Gas pressure is caused by collisions of particles with container walls.",
                    "Temperature is proportional to the average kinetic energy of gas particles in kelvin."
                ],
                "Ideal Gas Equation": [
                    "The ideal gas equation is pV = nRT.",
                    "p is pressure, V is volume, n is amount, R is the gas constant and T is temperature in kelvin.",
                    "An ideal gas has negligible intermolecular forces and particles with negligible volume."
                ],
                "Kinetic Theory": [
                    "Increasing temperature increases the average kinetic energy of gas particles.",
                    "At constant temperature, gas particles have the same average kinetic energy.",
                    "Real gases deviate from ideal behaviour at high pressures and low temperatures."
                ]
            },

            "Chemical Energetics": {
                "Enthalpy Changes": [
                    "Enthalpy change is the heat energy change at constant pressure.",
                    "Exothermic reactions release heat and have negative enthalpy changes.",
                    "Endothermic reactions absorb heat and have positive enthalpy changes.",
                    "ΔH = energy absorbed − energy released."
                ],
                "Enthalpy Calculations": [
                    "q = mcΔT.",
                    "q is heat energy, m is mass, c is specific heat capacity and ΔT is temperature change.",
                    "Molar enthalpy change = heat energy transferred / number of moles.",
                    "Bond breaking is endothermic and bond making is exothermic."
                ],
                "Hess's Law": [
                    "Hess's law states that the enthalpy change for a reaction is independent of the route taken.",
                    "Use enthalpy cycles to calculate unknown enthalpy changes.",
                    "Enthalpy change of reaction = sum of bond energies broken − sum of bond energies formed."
                ]
            },

            "Electrochemistry": {
                "Redox Reactions": [
                    "Oxidation is the loss of electrons.",
                    "Reduction is the gain of electrons.",
                    "Oxidation involves an increase in oxidation number.",
                    "Reduction involves a decrease in oxidation number."
                ],
                "Electrochemical Cells": [
                    "An electrochemical cell converts chemical energy into electrical energy.",
                    "Oxidation occurs at the anode and reduction occurs at the cathode.",
                    "Electrons flow through the external circuit from the negative electrode to the positive electrode."
                ],
                "Electrode Potentials": [
                    "Standard electrode potentials are measured relative to the standard hydrogen electrode.",
                    "A more positive standard electrode potential indicates a greater tendency for reduction.",
                    "E°cell = E°(positive electrode) − E°(negative electrode)."
                ],
                "Electrolysis": [
                    "Electrolysis uses electrical energy to drive a non-spontaneous chemical reaction.",
                    "Positive ions move towards the cathode.",
                    "Negative ions move towards the anode.",
                    "The products depend on the ions present and the electrode material."
                ]
            },

            "Equilibria": {
                "Dynamic Equilibrium": [
                    "Dynamic equilibrium occurs in a closed system when forward and reverse reaction rates are equal.",
                    "The concentrations of reactants and products remain constant.",
                    "The forward and reverse reactions continue at equilibrium."
                ],
                "Le Chatelier's Principle": [
                    "A system at equilibrium responds to a change by opposing that change.",
                    "Increasing concentration favours the reaction that uses up the added substance.",
                    "Increasing pressure favours the side with fewer gas molecules.",
                    "Increasing temperature favours the endothermic direction."
                ],
                "Equilibrium Constants": [
                    "For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ.",
                    "Pure solids and liquids are excluded from the Kc expression.",
                    "A large Kc indicates products are favoured at equilibrium.",
                    "A small Kc indicates reactants are favoured."
                ]
            },

            "Reaction Kinetics": {
                "Reaction Rate": [
                    "Rate of reaction measures the change in concentration of a reactant or product per unit time.",
                    "Rate increases when temperature or reactant concentration increases.",
                    "Increasing surface area can increase the rate of reactions involving solids."
                ],
                "Collision Theory": [
                    "Particles must collide with sufficient energy and suitable orientation to react.",
                    "The minimum energy required for a successful collision is activation energy.",
                    "A catalyst provides an alternative pathway with lower activation energy."
                ],
                "Rate Equations": [
                    "A rate equation links reaction rate to reactant concentrations.",
                    "Rate = k[A]ᵐ[B]ⁿ.",
                    "The overall order is m + n.",
                    "The rate constant is affected by temperature."
                ],
                "Reaction Mechanisms": [
                    "A reaction mechanism describes the sequence of elementary steps in a reaction.",
                    "The slowest step is often the rate-determining step.",
                    "Experimental data is used to determine the rate equation."
                ]
            },

            "The Periodic Table": {
                "Periodic Trends": [
                    "Elements are arranged in order of increasing proton number.",
                    "Elements in the same group have similar outer-shell electron configurations.",
                    "Across a period, atomic radius generally decreases because nuclear charge increases.",
                    "Down a group, atomic radius generally increases because additional electron shells are occupied."
                ],
                "Ionisation Energy": [
                    "First ionisation energy is the energy required to remove one electron from each atom in one mole of gaseous atoms.",
                    "Ionisation energy generally increases across a period.",
                    "Ionisation energy generally decreases down a group.",
                    "Subshell and electron-pairing effects cause some irregularities."
                ],
                "Electron Affinity and Electronegativity": [
                    "Electron affinity is the energy change when an electron is added to a gaseous atom.",
                    "Electronegativity is the ability of an atom to attract a bonding pair of electrons.",
                    "Electronegativity generally increases across a period and decreases down a group."
                ]
            },

            "Group 2": {
                "Properties of Group 2": [
                    "Group 2 elements are known as alkaline earth metals.",
                    "They have two electrons in their outer shell and commonly form 2+ ions.",
                    "Reactivity generally increases down the group because the outer electrons are further from the nucleus."
                ],
                "Reactions of Group 2": [
                    "Group 2 metals react with oxygen to form oxides.",
                    "They react with water to form metal hydroxides and hydrogen.",
                    "Group 2 oxides react with acids to form salts and water.",
                    "Hydroxide solubility generally increases down the group."
                ],
                "Thermal Stability": [
                    "The thermal stability of Group 2 carbonates and nitrates increases down the group.",
                    "Carbonates decompose to form metal oxides and carbon dioxide.",
                    "Nitrates decompose to form metal oxides, nitrogen dioxide and oxygen."
                ]
            },

            "Chemistry of Transition Elements": {
                "Transition Element Properties": [
                    "Transition elements form at least one ion with an incomplete d subshell.",
                    "They often have variable oxidation states.",
                    "Many transition metal ions form coloured compounds.",
                    "Transition metals and their compounds often act as catalysts."
                ],
                "Complex Ions": [
                    "A complex ion contains a central metal ion surrounded by ligands.",
                    "Ligands donate lone pairs to form coordinate bonds.",
                    "Coordination number is the number of coordinate bonds formed to the central metal ion.",
                    "Complex ions can have different shapes and colours."
                ],
                "Catalysis": [
                    "Homogeneous catalysts are in the same phase as the reactants.",
                    "Heterogeneous catalysts are in a different phase from the reactants.",
                    "Transition metals can catalyse reactions through variable oxidation states or adsorption."
                ]
            },

            "An Introduction to Organic Chemistry": {
                "Organic Compounds": [
                    "Organic chemistry mainly studies carbon-containing compounds.",
                    "A homologous series has the same functional group and general formula.",
                    "Members of a homologous series have similar chemical properties.",
                    "Successive members differ by CH₂."
                ],
                "Naming and Isomerism": [
                    "IUPAC names identify the longest carbon chain and its functional groups.",
                    "Structural isomers have the same molecular formula but different structural formulae.",
                    "Displayed formulae show all atoms and bonds.",
                    "Skeletal formulae use lines to represent carbon-carbon bonds."
                ],
                "Reaction Types": [
                    "Addition reactions add atoms to a molecule, often across a double bond.",
                    "Substitution reactions replace one atom or group with another.",
                    "Elimination reactions remove atoms or groups to form a multiple bond.",












                    "Oxidation and reduction involve changes in oxidation state or electron transfer."
                ]
            },

            "Hydrocarbons": {
                "Alkanes": [
                    "Alkanes are saturated hydrocarbons with the general formula CnH2n+2.",
                    "They contain only single carbon-carbon bonds.",
                    "Alkanes undergo combustion and free-radical substitution."
                ],
                "Alkenes": [
                    "Alkenes are unsaturated hydrocarbons containing a carbon-carbon double bond.",
                    "The general formula of an acyclic alkene with one double bond is CnH2n.",
                    "Alkenes undergo electrophilic addition reactions.",
                    "Bromine water changes from orange to colourless in the presence of an alkene."
                ],
                "Petroleum and Combustion": [
                    "Crude oil is separated into fractions by fractional distillation.",
                    "Cracking converts long-chain hydrocarbons into shorter alkanes and alkenes.",
                    "Complete combustion produces carbon dioxide and water.",
                    "Incomplete combustion can produce carbon monoxide and carbon."
                ]
            },

            "Halogen Compounds": {
                "Halogenoalkanes": [
                    "Halogenoalkanes contain a carbon-halogen bond.",
                    "The carbon-halogen bond is polar because halogens are more electronegative than carbon.",
                    "The carbon-halogen bond generally becomes weaker down the group."
                ],
                "Nucleophilic Substitution": [
                    "A nucleophile donates a pair of electrons to an electron-deficient carbon.",
                    "Aqueous hydroxide ions can replace a halogen to form an alcohol.",
                    "Cyanide ions can replace a halogen to form a nitrile."
                ],
                "Elimination": [
                    "Elimination removes a small molecule from a compound to form a double bond.",
                    "Ethanolic hydroxide ions can promote elimination in halogenoalkanes.",
                    "Elimination competes with nucleophilic substitution under suitable conditions."
                ]
            },

            "Hydroxy Compounds": {
                "Alcohols": [
                    "Alcohols contain the hydroxyl functional group, –OH.",
                    "The general formula for saturated monohydric alcohols is CnH2n+1OH.",
                    "Alcohols can form hydrogen bonds, giving them relatively high boiling points."
                ],
                "Reactions of Alcohols": [
                    "Alcohols undergo combustion to form carbon dioxide and water when combustion is complete.",
                    "Oxidation of primary alcohols can produce aldehydes and then carboxylic acids.",
                    "Secondary alcohols oxidise to ketones.",
                    "Tertiary alcohols are resistant to oxidation under normal conditions."
                ],
                "Phenols": [
                    "Phenols contain an –OH group directly attached to a benzene ring.",
                    "Phenol is a weak acid and reacts with sodium hydroxide.",
                    "Phenol undergoes electrophilic substitution more readily than benzene."
                ]
            },

            "Carbonyl Compounds": {
                "Aldehydes and Ketones": [
                    "Aldehydes contain the –CHO functional group.",
                    "Ketones contain a carbonyl group within the carbon chain.",
                    "Both contain the C=O bond."
                ],
                "Oxidation and Reduction": [
                    "Aldehydes can be oxidised to carboxylic acids.",
                    "Ketones are resistant to oxidation by common oxidising agents.",
                    "Aldehydes and ketones can be reduced to alcohols using suitable reducing agents."
                ],
                "Chemical Tests": [
                    "Tollens' reagent gives a silver mirror with an aldehyde.",
                    "Fehling's solution produces a brick-red precipitate with an aldehyde.",
                    "2,4-DNPH gives an orange precipitate with aldehydes and ketones."
                ]
            },

            "Carboxylic Acids": {
                "Structure and Properties": [
                    "Carboxylic acids contain the –COOH functional group.",
                    "They are weak acids because they only partially dissociate in water.",
                    "They can form hydrogen bonds."
                ],
                "Reactions": [
                    "Carboxylic acids react with metals to produce salts and hydrogen.",
                    "They react with carbonates to produce salts, water and carbon dioxide.",
                    "They react with alcohols to form esters and water."
                ],
                "Esters": [
                    "Esters contain the –COO– functional group.",
                    "Esterification is usually carried out using an acid catalyst.",
                    "Esters often have characteristic fruity smells."
                ]
            },

            "Nitrogen Compounds": {
                "Amines": [
                    "Amines are derivatives of ammonia in which hydrogen atoms are replaced by carbon-containing groups.",
                    "Amines act as bases because nitrogen has a lone pair of electrons.",
                    "Amines react with acids to form salts."
                ],
                "Amides": [
                    "Amides contain the –CONH₂ functional group or related structures.",
                    "Amides can be formed from carboxylic acid derivatives and ammonia or amines.",
                    "Amides can be hydrolysed under acidic or alkaline conditions."
                ],
                "Nitriles": [
                    "Nitriles contain the –CN functional group.",
                    "Nitriles can be prepared by nucleophilic substitution using cyanide ions.",
                    "Hydrolysis of nitriles produces carboxylic acids or their salts."
                ]
            },

            "Polymerisation": {
                "Addition Polymerisation": [
                    "Addition polymerisation involves joining unsaturated monomers.",
                    "The double bond in each monomer opens to form a polymer chain.",
                    "No small molecule is eliminated during addition polymerisation.",
                    "The repeating unit is obtained from the monomer structure."
                ],
                "Condensation Polymerisation": [
                    "Condensation polymerisation joins monomers with two functional groups.",
                    "A small molecule, often water or hydrogen chloride, is eliminated.",
                    "Polyesters and polyamides are examples of condensation polymers."
                ],
                "Polymer Properties": [
                    "Polymer properties depend on chain length, branching and intermolecular forces.",
                    "Thermoplastics soften when heated and can be reshaped.",
                    "Thermosetting polymers form cross-linked structures and do not soften easily."
                ]
            },

            "Analytical Techniques": {
                "Mass Spectrometry": [
                    "Mass spectrometry can be used to determine relative molecular mass.",
                    "The molecular ion peak can indicate the relative molecular mass.",
                    "Fragmentation produces ions that can help identify a compound."
                ],
                "Infrared Spectroscopy": [
                    "Infrared spectroscopy identifies functional groups by absorption of infrared radiation.",
                    "Different bonds absorb radiation at characteristic wavenumbers.",
                    "The fingerprint region can help identify a particular compound."
                ],
                "Chromatography": [
                    "Chromatography separates substances based on their different attractions to stationary and mobile phases.",
                    "Rf = distance travelled by substance / distance travelled by solvent front.",
                    "Pure substances generally produce one spot under a suitable chromatography method."
                ],
                "NMR Spectroscopy": [
                    "Nuclear magnetic resonance spectroscopy provides information about the chemical environment of hydrogen or carbon atoms.",
                    "The number of peaks indicates the number of different chemical environments.",
                    "Integration and splitting patterns provide additional structural information."
                ]
            }
        },

        "Biology": {

            "Cell Structure": {
                "Cell Organelles": [
                    "The nucleus contains DNA and controls cell activities.",
                    "Mitochondria are the main sites of aerobic respiration.",
                    "Ribosomes are the sites of protein synthesis.",
                    "The rough endoplasmic reticulum is involved in protein processing and transport.",
                    "The Golgi apparatus modifies and packages proteins."
                ],
                "Prokaryotic and Eukaryotic Cells": [
                    "Eukaryotic cells contain a nucleus and membrane-bound organelles.",
                    "Prokaryotic cells lack a nucleus and have circular DNA in the cytoplasm.",
                    "Prokaryotic cells may contain plasmids and a cell wall."
                ],
                "Microscopy": [
                    "Magnification = image size / actual size.",
                    "Resolution is the ability to distinguish two close objects as separate.",
                    "Electron microscopes have greater resolution than light microscopes.",
                    "All measurements must use consistent units."
                ]
            },

            "Biological Molecules": {
                "Carbohydrates": [
                    "Monosaccharides are single sugar units such as glucose.",
                    "Disaccharides form when two monosaccharides join by a condensation reaction.",
                    "Polysaccharides are long chains of monosaccharides.",
                    "Starch stores energy in plants, glycogen stores energy in animals and cellulose forms plant cell walls."
                ],
                "Proteins": [
                    "Proteins are polymers made from amino acid monomers.",
                    "Amino acids are joined by peptide bonds in condensation reactions.",
                    "The primary structure is the sequence of amino acids.",
                    "Protein shape determines its function."
                ],
                "Lipids": [
                    "Triglycerides consist of glycerol joined to three fatty acids.",
                    "Ester bonds form during condensation reactions.",
                    "Lipids provide energy storage, insulation and protection."
                ],
                "Nucleic Acids": [
                    "DNA and RNA are polymers made from nucleotide monomers.",
                    "Each nucleotide contains a phosphate group, pentose sugar and nitrogenous base.",
                    "DNA contains the bases adenine, thymine, cytosine and guanine.",
                    "RNA contains uracil instead of thymine."
                ]
            },

            "Enzymes": {
                "Enzyme Action": [
                    "Enzymes are biological catalysts that speed up reactions without being used up.",
                    "Enzymes have an active site with a specific shape.",
                    "Substrates bind to the active site to form an enzyme-substrate complex.",
                    "Enzymes lower the activation energy of reactions."
                ],
                "Factors Affecting Enzyme Activity": [
                    "Increasing temperature increases kinetic energy and collision frequency up to the optimum temperature.",
                    "High temperatures can denature enzymes by changing the active site's shape.",
                    "Each enzyme has an optimum pH.",
                    "Changes in substrate concentration affect reaction rate until enzyme active sites become saturated."
                ],
                "Enzyme Inhibition": [
                    "Competitive inhibitors bind to the active site and compete with the substrate.",
                    "Non-competitive inhibitors bind elsewhere and alter the active site's shape.",
                    "Increasing substrate concentration can reduce the effect of competitive inhibition."
                ]
            },

            "Cell Membranes and Transport": {
                "Membrane Structure": [
                    "Cell membranes consist mainly of a phospholipid bilayer with embedded proteins.",
                    "Phospholipids have hydrophilic heads and hydrophobic tails.",
                    "The fluid mosaic model describes the arrangement of proteins within the bilayer."
                ],
                "Transport Processes": [
                    "Diffusion is the net movement of particles from higher to lower concentration.",
                    "Osmosis is the net movement of water molecules through a partially permeable membrane from higher water potential to lower water potential.",
                    "Facilitated diffusion uses channel or carrier proteins and does not require ATP.",
                    "Active transport moves substances against a concentration gradient using energy."
                ],
                "Membrane Factors": [
                    "Increasing temperature can increase membrane fluidity.",
                    "High temperatures may disrupt membrane proteins.",
                    "Cholesterol helps regulate membrane fluidity and stability in animal cells."
                ]
            },

            "The Mitotic Cell Cycle": {
                "Cell Cycle": [
                    "The cell cycle consists of interphase, mitosis and cytokinesis.",
                    "During interphase, the cell grows, carries out normal functions and replicates its DNA.",
                    "Mitosis produces two genetically identical nuclei."
                ],
                "Stages of Mitosis": [
                    "During prophase, chromosomes condense and become visible.",
                    "During metaphase, chromosomes line up at the equator.",
                    "During anaphase, sister chromatids separate and move to opposite poles.",
                    "During telophase, new nuclear envelopes form."
                ],
                "Importance of Mitosis": [
                    "Mitosis is important for growth, tissue repair and replacement of cells.",
                    "Daughter cells have the same chromosome number as the parent cell.",
                    "Cytokinesis divides the cytoplasm to form two separate cells."
                ]
            },

            "Nucleic Acids and Protein Synthesis": {
                "DNA Structure": [
                    "DNA consists of two antiparallel polynucleotide strands forming a double helix.",
                    "Adenine pairs with thymine using two hydrogen bonds.",
                    "Cytosine pairs with guanine using three hydrogen bonds.",
                    "The sugar-phosphate backbone is held together by phosphodiester bonds."
                ],
                "DNA Replication": [
                    "DNA replication is semi-conservative.",
                    "The DNA double helix unwinds and hydrogen bonds break.",
                    "Each original strand acts as a template for a new complementary strand.",
                    "DNA polymerase joins nucleotides together."
                ],
                "Protein Synthesis": [
                    "Transcription produces mRNA using a DNA template strand.",
                    "mRNA leaves the nucleus and attaches to a ribosome.",
                    "During translation, tRNA brings amino acids to the ribosome.",
                    "Codons on mRNA determine the sequence of amino acids in a polypeptide."
                ],
                "Gene Mutations": [
                    "A gene mutation is a change in the DNA base sequence.",
                    "Substitution, insertion and deletion are types of gene mutation.",
                    "Mutations may alter amino acid sequences and protein structure."
                ]
            },

            "Transport in Plants": {
                "Xylem and Phloem": [
                    "Xylem transports water and mineral ions from roots to leaves.",
                    "Xylem vessels are dead, hollow structures strengthened with lignin.",
                    "Phloem transports assimilates such as sucrose and amino acids.",
                    "Phloem transport is called translocation."
                ],
                "Water Uptake": [
                    "Water enters root hair cells by osmosis.",
                    "Mineral ions may enter root cells by active transport.",
                    "Water moves across the root towards the xylem."
                ],
                "Transpiration": [
                    "Transpiration is the loss of water vapour from plant leaves.",
                    "Water evaporates from mesophyll cells and diffuses out through stomata.",
                    "Transpiration pull helps move water up the xylem.",
                    "Higher temperature, wind speed and light intensity can increase transpiration."
                ],
                "Translocation": [
                    "Translocation moves sucrose from sources to sinks.",
                    "A source releases assimilates, while a sink uses or stores them.",
                    "The pressure flow hypothesis explains movement through the phloem."
                ]
            },

            "Transport in Mammals": {
                "Blood Components": [
                    "Red blood cells transport oxygen using haemoglobin.",
                    "White blood cells are involved in defence against pathogens.",
                    "Platelets help blood clot.",
                    "Plasma transports dissolved substances, including nutrients, hormones and waste products."
                ],
                "The Heart": [
                    "The heart has four chambers: two atria and two ventricles.",
                    "The right side pumps blood to the lungs.",
                    "The left side pumps blood to the rest of the body.",
                    "Valves prevent backflow of blood."
                ],
                "Blood Vessels": [
                    "Arteries carry blood away from the heart and have thick muscular walls.",
                    "Veins carry blood towards the heart and contain valves.",
                    "Capillaries have thin walls that allow exchange of substances."
                ],
                "Haemoglobin": [
                    "Haemoglobin binds reversibly with oxygen to form oxyhaemoglobin.",
                    "The oxygen dissociation curve shows the relationship between oxygen partial pressure and haemoglobin saturation.",
                    "The Bohr effect describes how increased carbon dioxide concentration reduces haemoglobin's affinity for oxygen."
                ]
            },

            "Gas Exchange": {
                "Gas Exchange Surfaces": [
                    "Efficient gas exchange surfaces have a large surface area.",
                    "They have thin surfaces to provide a short diffusion distance.",
                    "A good blood supply and ventilation maintain concentration gradients."
                ],
                "Mammalian Gas Exchange": [
                    "Gas exchange takes place in the alveoli of the lungs.",
                    "Oxygen diffuses from alveolar air into the blood.",
                    "Carbon dioxide diffuses from blood into alveolar air.",
                    "Ventilation maintains steep diffusion gradients."
                ],
                "Ventilation": [
                    "During inhalation, the diaphragm contracts and flattens.",
                    "The external intercostal muscles contract, increasing thoracic volume.",
                    "During exhalation at rest, these muscles relax and thoracic volume decreases."
                ]
            },

            "Infectious Diseases": {
                "Pathogens": [
                    "Pathogens are microorganisms that cause disease.",
                    "Pathogens include bacteria, viruses, fungi and protoctists.",
                    "Pathogens can spread through air, water, food, direct contact or vectors."
                ],
                "Transmission and Prevention": [
                    "Good hygiene reduces the spread of pathogens.",
                    "Clean water and safe food preparation help prevent infection.",
                    "Vaccination can reduce the spread of certain infectious diseases.",
                    "Vector control reduces transmission by organisms such as mosquitoes."
                ],
                "Antibiotics": [
                    "Antibiotics are used to treat bacterial infections.",
                    "Antibiotics do not work against viruses.",
                    "Overuse and incorrect use of antibiotics can encourage antibiotic resistance."
                ]
            },

            "Immunity": {
                "Non-Specific Defence": [
                    "The skin acts as a physical barrier against pathogens.",
                    "Mucus traps pathogens in the respiratory tract.",
                    "Phagocytes engulf and digest pathogens by phagocytosis."
                ],
                "Specific Immune Response": [
                    "Lymphocytes recognise specific antigens.",
                    "B cells produce antibodies that bind to complementary antigens.",
                    "Some B cells become memory cells.",
                    "T cells help coordinate immune responses or destroy infected cells."
                ],
                "Vaccination": [
                    "Vaccines expose the immune system to antigens without causing the full disease.",
                    "Memory cells allow a faster and stronger secondary immune response.",
                    "Herd immunity occurs when enough people are immune to reduce transmission."
                ]
            },

            "Energy and Respiration": {
                "ATP": [
                    "ATP is the immediate energy source used by cells.",
                    "ATP is hydrolysed to ADP and inorganic phosphate, releasing energy.",
                    "ATP can be regenerated by phosphorylation of ADP."
                ],
                "Glycolysis": [
                    "Glycolysis occurs in the cytoplasm.",
                    "Glucose is phosphorylated and split into two triose phosphate molecules.",
                    "Triose phosphate is oxidised to pyruvate.",
                    "A net gain of two ATP molecules occurs per glucose molecule."
                ],
                "Aerobic Respiration": [
                    "Aerobic respiration uses oxygen to release energy from organic molecules.",
                    "The link reaction converts pyruvate into acetyl coenzyme A.",
                    "The Krebs cycle takes place in the mitochondrial matrix.",
                    "The electron transport chain is located on the inner mitochondrial membrane.",
                    "Oxygen acts as the final electron acceptor."
                ],
                "Anaerobic Respiration": [
                    "Anaerobic respiration occurs without oxygen.",
                    "In mammals, pyruvate is converted to lactate.",
                    "In yeast, pyruvate is converted to ethanol and carbon dioxide.",
                    "Anaerobic respiration produces much less ATP than aerobic respiration."
                ]
            },

            "Photosynthesis": {
                "Photosynthetic Pigments": [
                    "Chlorophyll absorbs light energy for photosynthesis.",
                    "Accessory pigments absorb additional wavelengths of light.",
                    "Absorbed light energy excites electrons in chlorophyll."
                ],
                "Light-Dependent Stage": [
                    "The light-dependent stage occurs in the thylakoid membranes.",
                    "Light energy drives the splitting of water by photolysis.",
                    "Oxygen is released as a by-product.",
                    "ATP and reduced NADP are produced."
                ],
                "Light-Independent Stage": [
                    "The Calvin cycle occurs in the stroma of chloroplasts.",
                    "Carbon dioxide combines with ribulose bisphosphate (RuBP).",
                    "Rubisco catalyses carbon fixation.",
                    "ATP and reduced NADP are used to reduce glycerate 3-phosphate (GP) to triose phosphate (TP).",
                    "Some TP is used to form carbohydrates and the rest regenerates RuBP."
                ],
                "Limiting Factors": [
                    "Limiting factors include light intensity, carbon dioxide concentration and temperature.",
                    "Increasing a limiting factor increases the rate of photosynthesis until another factor becomes limiting.",
                    "High temperatures can reduce photosynthesis by affecting enzyme activity."
                ]
            },

            "Homeostasis": {
                "Principles of Homeostasis": [
                    "Homeostasis maintains a stable internal environment.",
                    "Negative feedback reverses a change away from the normal level.",
                    "Receptors detect changes and effectors produce responses."
                ],
                "Blood Glucose Regulation": [
                    "Insulin is released by beta cells in the pancreas when blood glucose rises.",
                    "Insulin increases glucose uptake and promotes glycogen formation.",
                    "Glucagon is released by alpha cells when blood glucose falls.",
                    "Glucagon stimulates glycogen breakdown and glucose release."
                ],
                "Kidney Function": [
                    "Ultrafiltration occurs in the glomerulus.",
                    "Small molecules enter the nephron, while blood cells and large proteins remain in the blood.",
                    "Selective reabsorption returns useful substances to the blood.",
                    "The loop of Henle helps establish a water potential gradient in the kidney."
                ]
            },

            "Control and Coordination": {
                "Nervous Coordination": [
                    "The nervous system coordinates rapid responses using electrical impulses.",
                    "Sensory neurones carry impulses from receptors to the central nervous system.",
                    "Relay neurones connect neurones within the central nervous system.",
                    "Motor neurones carry impulses to effectors."
                ],
                "Synapses": [
                    "A synapse is a junction between two neurones.",
                    "An action potential causes neurotransmitter release from vesicles.",
                    "Neurotransmitters diffuse across the synaptic cleft and bind to receptors.",
                    "Synaptic transmission is usually one-way."
                ],
                "Hormonal Coordination": [
                    "Hormones are chemical messengers transported in the blood.",
                    "Hormones act on target cells with specific receptors.",
                    "Hormonal responses are generally slower but longer-lasting than nervous responses."
                ],
                "Receptors and Responses": [
                    "Receptors detect changes in the internal or external environment.",
                    "Effectors such as muscles and glands produce responses.",
                    "A reflex action is rapid and automatic, helping protect the body."
                ]
            },

            "Inheritance": {
                "Key Genetic Terms": [
                    "A gene is a length of DNA that codes for a polypeptide or functional RNA.",
                    "An allele is an alternative form of a gene.",
                    "Genotype is the alleles an organism possesses.",
                    "Phenotype is the observable characteristics resulting from genotype and environmental influences."
                ],
                "Inheritance Patterns": [
                    "A dominant allele is expressed in the heterozygous condition.",
                    "A recessive allele is expressed only when no dominant allele is present.",
                    "Homozygous individuals have two identical alleles.",
                    "Heterozygous individuals have two different alleles."
                ],
                "Genetic Crosses": [
                    "A monohybrid cross studies the inheritance of one gene.",
                    "A test cross uses a homozygous recessive individual to determine an unknown genotype.",
                    "A dihybrid cross studies the inheritance of two genes.",
                    "A Punnett square can be used to predict possible offspring genotypes and phenotypes."
                ],
                "Meiosis and Variation": [
                    "Meiosis produces haploid gametes.",
                    "Crossing over occurs between homologous chromosomes during prophase I.",
                    "Independent assortment creates different combinations of maternal and paternal chromosomes.",
                    "Random fertilisation increases genetic variation."
                ]
            }
        },

        "Accounting": {

            "The Accounting System": {
                "Purpose of Accounting": [
                    "Accounting records, classifies, summarises and communicates financial information.",
                    "It helps owners and managers make decisions about business performance and financial position.",
                    "Accounting information is also used by lenders, suppliers, employees and government authorities."
                ],
                "Accounting Equation": [
                    "Assets = Capital + Liabilities.",
                    "Capital represents the owner's investment in the business.",
                    "Assets are resources controlled by the business.",
                    "Liabilities are amounts owed by the business to external parties."
                ],
                "Types of Business Organisation": [
                    "A sole trader is owned by one person.",
                    "A partnership is owned by two or more partners.",
                    "Companies have a separate legal identity from their owners.",
                    "Limited liability protects shareholders from liability beyond their investment, subject to applicable law."
                ]
            },

            "Recording Financial Information": {
                "Source Documents": [
                    "Source documents provide evidence of business transactions.",
                    "Examples include invoices, credit notes, receipts, cheque counterfoils and bank statements.",
                    "Source documents are used to enter transactions into accounting records."
                ],
                "Books of Prime Entry": [
                    "The sales journal records credit sales of goods.",
                    "The purchases journal records credit purchases of goods.",
                    "The sales returns and purchases returns journals record goods returned.",
                    "The cash book records cash and bank transactions."
                ],
                "Double-Entry Bookkeeping": [
                    "Every transaction has two entries: a debit and a credit.",
                    "The total debit entries must equal total credit entries.",
                    "Assets and expenses normally increase with debits.",
                    "Liabilities, capital and income normally increase with credits."
                ],
                "Ledger Accounts": [
                    "Ledger accounts classify transactions by account type.",
                    "A trial balance is prepared using ledger balances.",
                    "Balancing an account involves calculating the difference between its debit and credit sides."
                ]
            },

            "Verification of Accounting Records": {
                "Trial Balance": [
                    "A trial balance lists the balances of ledger accounts.",
                    "Total debit balances should equal total credit balances.",
                    "Agreement does not guarantee that all errors have been detected."
                ],
                "Types of Errors": [
                    "An error of omission occurs when a transaction is not recorded.",
                    "An error of commission occurs when an entry is made in the wrong account of the correct type.",
                    "An error of principle occurs when a transaction is recorded in an incorrect class of account.",
                    "A compensating error occurs when two errors cancel each other out."
                ],
                "Suspense Accounts": [
                    "A suspense account temporarily records a difference when a trial balance does not agree.",
                    "It is cleared when the errors causing the difference are corrected.",
                    "Correction entries must be made using appropriate debit and credit entries."
                ],
                "Bank Reconciliation": [
                    "A bank reconciliation statement explains differences between the cash book and bank statement.",
                    "Unpresented cheques have been recorded by the business but not yet processed by the bank.",
                    "Outstanding lodgements have been recorded by the business but not yet credited by the bank.",
                    "Bank charges and direct debits may require cash book adjustments."
                ]
            },

            "Preparation of Financial Statements": {
                "Income Statement": [
                    "An income statement calculates profit or loss for an accounting period.",
                    "Gross profit = revenue − cost of sales.",
                    "Profit for the year is calculated after deducting expenses from gross profit and adding other income where appropriate.",
                    "Cost of sales = opening inventory + purchases − closing inventory."
                ],
                "Statement of Financial Position": [
                    "A statement of financial position shows assets, liabilities and capital at a particular date.",
                    "Non-current assets are held for long-term use.",
                    "Current assets are expected to be converted into cash or used within the normal operating cycle.",
                    "Current liabilities are amounts due within the normal operating cycle or generally within one year."
                ],
                "Financial Statement Relationships": [
                    "Closing capital = opening capital + profit − drawings + additional capital introduced.",
                    "Assets must equal capital plus liabilities.",
                    "Profit increases owner's capital, while drawings reduce it."
                ]
            },

            "Adjustments to Financial Statements": {
                "Accruals and Prepayments": [
                    "An accrual is an expense incurred but not yet paid.",
                    "A prepayment is an expense paid in advance.",
                    "Accrued expenses are added to expenses for the period.",
                    "Prepaid expenses are deducted from expenses for the period."
                ],
                "Depreciation": [
                    "Depreciation allocates the depreciable amount of a non-current asset over its useful life.",
                    "Straight-line depreciation = (cost − residual value) / useful life.",
                    "Reducing balance depreciation applies a fixed percentage to the carrying amount.",
                    "Accumulated depreciation is deducted from cost to calculate carrying amount."
                ],
                "Inventory Valuation": [
                    "Inventory is generally valued at the lower of cost and net realisable value.",
                    "FIFO assumes the oldest inventory is sold first.",
                    "Inventory valuation affects both cost of sales and profit."
                ],
                "Bad Debts and Allowances": [
                    "A bad debt is an amount that is unlikely to be collected.",
                    "Writing off a bad debt reduces trade receivables and profit.",
                    "An allowance for doubtful debts estimates possible future irrecoverable debts."
                ]
            },

            "Accounting for Partnerships": {
                "Partnership Agreements": [
                    "A partnership agreement may specify profit-sharing ratios, interest on capital and drawings, and partners' salaries.",
                    "Partners should agree how profits and losses are shared.",
                    "If there is no agreement, applicable legal rules may determine how profits are shared."
                ],
                "Profit Appropriation": [
                    "The profit and loss appropriation account shows how partnership profit is distributed.",
                    "Partners may receive interest on capital and salaries according to the agreement.",
                    "The remaining profit is shared using the agreed profit-sharing ratio."
                ],
                "Partner Current Accounts": [
                    "Current accounts record amounts owed to or by each partner.",
                    "Credits may include salary, interest on capital and share of profit.",
                    "Debits may include drawings, interest on drawings and share of losses."
                ]
            },

            "Analysis and Interpretation": {
                "Profitability Ratios": [
                    "Gross profit margin = gross profit / revenue × 100%.",
                    "Profit margin = profit for the year / revenue × 100%.",
                    "Return on capital employed = profit from operations / capital employed × 100%.",
                    "Profitability ratios measure how effectively a business generates profit."
                ],
                "Liquidity Ratios": [
                    "Current ratio = current assets / current liabilities.",
                    "Acid test ratio = (current assets − inventory) / current liabilities.",
                    "Liquidity ratios assess the ability of a business to pay short-term debts."
                ],
                "Interpretation": [
                    "Compare ratios with previous years, competitors and industry averages.",
                    "A high gross profit margin may indicate effective pricing or control of cost of sales.",
                    "A very low current ratio may indicate difficulty paying short-term liabilities.",
                    "Ratios should be interpreted alongside other financial and non-financial information."
                ]
            }
        },

        "Economics": {

            "Basic Economic Ideas": {
                "The Basic Economic Problem": [
                    "Scarcity exists because resources are limited while human wants are unlimited.",
                    "Choice is necessary because not all wants can be satisfied.",
                    "Opportunity cost is the next best alternative forgone when a choice is made."
                ],
                "Factors of Production": [
                    "Land includes natural resources.",
                    "Labour is human effort used in production.",
                    "Capital includes man-made resources used to produce goods and services.",
                    "Enterprise involves organising production and taking business risks."
                ],
                "Specialisation": [
                    "Specialisation occurs when workers or firms concentrate on particular tasks.",
                    "Division of labour can increase productivity through improved skills and reduced task-switching.",
                    "Specialisation may create dependence on other workers or producers."
                ],
                "Production Possibility Curves": [
                    "A production possibility curve shows the maximum combinations of two goods an economy can produce.",
                    "Points on the curve are productively efficient.",
                    "Points inside the curve indicate underused resources or inefficiency.",
                    "A shift outwards represents an increase in productive potential."
                ]
            },

            "Resource Allocation": {
                "Economic Systems": [
                    "A market economy allocates resources mainly through demand and supply.",
                    "A planned economy uses government decisions to allocate resources.",
                    "A mixed economy combines market forces with government intervention."
                ],
                "Demand": [
                    "Demand is the quantity consumers are willing and able to buy at different prices over a period of time.",
                    "The law of demand states that quantity demanded generally falls when price rises, other things being equal.",
                    "Changes in income, tastes, population and prices of related goods can shift the demand curve."
                ],
                "Supply": [
                    "Supply is the quantity producers are willing and able to sell at different prices over a period of time.",
                    "The law of supply states that quantity supplied generally rises when price rises, other things being equal.",
                    "Production costs, technology, taxes and subsidies can shift the supply curve."
                ],
                "Market Equilibrium": [
                    "Equilibrium occurs where quantity demanded equals quantity supplied.",
                    "A shortage occurs when quantity demanded exceeds quantity supplied.",
                    "A surplus occurs when quantity supplied exceeds quantity demanded.",
                    "Changes in demand or supply can change equilibrium price and quantity."
                ]
            },

            "Microeconomic Decision Makers": {
                "Households": [
                    "Households make decisions about consumption, saving and labour supply.",
                    "Disposable income affects household spending and saving.",
                    "The price of goods and services influences consumption choices."
                ],
                "Workers and Trade Unions": [
                    "Workers supply labour in return for wages and other benefits.",
                    "Trade unions represent workers and may negotiate pay and working conditions.",
                    "Wages are influenced by labour demand, labour supply and productivity."
                ],
                "Firms": [
                    "Firms combine factors of production to produce goods and services.",
                    "Firms may aim to maximise profit, increase market share or achieve growth.",
                    "Revenue = price × quantity sold.",
                    "Profit = total revenue − total cost."
                ],
                "Costs and Revenue": [
                    "Fixed costs do not change directly with output in the short run.",
                    "Variable costs change with output.",
                    "Total cost = fixed cost + variable cost.",
                    "Average cost = total cost / output.",
                    "Marginal cost is the additional cost of producing one more unit."
                ]
            },

            "The Price System": {
                "Price Mechanism": [
                    "The price mechanism allocates resources through changes in demand, supply and prices.",
                    "Rising prices signal scarcity and encourage producers to increase supply.",
                    "Falling prices signal surplus and encourage producers to reduce supply."
                ],
                "Price Elasticity of Demand": [
                    "Price elasticity of demand measures how responsive quantity demanded is to a change in price.",
                    "PED = percentage change in quantity demanded / percentage change in price.",
                    "Elastic demand has an absolute PED greater than 1.",
                    "Inelastic demand has an absolute PED less than 1."
                ],
                "Price Elasticity of Supply": [
                    "Price elasticity of supply measures how responsive quantity supplied is to a change in price.",
                    "PES = percentage change in quantity supplied / percentage change in price.",
                    "Supply tends to be more elastic when firms have spare capacity and can increase production quickly."
                ],
                "Market Failure": [
                    "Market failure occurs when the free market does not allocate resources efficiently.",
                    "Externalities are costs or benefits affecting third parties.",
                    "Public goods are non-rival and non-excludable.",
                    "Information failure occurs when consumers or producers lack relevant information."
                ]
            },

            "Government Intervention": {
                "Reasons for Intervention": [
                    "Governments intervene to correct market failure and improve resource allocation.",
                    "Intervention may aim to reduce inequality or protect consumers.",
                    "Governments may provide public goods and merit goods."
                ],
                "Indirect Taxes and Subsidies": [
                    "An indirect tax increases firms' production costs and can reduce supply.",
                    "A subsidy lowers production costs and can increase supply.",
                    "The effect depends on the elasticity of demand and supply."
                ],
                "Maximum and Minimum Prices": [
                    "A maximum price is a legal price ceiling set below equilibrium to make a good more affordable.",
                    "A maximum price can create excess demand.",
                    "A minimum price is a legal price floor set above equilibrium.",
                    "A minimum price can create excess supply."
                ],
                "Government Regulation": [
                    "Regulation uses laws and rules to influence economic activity.",
                    "Competition policy aims to limit anti-competitive behaviour.",
                    "Environmental regulations can reduce negative externalities."
                ]
            },

            "The Macroeconomy": {
                "Macroeconomic Objectives": [
                    "Common objectives include economic growth, low unemployment and price stability.",
                    "Governments may also aim for a stable balance of payments and fair income distribution.",
                    "Some objectives may conflict with one another."
                ],
                "Economic Growth": [
                    "Economic growth is an increase in real gross domestic product over time.",
                    "Real GDP adjusts for changes in the general price level.",
                    "Growth can result from increases in productivity, investment and the labour force."
                ],
                "Inflation": [
                    "Inflation is a sustained increase in the general price level.",
                    "Demand-pull inflation occurs when aggregate demand rises faster than productive capacity.",
                    "Cost-push inflation occurs when production costs increase.",
                    "The consumer prices index is commonly used to measure inflation."
                ],
                "Unemployment": [
                    "Unemployment occurs when people willing and able to work cannot find employment.",
                    "Frictional unemployment occurs while people move between jobs.",
                    "Structural unemployment results from changes in the structure of the economy.",
                    "Cyclical unemployment is associated with a fall in aggregate demand."
                ],
                "Balance of Payments": [
                    "The balance of payments records transactions between residents of a country and the rest of the world.",
                    "The current account includes trade in goods and services, primary income and secondary income.",
                    "A current account deficit means payments exceed receipts on the current account."
                ]
            },

            "Government Macroeconomic Policies": {
                "Fiscal Policy": [
                    "Fiscal policy uses government spending and taxation to influence the economy.",
                    "Expansionary fiscal policy increases government spending or reduces taxes.",
                    "Contractionary fiscal policy reduces government spending or increases taxes.",
                    "Fiscal policy can influence aggregate demand and economic activity."
                ],
                "Monetary Policy": [
                    "Monetary policy uses interest rates and other monetary tools to influence economic activity.",
                    "Lower interest rates can encourage borrowing and spending.",
                    "Higher interest rates can reduce borrowing and help control inflation."
                ],
                "Supply-Side Policies": [
                    "Supply-side policies aim to increase the productive capacity of an economy.",
                    "Examples include education, training, infrastructure investment and tax incentives.",
                    "These policies may improve productivity and international competitiveness."
                ],
                "Policy Evaluation": [
                    "The effectiveness of a policy depends on the economic situation and time lags.",
                    "Policies may have unintended consequences.",
                    "A policy that reduces inflation may also reduce economic growth in the short term."
                ]
            }
        },

        "Business": {

            "Business and Its Environment": {
                "Business Activity": [
                    "Businesses combine resources to produce goods and services.",
                    "Added value is the difference between the selling price of a product and the cost of bought-in materials and components.",
                    "Entrepreneurs identify opportunities, organise resources and take risks."
                ],
                "Business Objectives": [
                    "Common objectives include survival, profit, growth and increasing market share.",
                    "Objectives may change as a business develops.",
                    "Different stakeholders may have conflicting objectives."
                ],
                "Business Ownership": [
                    "Sole traders are owned and controlled by one person.",
                    "Partnerships are owned by two or more people.",
                    "Private limited companies sell shares privately.",
                    "Public limited companies can offer shares to the public.",
                    "Franchising allows a franchisee to use an established business model and brand."
                ],
                "Stakeholders": [
                    "Internal stakeholders include employees and managers.",
                    "External stakeholders include customers, suppliers, government and local communities.",
                    "Stakeholder objectives can conflict, requiring businesses to balance their interests."
                ]
            },

            "Human Resource Management": {
                "Human Resource Planning": [
                    "Human resource planning ensures that a business has the right number of employees with suitable skills.",
                    "Workforce planning considers future labour requirements.",
                    "Recruitment can be internal or external."
                ],
                "Recruitment and Selection": [
                    "A job description outlines the duties and responsibilities of a role.",
                    "A person specification describes the skills and qualities required.",
                    "Selection methods include interviews, tests and assessment activities."
                ],
                "Training and Development": [
                    "Induction training introduces employees to a new workplace.",
                    "On-the-job training takes place while carrying out work.",
                    "Off-the-job training takes place away from normal work duties.",
                    "Training can improve productivity, quality and employee confidence."
                ],
                "Motivation and Leadership": [
                    "Motivation encourages employees to work towards organisational objectives.",
                    "Financial rewards include wages, bonuses and commission.",
                    "Non-financial methods include recognition, responsibility and job enrichment.",
                    "Leadership styles include autocratic, democratic and laissez-faire."
                ]
            },

            "Marketing": {
                "Market Research": [
                    "Market research gathers information about customers, competitors and market conditions.",
                    "Primary research collects new information directly.",
                    "Secondary research uses information already collected by others.",
                    "Quantitative data is numerical, while qualitative data describes opinions and attitudes."
                ],
                "Market Segmentation": [
                    "Market segmentation divides a market into groups with similar characteristics.",
                    "Segmentation can be based on age, income, location, lifestyle or behaviour.",
                    "Target marketing focuses on selected customer groups."
                ],
                "Marketing Mix": [
                    "The marketing mix includes product, price, place and promotion.",
                    "Product decisions include design, quality, branding and packaging.",
                    "Pricing methods include cost-based, competition-based and penetration pricing.",
                    "Promotion includes advertising, sales promotion, public relations and personal selling."
                ],
                "Product Life Cycle": [
                    "The product life cycle includes development, introduction, growth, maturity and decline.",
                    "Sales and profit change at different stages.",
                    "Extension strategies aim to extend a product's useful market life."
                ]
            },

            "Operations Management": {
                "Production Methods": [
                    "Job production makes individual products to specific customer requirements.",
                    "Batch production produces groups of identical products.",
                    "Flow production produces standardised products continuously.",
                    "The choice of method depends on demand, product type and available resources."
                ],
                "Productivity and Efficiency": [
                    "Productivity measures output per unit of input.",
                    "Labour productivity = output / number of workers.",
                    "Efficiency means using resources with minimum waste.",
                    "Investment in technology and training can improve productivity."
                ],
                "Quality Management": [
                    "Quality control checks products to identify defects.",
                    "Quality assurance aims to prevent defects throughout production.",
                    "Total quality management involves continuous improvement and employee participation."
                ],
                "Inventory Management": [
                    "Inventory includes raw materials, work in progress and finished goods.",
                    "Too much inventory increases storage costs.",
                    "Too little inventory can cause production delays and lost sales.",
                    "Just-in-time inventory aims to reduce stockholding."
                ]
            },

            "Finance and Accounting": {
                "Sources of Finance": [
                    "Internal finance includes retained profit and the sale of assets.",
                    "External finance includes loans, overdrafts, share capital and trade credit.",
                    "The suitability of a source depends on cost, risk, control and time period."
                ],
                "Business Costs and Revenue": [
                    "Fixed costs remain unchanged as output changes within a relevant range.",
                    "Variable costs change with output.",
                    "Total cost = fixed cost + variable cost.",
                    "Total revenue = selling price × quantity sold.",
                    "Profit = total revenue − total cost."
                ],
                "Cash Flow": [
                    "Cash flow measures money entering and leaving a business.",
                    "Net cash flow = cash inflows − cash outflows.",
                    "Closing balance = opening balance + net cash flow.",
                    "A cash flow forecast helps identify possible cash shortages."
                ],
                "Break-Even Analysis": [
                    "Break-even occurs when total revenue equals total costs.",
                    "Contribution per unit = selling price − variable cost per unit.",
                    "Break-even output = fixed costs / contribution per unit.",
                    "Margin of safety = actual output − break-even output."
                ]
            },

            "External Influences": {
                "Economic Influences": [
                    "Changes in inflation, interest rates and exchange rates can affect business costs and demand.",
                    "Economic growth may increase consumer spending.",
                    "A recession may reduce sales and business investment."
                ],
                "Government and Legal Influences": [
                    "Employment laws affect wages, working conditions and employee rights.",
                    "Consumer protection laws help protect customers.",
                    "Health and safety rules influence workplace practices.",
                    "Taxation can affect business costs and profitability."
                ],
                "Environmental and Ethical Influences": [
                    "Businesses may face pressure to reduce pollution and waste.",
                    "Ethical practices include fair treatment of workers and responsible sourcing.",
                    "Corporate social responsibility considers the impact of business decisions on society and the environment."
                ],
                "Globalisation": [
                    "Globalisation increases connections between economies and markets.",
                    "Businesses may benefit from larger markets and lower production costs.",
                    "International competition can create pressure to improve quality and efficiency."
                ]
            }
        },

        "Mathematics": {

            "Quadratics": {
                "Quadratic Expressions": [
                    "A quadratic expression has the form ax² + bx + c, where a is not zero.",
                    "Factorising involves expressing a quadratic as a product of two linear factors.",
                    "Completing the square rewrites a quadratic in the form a(x + p)² + q."
                ],
                "Quadratic Equations": [
                    "A quadratic equation can be solved by factorising, completing the square or using the quadratic formula.",
                    "x = [-b ± √(b² − 4ac)] / 2a.",
                    "The discriminant is b² − 4ac.",
                    "A positive discriminant gives two distinct real roots, zero gives equal roots, and a negative discriminant gives no real roots."
                ],
                "Graphs": [
                    "The graph of a quadratic function is a parabola.",
                    "The axis of symmetry passes through the turning point.",
                    "The roots are the x-intercepts of the graph.",
                    "The sign of a determines whether the parabola opens upwards or downwards."
                ]
            },

            "Functions": {
                "Function Notation": [
                    "A function maps each permitted input to exactly one output.",
                    "f(x) represents the output of function f for input x.",
                    "The domain is the set of permitted input values.",
                    "The range is the set of possible output values."
                ],
                "Composite Functions": [
                    "A composite function applies one function after another.",
                    "(fg)(x) means f(g(x)).",
                    "The order of functions matters when finding a composite function."
                ],
                "Inverse Functions": [
                    "An inverse function reverses the effect of the original function.",
                    "The inverse is written as f⁻¹(x).",
                    "A function must be one-to-one on its domain to have an inverse function.",
                    "The graph of an inverse is a reflection of the original graph in y = x."
                ],
                "Transformations": [
                    "y = f(x) + a translates the graph vertically by a units.",
                    "y = f(x + a) translates the graph horizontally by a units in the negative x-direction.",
                    "y = af(x) stretches the graph vertically by scale factor a.",
                    "y = f(ax) scales the graph horizontally by scale factor 1/a."
                ]
            },

            "Coordinate Geometry": {
                "Straight Lines": [
                    "The gradient of a straight line is m = (y₂ − y₁)/(x₂ − x₁).",
                    "The equation of a straight line is y = mx + c.",
                    "Parallel lines have equal gradients.",
                    "Perpendicular lines have gradients whose product is −1."
                ],
                "Distance and Midpoint": [
                    "Distance between two points = √[(x₂ − x₁)² + (y₂ − y₁)²].",
                    "Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).",
                    "These formulae can be used to find properties of line segments."
                ],
                "Circles": [
                    "The equation of a circle with centre (a,b) and radius r is (x − a)² + (y − b)² = r².",
                    "The centre and radius can be identified by completing the square.",
                    "A tangent to a circle is perpendicular to the radius at the point of contact."
                ]
            },

            "Circular Measure": {
                "Radians": [
                    "One radian is the angle subtended at the centre of a circle by an arc equal in length to the radius.",
                    "π radians = 180°.",
                    "To convert degrees to radians, multiply by π/180.",
                    "To convert radians to degrees, multiply by 180/π."
                ],
                "Arc Length": [
                    "Arc length s = rθ, where θ is measured in radians.",
                    "The angle must be in radians when using this formula."
                ],
                "Sector Area": [
                    "Area of a sector = ½r²θ.",
                    "Area of a full circle = πr².",
                    "The perimeter of a sector = 2r + rθ."
                ]
            },

            "Trigonometry": {
                "Trigonometric Ratios": [
                    "sin θ = opposite / hypotenuse.",
                    "cos θ = adjacent / hypotenuse.",
                    "tan θ = opposite / adjacent.",
                    "For a right-angled triangle, these ratios connect angles and side lengths."
                ],
                "Trigonometric Identities": [
                    "sin²θ + cos²θ = 1.",
                    "tan θ = sin θ / cos θ.",
                    "These identities can simplify trigonometric expressions and equations."
                ],
                "Trigonometric Graphs": [
                    "The sine and cosine functions have a period of 2π radians.",
                    "The tangent function has a period of π radians.",
                    "The maximum and minimum values of sine and cosine are 1 and −1."
                ],
                "Trigonometric Equations": [
                    "Solve trigonometric equations within the specified interval.",
                    "Use symmetry and periodicity to find all solutions.",
                    "Check whether the calculator is set to degrees or radians as required."
                ]
            },

            "Series": {
                "Sequences": [
                    "A sequence is an ordered list of numbers following a rule.",
                    "An arithmetic sequence has a constant difference between consecutive terms.",
                    "A geometric sequence has a constant ratio between consecutive terms."
                ],
                "Arithmetic Series": [
                    "The nth term of an arithmetic sequence is uₙ = a + (n − 1)d.",
                    "The sum of n terms is Sₙ = n/2 [2a + (n − 1)d].",
                    "a is the first term and d is the common difference."
                ],
                "Geometric Series": [
                    "The nth term of a geometric sequence is uₙ = arⁿ⁻¹.",
                    "The sum of n terms is Sₙ = a(1 − rⁿ)/(1 − r), for r ≠ 1.",
                    "For |r| less than 1, the sum to infinity is S∞ = a/(1 − r)."
                ],
                "Binomial Expansion": [
                    "(1 + x)ⁿ can be expanded using binomial coefficients.",
                    "The general term contains combinations of powers of x.",
                    "For non-integer or negative powers, the expansion is valid within its appropriate range of convergence."
                ]
            },

            "Differentiation": {
                "Differentiation Basics": [
                    "Differentiation finds the gradient of a curve at a particular point.",
                    "The derivative represents the rate of change of y with respect to x.",
                    "If y = axⁿ, then dy/dx = anxⁿ⁻¹."
                ],
                "Stationary Points": [
                    "A stationary point occurs when dy/dx = 0.",
                    "A stationary point may be a maximum, minimum or point of inflection.",
                    "The second derivative can help classify stationary points."
                ],
                "Applications": [
                    "Differentiation can be used to find gradients of tangents and normals.",
                    "The gradient of a normal is the negative reciprocal of the tangent gradient.",
                    "Differentiation can solve optimisation problems involving maximum or minimum values."
                ],
                "Second Derivatives": [
                    "The second derivative is written as d²y/dx².",
                    "If the second derivative is positive at a stationary point, the point is a local minimum.",
                    "If the second derivative is negative at a stationary point, the point is a local maximum."
                ]
            },

            "Integration": {
                "Indefinite Integration": [
                    "Integration is the reverse process of differentiation.",
                    "If y = axⁿ, then ∫axⁿ dx = axⁿ⁺¹/(n + 1) + C, for n ≠ −1.",
                    "C is the constant of integration."
                ],
                "Definite Integration": [
                    "A definite integral calculates the signed area between a curve and the x-axis.",
                    "∫ₐᵇ f(x) dx = F(b) − F(a), where F'(x) = f(x).",
                    "Areas below the x-axis are negative in a signed integral."
                ],
                "Applications of Integration": [
                    "Integration can be used to calculate areas between curves and the x-axis.",
                    "To find the area between two curves, integrate the difference between the upper and lower functions.",
                    "Use limits of integration that match the required region."
                ]
            },

            "Probability": {
                "Basic Probability": [
                    "Probability measures how likely an event is to occur.",
                    "Probability lies between 0 and 1.",
                    "P(not A) = 1 − P(A).",
                    "The sum of probabilities of all mutually exclusive outcomes is 1."
                ],
                "Combined Events": [
                    "For independent events, P(A and B) = P(A) × P(B).",
                    "For mutually exclusive events, P(A or B) = P(A) + P(B).",
                    "For general events, P(A or B) = P(A) + P(B) − P(A and B)."
                ],
                "Conditional Probability": [
                    "Conditional probability is the probability of an event given that another event has occurred.",
                    "P(A given B) = P(A and B) / P(B).",
                    "Tree diagrams can be used to calculate probabilities of successive events."
                ]
            },

            "Statistical Distributions": {
                "Discrete Random Variables": [
                    "A discrete random variable takes a countable set of values.",
                    "A probability distribution lists each possible value and its probability.",
                    "The sum of all probabilities must equal 1.",
                    "The expected value is E(X) = Σ[xP(X = x)]."
                ],
                "Binomial Distribution": [
                    "A binomial distribution models the number of successes in a fixed number of independent trials.",
                    "Each trial has two possible outcomes.",
                    "The probability of success remains constant.",
                    "P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ.",
                    "Mean = np and variance = np(1 − p)."
                ],
                "Normal Distribution": [
                    "The normal distribution is continuous, symmetrical and bell-shaped.",
                    "The mean, median and mode are equal.",
                    "The total area under the normal curve is 1.",
                    "Standardising uses Z = (X − μ)/σ."
                ],
                "Using Statistical Distributions": [
                    "Identify the correct distribution and its parameters before calculating probabilities.",
                    "Use cumulative probability carefully when finding probabilities below or above a value.",
                    "Check whether the question asks for an exact value, an interval or a tail probability."
                ]
            }
        },

   "Hindi Language": {
    "Reading Comprehension": {
        "Understanding Passages": [
            "Read the passage carefully to understand its main idea and supporting details.",
            "Identify the author's purpose, tone and intended audience.",
            "Use evidence from the passage to support answers."
        ],
        "Vocabulary in Context": [
            "Understand the meaning of unfamiliar words using surrounding sentences.",
            "Identify synonyms, antonyms and contextual meanings."
        ]
    },
    "Directed Writing": {
        "Writing for a Purpose": [
            "Identify the purpose, audience and format before writing.",
            "Organise ideas into clear paragraphs.",
            "Use appropriate formal or informal language."
        ],
        "Structure": [
            "Begin with a suitable introduction.",
            "Develop points using relevant explanations and examples.",
            "End with a clear conclusion where appropriate."
        ]
    },
    "Essay Writing": {
        "Essay Structure": [
            "Introduce the topic and establish your main argument.",
            "Develop each main point in a separate paragraph.",
            "Use examples and explanations to support arguments.",
            "Conclude by summarising your position."
        ],
        "Language and Style": [
            "Use varied vocabulary and accurate grammar.",
            "Maintain a consistent writing style.",
            "Use appropriate linking words."
        ]
    },
    "Translation": {
        "Translation Skills": [
            "Translate the meaning of a sentence rather than individual words.",
            "Maintain the original meaning and tone.",
            "Check grammar, tense and sentence structure."
        ]
    },
    "Grammar and Vocabulary": {
        "Hindi Grammar": [
            "Use correct संज्ञा, सर्वनाम, विशेषण and क्रिया.",
            "Maintain correct लिंग, वचन and काल.",
            "Use appropriate sentence structure and punctuation."
        ],
        "Vocabulary": [
            "Develop vocabulary through reading and regular practice.",
            "Choose words appropriate to the context."
        ]
    },
    "Language Analysis": {
        "Analysing Language": [
            "Identify the writer's choice of words and expressions.",
            "Explain how language creates meaning and tone.",
            "Support analysis with relevant examples."
        ]
    }
},

"Hindi Literature": {
    "Prose": {
        "Understanding Prose": [
            "Identify the central idea and important events in a prose text.",
            "Understand the characters, setting and narrative.",
            "Explain how the writer develops themes."
        ]
    },
    "Poetry": {
        "Poetic Devices": [
            "Identify उपमा, रूपक, अनुप्रास and मानवीकरण.",
            "Explain how imagery and sound devices affect meaning.",
            "Understand the poem's central theme and mood."
        ],
        "Poem Analysis": [
            "Examine the poet's choice of words.",
            "Explain the emotions and ideas expressed in the poem."
        ]
    },
    "Literary Analysis": {
        "Critical Analysis": [
            "Analyse the themes, characters and structure of a literary text.",
            "Support interpretations with textual evidence.",
            "Explain the effect of literary techniques."
        ]
    },
    "Themes and Characters": {
        "Themes": [
            "Identify the major and minor themes in a text.",
            "Explain how themes develop throughout the work."
        ],
        "Characters": [
            "Describe important character traits.",
            "Explain character relationships and development.",
            "Support character analysis with examples."
        ]
    },
    "Language and Style": {
        "Literary Language": [
            "Examine the writer's vocabulary and sentence structure.",
            "Identify formal, informal and figurative language.",
            "Explain how style contributes to the overall effect."
        ]
    },
    "Critical Appreciation": {
        "Evaluating Literature": [
            "Form a clear personal interpretation of a literary text.",
            "Evaluate the writer's techniques and effectiveness.",
            "Support opinions with relevant evidence."
        ]
    }
},

"French Language": {
    "Reading Comprehension": {
        "Understanding Texts": [
            "Read French passages carefully to identify their main ideas.",
            "Identify specific information and supporting details.",
            "Use context to understand unfamiliar vocabulary."
        ]
    },
    "Essay Writing": {
        "Essay Structure": [
            "Plan the essay according to its topic and purpose.",
            "Write a clear introduction, developed paragraphs and conclusion.",
            "Use linking expressions to connect ideas."
        ],
        "Written Accuracy": [
            "Check verb conjugations and agreements.",
            "Use a suitable range of vocabulary.",
            "Maintain accurate spelling and punctuation."
        ]
    },
    "Translation": {
        "Translation Skills": [
            "Translate the meaning accurately rather than word for word.",
            "Maintain correct French or English sentence structure.",
            "Check verb tenses, agreements and vocabulary."
        ]
    },
    "Grammar and Vocabulary": {
        "French Grammar": [
            "Use correct articles: le, la, les, un, une and des.",
            "Understand present, past and future verb tenses.",
            "Apply adjective agreement and correct pronouns.",
            "Use appropriate prepositions and conjunctions."
        ],
        "Vocabulary Development": [
            "Build vocabulary around common themes.",
            "Learn synonyms and expressions in context."
        ]
    },
    "Listening and Speaking Skills": {
        "Listening": [
            "Identify the main idea and specific details in spoken French.",
            "Recognise familiar vocabulary and expressions.",
            "Use context to understand unfamiliar speech."
        ],
        "Speaking": [
            "Speak clearly with accurate pronunciation.",
            "Express opinions and justify them with reasons.",
            "Respond appropriately to questions."
        ]
    },
    "Language Analysis": {
        "Analysing Language": [
            "Identify the writer's tone, purpose and intended audience.",
            "Examine vocabulary and expressions.",
            "Explain how language choices communicate ideas."
        ]
    }
},

"Psychology": {
    "Research Methods": {
        "Research Designs": [
            "Experiments investigate relationships between variables.",
            "Independent variables are manipulated or compared.",
            "Dependent variables are measured.",
            "Correlations identify relationships between variables but do not establish causation."
        ],
        "Sampling Methods": [
            "Random sampling gives members of a population an equal chance of selection.",
            "Opportunity sampling uses participants who are readily available.",
            "Volunteer sampling uses people who choose to participate."
        ],
        "Ethics": [
            "Psychological research should obtain informed consent.",
            "Participants should have the right to withdraw.",
            "Researchers should protect confidentiality and avoid harm."
        ],
        "Data and Evaluation": [
            "Quantitative data is numerical.",
            "Qualitative data is descriptive.",
            "Reliability concerns consistency of results.",
            "Validity concerns whether a study measures what it intends to measure."
        ]
    },
    "Core Studies": {
        "Understanding Core Studies": [
            "Learn the aim, procedure, findings and conclusions of each prescribed study.",
            "Identify the research method used.",
            "Understand the strengths and limitations of each study.",
            "Compare studies using their methods and findings."
        ]
    },
    "Approaches and Perspectives": {
        "Psychological Approaches": [
            "The behaviourist approach focuses on observable behaviour and learning.",
            "The cognitive approach studies mental processes.",
            "The biological approach examines the influence of the brain, nervous system and genetics.",
            "The social approach considers how people are influenced by others."
        ],
        "Comparing Approaches": [
            "Different approaches explain behaviour using different assumptions.",
            "Evaluate approaches using evidence, strengths and limitations."
        ]
    },
    "Psychological Concepts": {
        "Basic Concepts": [
            "Psychology is the scientific study of behaviour and mental processes.",
            "Behaviour can be influenced by biological, cognitive and social factors.",
            "Psychological explanations should be supported by research evidence."
        ],
        "Individual Differences": [
            "Individuals may respond differently to the same situation.",
            "Behaviour can be influenced by experience, environment and individual characteristics."
        ]
    },
    "Applications of Psychology": {
        "Practical Applications": [
            "Psychological research can be applied to education, health and workplaces.",
            "Applications should be evaluated using supporting evidence.",
            "Consider ethical issues when applying psychological findings."
        ]
    }
},

"English General Paper": {
    "The Environment": {
        "Environmental Issues": [
            "Climate change is a long-term change in global or regional climate patterns.",
            "Deforestation reduces biodiversity and contributes to habitat loss.",
            "Pollution affects ecosystems and human health."
        ],
        "Environmental Solutions": [
            "Renewable energy can reduce dependence on fossil fuels.",
            "Conservation protects natural habitats and biodiversity.",
            "Sustainable development balances environmental, social and economic needs."
        ]
    },
    "Science and Technology": {
        "Scientific Developments": [
            "Scientific research improves understanding of the natural world.",
            "Technology can improve communication, healthcare and productivity.",
            "New technologies may also create ethical and social challenges."
        ],
        "Technology and Society": [
            "Artificial intelligence can automate tasks and support decision-making.",
            "Digital privacy and cybersecurity are important concerns.",
            "Technological access is not equally available to everyone."
        ]
    },
    "Education": {
        "Education Systems": [
            "Education develops knowledge, skills and critical thinking.",
            "Access to quality education can improve social mobility.",
            "Educational inequality can result from differences in resources and opportunities."
        ],
        "Education and Society": [
            "Education can contribute to economic development.",
            "Vocational education provides practical skills for employment.",
            "Lifelong learning helps people adapt to changing workplaces."
        ]
    },
    "Society and Culture": {
        "Social Issues": [
            "Poverty and inequality affect opportunities and quality of life.",
            "Urbanisation changes population distribution and lifestyles.",
            "Cultural diversity contributes to different traditions and perspectives."
        ],
        "Social Change": [
            "Globalisation increases interaction between cultures.",
            "Social movements can influence laws and public attitudes."
        ]
    },
    "Politics and Governance": {
        "Political Systems": [
            "Governments create policies and provide public services.",
            "Democracy involves public participation in political decision-making.",
            "Good governance requires accountability and transparency."
        ],
        "Rights and Responsibilities": [
            "Citizens have rights and responsibilities within society.",
            "The rule of law means everyone is subject to the law."
        ]
    },
    "Economics": {
        "Economic Concepts": [
            "Scarcity occurs because resources are limited while human wants are unlimited.",
            "Inflation is a sustained increase in the general price level.",
            "Unemployment occurs when people willing and able to work cannot find jobs."
        ],
        "Economic Development": [
            "Economic growth refers to an increase in real national output.",
            "Development includes improvements in living standards and welfare.",
            "Governments use fiscal and monetary policies to influence economic activity."
        ]
    },
    "Media": {
        "Media and Communication": [
            "Traditional media includes newspapers, radio and television.",
            "Digital media allows rapid communication and information sharing.",
            "Media can influence public opinion and attitudes."
        ],
        "Media Literacy": [
            "Evaluate the reliability and credibility of information sources.",
            "Recognise bias, misinformation and misleading content.",
            "Distinguish facts from opinions."
        ]
    },
    "Global Issues": {
        "International Challenges": [
            "Global issues include climate change, conflict, poverty and disease.",
            "International organisations encourage cooperation between countries.",
            "Global challenges often require coordinated solutions."
        ]
    },
    "Essay Writing and Argumentation": {
        "Essay Structure": [
            "Begin with an introduction that establishes the topic and argument.",
            "Develop each argument in a separate paragraph.",
            "Use relevant examples and evidence.",
            "Conclude by answering the question directly."
        ],
        "Critical Thinking": [
            "Consider different viewpoints before reaching a conclusion.",
            "Distinguish between strong evidence and unsupported claims.",
            "Evaluate arguments by considering their strengths and limitations."
        ]
    }
},

"English Language": {
    "Text Analysis": {
        "Reading and Analysis": [
            "Identify the purpose, audience and context of a text.",
            "Analyse vocabulary, imagery and sentence structure.",
            "Explain how language choices create particular effects."
        ],
        "Writer's Methods": [
            "Identify tone, register and point of view.",
            "Use short quotations as evidence.",
            "Explain the effect of specific language choices."
        ]
    },
    "Directed Writing": {
        "Purpose and Audience": [
            "Identify the purpose and intended audience of the task.",
            "Adapt vocabulary, tone and register to the situation.",
            "Include relevant information from the given material."
        ],
        "Structure": [
            "Organise ideas logically into paragraphs.",
            "Use an appropriate format for the task.",
            "Maintain a consistent voice and style."
        ]
    },
    "Writing for Different Audiences": {
        "Audience and Register": [
            "Formal writing uses precise vocabulary and avoids unnecessary slang.",
            "Informal writing may use a more conversational tone.",
            "Adapt language and content to the intended audience."
        ],
        "Writing Forms": [
            "Different forms include articles, speeches, letters and reports.",
            "Each form has its own conventions and structure."
        ]
    },
    "Language and Context": {
        "Language Variation": [
            "Language changes according to audience, purpose and situation.",
            "Register refers to the level of formality used.",
            "Context influences vocabulary, tone and style."
        ],
        "Language and Identity": [
            "Language can communicate identity and social relationships.",
            "Regional and social variations influence language use."
        ]
    },
    "Linguistic Frameworks": {
        "Language Levels": [
            "Lexis refers to vocabulary and word choice.",
            "Grammar examines how words and sentences are structured.",
            "Semantics studies meaning.",
            "Pragmatics examines meaning in context.",
            "Phonology studies speech sounds and sound patterns."
        ],
        "Analysing Language": [
            "Identify relevant linguistic features in a text.",
            "Use appropriate terminology when analysing language.",
            "Explain how linguistic choices create meaning and effects."
        ]
    },
    "Language Change": {
        "Historical Change": [
            "Language changes over time through social and cultural influences.",
            "New words enter languages through technology and cultural contact.",
            "Meanings and pronunciation can change over generations."
        ],
        "Language and Technology": [
            "Digital communication introduces new vocabulary and expressions.",
            "Social media influences informal language use."
        ]
    },
    "Child Language Acquisition": {
        "Language Development": [
            "Children develop language through interaction and exposure.",
            "Early language development includes babbling and early words.",
            "Vocabulary and grammatical complexity generally increase with age."
        ],
        "Theories of Acquisition": [
            "Behaviourist explanations emphasise imitation and reinforcement.",
            "Nativist explanations emphasise an innate capacity for language.",
            "Interactionist explanations emphasise social interaction and cognitive development."
        ]
    }
}

    },

"A Level": {

    "Physics": {

        "Circular Motion": {
            "Angular Motion": [
                "Angular velocity: ω = Δθ / Δt. It is measured in rad s⁻¹.",
                "For uniform circular motion, angular velocity is constant.",
                "Linear speed: v = rω.",
                "Centripetal acceleration: a = rω² = v²/r.",
                "Centripetal force: F = mrω² = mv²/r. It acts towards the centre."
            ],
            "Circular Motion Applications": [
                "The resultant force towards the centre provides the centripetal force.",
                "For a satellite in circular orbit, gravitational force provides centripetal force.",
                "Angular displacement is measured in radians."
            ]
        },

        "Gravitational Fields": {
            "Gravitational Field Strength": [
                "Gravitational field strength is force per unit mass: g = F/m.",
                "For a point mass: g = GM/r².",
                "Gravitational field strength is a vector directed towards the mass.",
                "The gravitational force between two masses is F = GMm/r²."
            ],
            "Gravitational Potential": [
                "Gravitational potential is work done per unit mass in bringing a small test mass from infinity to a point.",
                "Gravitational potential: φ = -GM/r.",
                "Gravitational potential energy: Ep = -GMm/r.",
                "Gravitational potential is a scalar and is negative around an isolated mass."
            ],
            "Orbits": [
                "For a circular orbit, gravitational force provides the centripetal force.",
                "Orbital speed: v = √(GM/r).",
                "Orbital period: T = 2π√(r³/GM)."
            ]
        },

        "Temperature and Thermal Properties": {
            "Temperature": [
                "Temperature is a measure of the average random kinetic energy of particles.",
                "Kelvin temperature: T(K) = θ(°C) + 273.15.",
                "Absolute zero is 0 K."
            ],
            "Specific Heat Capacity": [
                "Specific heat capacity is the energy required to raise the temperature of 1 kg of a substance by 1 K.",
                "Energy transferred: ΔE = mcΔT.",
                "Specific heat capacity is measured in J kg⁻¹ K⁻¹."
            ],
            "Specific Latent Heat": [
                "Specific latent heat is the energy required to change the state of 1 kg of a substance without changing its temperature.",
                "Energy transferred: E = mL.",
                "Specific latent heat is measured in J kg⁻¹."
            ]
        },

        "Ideal Gases": {
            "Molecular Model": [
                "An ideal gas consists of molecules with negligible volume and no intermolecular forces except during collisions.",
                "Molecules move randomly and collide elastically with each other and the container walls.",
                "Gas pressure is caused by molecular collisions with the container walls."
            ],
            "Gas Equations": [
                "For a fixed mass of gas: pV/T = constant.",
                "Ideal gas equation: pV = nRT.",
                "Boltzmann constant form: pV = NkT.",
                "Average translational kinetic energy per molecule = 3kT/2."
            ]
        },

        "Thermodynamics": {
            "Internal Energy": [
                "Internal energy is the sum of the random kinetic and potential energies of the particles in a system.",
                "For an ideal gas, internal energy depends only on its temperature.",
                "A change in internal energy can occur through heating or work done."
            ],
            "First Law of Thermodynamics": [
                "Change in internal energy = energy supplied by heating + work done on the system.",
                "Using this sign convention: ΔU = Q + W.",
                "Always identify whether work is done on or by the gas before substituting values."
            ],
            "Work Done by a Gas": [
                "Work done by a gas at constant pressure: W = pΔV.",
                "On a pressure-volume graph, work done is the area under the graph.",
                "Expansion means the gas does work on its surroundings."
            ]
        },

        "Oscillations": {
            "Simple Harmonic Motion": [
                "Simple harmonic motion occurs when acceleration is directly proportional to displacement and directed towards the equilibrium position.",
                "a = -ω²x.",
                "Displacement: x = x₀ sin(ωt) or x = x₀ cos(ωt), depending on the starting position.",
                "Angular frequency: ω = 2πf = 2π/T."
            ],
            "Oscillation Equations": [
                "Maximum speed: vmax = ωx₀.",
                "Maximum acceleration: amax = ω²x₀.",
                "For a mass-spring system: T = 2π√(m/k).",
                "For a simple pendulum at small angles: T = 2π√(l/g)."
            ],
            "Energy in SHM": [
                "Total energy in an ideal SHM system remains constant.",
                "Kinetic energy is maximum at the equilibrium position.",
                "Potential energy is maximum at the extreme positions."
            ]
        },

        "Electric Fields": {
            "Electric Field Strength": [
                "Electric field strength is force per unit positive test charge: E = F/Q.",
                "For a point charge: E = Q/(4πε₀r²).",
                "Electric field strength is a vector."
            ],
            "Electric Potential": [
                "Electric potential is work done per unit positive charge in bringing it from infinity to a point.",
                "Potential due to a point charge: V = Q/(4πε₀r).",
                "Electric potential energy: Ep = QV.",
                "Electric potential is a scalar quantity."
            ],
            "Uniform Electric Fields": [
                "For a uniform field, E = V/d.",
                "The electric field direction is the direction of force on a positive test charge.",
                "Like charges repel and unlike charges attract."
            ]
        },

        "Capacitance": {
            "Capacitance": [
                "Capacitance is the charge stored per unit potential difference: C = Q/V.",
                "Capacitance is measured in farads (F).",
                "For a parallel-plate capacitor: C = ε₀εᵣA/d."
            ],
            "Energy Stored": [
                "Energy stored in a capacitor: E = ½QV.",
                "Equivalent equations: E = ½CV² and E = Q²/(2C).",
                "Energy is stored in the electric field between the plates."
            ],
            "Charging and Discharging": [
                "For a capacitor charging through a resistor, the time constant is τ = RC.",
                "During charging, charge and potential difference rise exponentially.",
                "During discharging, charge and potential difference decrease exponentially.",
                "After one time constant, a charging capacitor reaches about 63% of its final value."
            ]
        },

        "Magnetic Fields": {
            "Magnetic Flux Density": [
                "Magnetic flux density B describes the strength of a magnetic field.",
                "For a straight current-carrying conductor perpendicular to a magnetic field: F = BIL.",
                "For a moving charge perpendicular to a magnetic field: F = BQv.",
                "The force is perpendicular to both the velocity and magnetic field."
            ],
            "Charged Particles": [
                "A charged particle moving perpendicular to a uniform magnetic field follows a circular path.",
                "The magnetic force provides the centripetal force.",
                "For circular motion: r = mv/(BQ)."
            ],
            "Magnetic Fields from Currents": [
                "A current-carrying wire produces a magnetic field around it.",
                "The direction of the magnetic field can be found using the right-hand grip rule.",
                "Parallel currents in the same direction attract; currents in opposite directions repel."
            ]
        },

        "Electromagnetic Induction": {
            "Magnetic Flux": [
                "Magnetic flux: Φ = BA cos θ.",
                "Magnetic flux is measured in webers (Wb).",
                "Magnetic flux linkage is NΦ."
            ],
            "Faraday's Law": [
                "The induced e.m.f. is proportional to the rate of change of magnetic flux linkage.",
                "Magnitude of induced e.m.f.: E = N|ΔΦ/Δt|.",
                "An e.m.f. is induced when the magnetic flux linkage changes."
            ],
            "Lenz's Law": [
                "The induced current flows in a direction that opposes the change producing it.",
                "Lenz's law is consistent with conservation of energy.",
                "An induced current requires a complete conducting circuit."
            ]
        },

        "Alternating Currents": {
            "AC Fundamentals": [
                "An alternating current changes direction periodically.",
                "For a sinusoidal supply: V = V₀ sin(ωt).",
                "Frequency: f = 1/T and angular frequency: ω = 2πf.",
                "RMS voltage: Vrms = V₀/√2 for a sinusoidal waveform."
            ],
            "Transformers": [
                "A transformer works through electromagnetic induction.",
                "For an ideal transformer: Vs/Vp = Ns/Np.",
                "Input power equals output power for an ideal transformer.",
                "Transformers can step voltage up or down."
            ],
            "Power in AC Circuits": [
                "For a resistor: P = VrmsIrms.",
                "Electrical power can be transmitted at high voltage to reduce current and resistive power losses.",
                "Power lost in transmission cables: P = I²R."
            ]
        },

        "Quantum Physics": {
            "Photons": [
                "Electromagnetic radiation consists of photons.",
                "Photon energy: E = hf = hc/λ.",
                "Planck's constant is h = 6.63 × 10⁻³⁴ J s."
            ],
            "Photoelectric Effect": [
                "The photoelectric effect is the emission of electrons from a metal surface when electromagnetic radiation is incident on it.",
                "The minimum frequency needed is called the threshold frequency.",
                "Work function: Φ = hf₀.",
                "Maximum kinetic energy: Ek(max) = hf - Φ."
            ],
            "Wave-Particle Duality": [
                "Light shows both wave-like and particle-like behaviour.",
                "The de Broglie wavelength of a particle is λ = h/p.",
                "Electron diffraction provides evidence for the wave nature of electrons."
            ]
        },

        "Nuclear Physics": {
            "Nuclear Structure": [
                "The nucleus contains protons and neutrons, collectively called nucleons.",
                "Proton number Z identifies the element.",
                "Nucleon number A is the total number of protons and neutrons.",
                "Isotopes have the same proton number but different neutron numbers."
            ],
            "Radioactive Decay": [
                "Alpha decay emits a helium nucleus.",
                "Beta-minus decay converts a neutron into a proton, emitting an electron and an antineutrino.",
                "Gamma radiation is electromagnetic radiation emitted by an excited nucleus.",
                "Radioactive decay is random and spontaneous."
            ],
            "Decay Equations": [
                "Activity: A = λN.",
                "Half-life is the time taken for the number of undecayed nuclei or activity to fall to half its initial value.",
                "N = N₀e⁻λt.",
                "Half-life: T½ = ln 2 / λ."
            ],
            "Mass-Energy": [
                "Mass-energy equivalence: E = mc².",
                "Mass defect is the difference between the total mass of separate nucleons and the actual nuclear mass.",
                "Binding energy is the energy required to separate a nucleus into its individual nucleons."
            ]
        },

        "Medical Physics": {
            "X-rays": [
                "X-rays are electromagnetic waves with short wavelengths and high frequencies.",
                "X-rays can be produced when high-speed electrons are decelerated at a metal target.",
                "X-rays are ionising and can be absorbed differently by different tissues."
            ],
            "Ultrasound": [
                "Ultrasound consists of sound waves with frequencies above the human hearing range.",
                "Ultrasound is reflected at boundaries between materials with different acoustic impedances.",
                "Time taken for an echo to return can be used to calculate depth."
            ],
            "Imaging and Safety": [
                "Medical imaging techniques include X-ray imaging, ultrasound and MRI.",
                "Ionising radiation can damage living cells, so exposure should be minimised.",














                "MRI uses strong magnetic fields and radio-frequency pulses."
            ]
        },

        "Astronomy and Cosmology": {
            "Stars": [
                "Stars produce energy through nuclear fusion.",
                "The main sequence is the longest stable stage in a star's life.",
                "A star's evolution depends strongly on its initial mass."
            ],
            "Distances and Brightness": [
                "The astronomical unit is the mean Earth-Sun distance.",
                "A light-year is the distance travelled by light in one year.",
                "Apparent brightness decreases with the square of distance from a source."
            ],
            "Cosmology": [
                "The redshift of distant galaxies provides evidence that the Universe is expanding.",
                "Hubble's law: v = H₀d.",
                "The Big Bang model describes the expansion of the Universe from an extremely hot, dense early state."
            ]
        }
    },

    "Chemistry": {

        "Chemical Energetics": {
            "Enthalpy Changes": [
                "Enthalpy change is the heat energy change at constant pressure.",
                "Exothermic reactions release heat and have negative ΔH.",
                "Endothermic reactions absorb heat and have positive ΔH.",
                "Standard enthalpy changes are measured under standard conditions."
            ],
            "Hess's Law": [
                "Hess's law states that the total enthalpy change is independent of the route taken.",
                "Use enthalpy cycles to calculate unknown enthalpy changes.",
                "Bond energy calculations: ΔH = bonds broken - bonds formed."
            ],
            "Entropy and Gibbs Energy": [
                "Entropy is a measure of the dispersal of energy or disorder in a system.",
                "ΔG = ΔH - TΔS.",
                "A negative ΔG indicates a thermodynamically feasible process under the stated conditions."
            ]
        },

        "Electrochemistry": {
            "Electrode Potentials": [
                "Standard electrode potentials are measured relative to the standard hydrogen electrode.",
                "A more positive standard electrode potential indicates a greater tendency for reduction.",
                "Cell e.m.f.: E°cell = E°(positive electrode) - E°(negative electrode)."
            ],
            "Electrochemical Cells": [
                "Oxidation occurs at the anode and reduction occurs at the cathode.",
                "Electrons flow through the external circuit from the negative electrode to the positive electrode in a galvanic cell.",
                "A salt bridge allows ions to move and maintains electrical neutrality."
            ],
            "Feasibility": [
                "A positive standard cell potential indicates a feasible reaction under standard conditions.",
                "The relationship between cell potential and Gibbs energy is ΔG = -nFE.",
                "Electrochemical cells convert chemical energy into electrical energy."
            ]
        },

        "Equilibria": {
            "Dynamic Equilibrium": [
                "Dynamic equilibrium occurs in a closed system when forward and reverse reaction rates are equal.",
                "The concentrations of reactants and products remain constant at equilibrium.",
                "The concentrations are not necessarily equal."
            ],
            "Equilibrium Constant": [
                "For aA + bB ⇌ cC + dD, Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ.",
                "Pure solids and pure liquids are omitted from the Kc expression.",
                "A large Kc indicates products are favoured at equilibrium."
            ],
            "Le Chatelier's Principle": [
                "A system at equilibrium responds to oppose an imposed change.",
                "Increasing pressure favours the side with fewer gaseous molecules.",
                "Increasing temperature favours the endothermic direction.",
                "A catalyst does not change the equilibrium position or Kc."
            ]
        },

        "Reaction Kinetics": {
            "Reaction Rates": [
                "Rate of reaction measures the change in concentration of a reactant or product per unit time.",
                "Rate can be measured by monitoring gas volume, mass change or concentration.",
                "The rate equation relates rate to reactant concentrations."
            ],
            "Rate Equations": [
                "For rate = k[A]ᵐ[B]ⁿ, m and n are reaction orders.",
                "Overall order is the sum of the individual orders.",
                "The rate constant k is affected by temperature.",
                "Reaction orders must be determined experimentally."
            ],
            "Collision Theory": [
                "Particles must collide with sufficient energy and suitable orientation to react.",
                "Activation energy is the minimum energy required for a successful collision.",
                "A catalyst provides an alternative pathway with lower activation energy."
            ],
            "Arrhenius Equation": [
                "The Arrhenius equation is k = Ae⁻ᴱᵃ/ᴿᵀ.",
                "Increasing temperature increases the proportion of particles with energy greater than the activation energy.",
                "A plot of ln k against 1/T has gradient -Ea/R."
            ]
        },

        "Group 2": {
            "Trends in Group 2": [
                "Group 2 elements are alkaline earth metals.",
                "Reactivity generally increases down the group.",
                "Atomic radius increases down the group.",
                "First and second ionisation energies generally decrease down the group."
            ],
            "Reactions": [
                "Group 2 metals react with water to form hydroxides and hydrogen.",
                "Group 2 oxides react with water to form alkaline hydroxides.",
                "Reactivity of Group 2 hydroxides with water generally increases down the group."
            ],
            "Solubility Trends": [
                "The solubility of Group 2 hydroxides generally increases down the group.",
                "The solubility of Group 2 sulfates generally decreases down the group.",
                "Barium sulfate is very insoluble and is used in some medical imaging procedures."
            ]
        },

        "Chemistry of Transition Elements": {
            "Transition Element Properties": [
                "Transition elements form at least one stable ion with an incomplete d subshell.",
                "They often show variable oxidation states.",
                "Many transition metal ions and compounds are coloured.",
                "Transition metals and their compounds often act as catalysts."
            ],
            "Complex Ions": [
                "A complex ion contains a central metal ion bonded to surrounding ligands.",
                "Ligands donate a lone pair of electrons to form coordinate bonds.",
                "The coordination number is the number of coordinate bonds to the central metal ion."
            ],
            "Catalysis": [
                "Transition metals can act as heterogeneous or homogeneous catalysts.",
                "Catalysts increase reaction rate by providing an alternative pathway.",
                "A catalyst is not used up overall in a reaction."
            ]
        },

        "An Introduction to Organic Chemistry": {
            "Organic Structures": [
                "A homologous series is a family of compounds with the same functional group and general formula.",
                "Members of a homologous series have similar chemical properties.",
                "Structural isomers have the same molecular formula but different structural formulae."
            ],
            "Reaction Types": [
                "Substitution replaces one atom or group with another.",
                "Addition combines two molecules to form one product.",
                "Elimination removes a small molecule from a larger molecule.",
                "Oxidation and reduction involve changes in oxidation state or electron transfer."
            ],
            "Organic Analysis": [
                "Displayed formulae show all atoms and bonds.",
                "Skeletal formulae represent carbon chains using lines and vertices.",
                "Curly arrows show the movement of electron pairs in reaction mechanisms."
            ]
        },

        "Hydrocarbons": {
            "Alkanes": [
                "Alkanes are saturated hydrocarbons with general formula CnH2n+2.",
                "They contain only single carbon-carbon bonds.",
                "Alkanes undergo combustion and free-radical substitution."
            ],
            "Alkenes": [
                "Alkenes contain a carbon-carbon double bond.",
                "The general formula for an acyclic alkene with one double bond is CnH2n.",
                "Alkenes undergo electrophilic addition reactions.",
                "Bromine water is decolourised by an alkene."
            ],
            "Reaction Mechanisms": [
                "Free-radical substitution involves initiation, propagation and termination.",
                "Electrophilic addition involves attack by an electron-deficient electrophile.",
                "The conditions and reagents determine the organic product formed."
            ]
        },

        "Halogen Compounds": {
            "Halogenoalkanes": [
                "Halogenoalkanes contain a carbon-halogen bond.",
                "The carbon-halogen bond is polar because halogens are more electronegative than carbon.",
                "Bond strength generally decreases down the halogen group."
            ],
            "Nucleophilic Substitution": [
                "A nucleophile donates a pair of electrons to an electron-deficient carbon atom.",
                "Halogenoalkanes can react with aqueous hydroxide ions to form alcohols.",
                "The rate of hydrolysis generally increases from chloroalkanes to iodoalkanes."
            ],
            "Elimination": [
                "Hot ethanolic hydroxide can cause elimination in halogenoalkanes.",
                "Elimination produces an alkene.",
                "Substitution and elimination can compete depending on conditions."
            ]
        },

        "Hydroxy Compounds": {
            "Alcohols": [
                "Alcohols contain the hydroxyl functional group, -OH.",
                "Primary alcohols can be oxidised to aldehydes and then carboxylic acids.",
                "Secondary alcohols can be oxidised to ketones.",
                "Tertiary alcohols resist oxidation under typical conditions."
            ],
            "Phenols": [
                "Phenol contains an -OH group directly attached to a benzene ring.",
                "Phenol is a weak acid and reacts with sodium hydroxide.",
                "Phenol activates the benzene ring towards electrophilic substitution."
            ],
            "Reactions of Alcohols": [
                "Alcohols can undergo dehydration to form alkenes.",
                "Alcohols react with carboxylic acids to form esters.",
                "Alcohols can react with sodium to release hydrogen gas."
            ]
        },

        "Carbonyl Compounds": {
            "Aldehydes and Ketones": [
                "Aldehydes contain the -CHO functional group.",
                "Ketones contain a carbonyl group within the carbon chain.",
                "Both aldehydes and ketones can undergo nucleophilic addition."
            ],
            "Oxidation and Reduction": [
                "Aldehydes can be oxidised to carboxylic acids.",
                "Ketones are resistant to oxidation by common oxidising agents.",
                "Aldehydes and ketones can be reduced to alcohols."
            ],
            "Chemical Tests": [
                "Tollens' reagent gives a silver mirror with aldehydes.",
                "Fehling's solution gives a brick-red precipitate with suitable aldehydes.",
                "2,4-DNPH gives an orange precipitate with aldehydes and ketones."
            ]
        },

        "Carboxylic Acids and Derivatives": {
            "Carboxylic Acids": [
                "Carboxylic acids contain the -COOH functional group.",
                "They are weak acids that partially dissociate in water.",
                "They react with bases to form salts and water.",
                "They react with alcohols to form esters."
            ],
            "Esters": [
                "Esters contain the -COO- functional group.",
                "Esters can be formed by reacting a carboxylic acid with an alcohol.",
                "Acid hydrolysis of an ester produces a carboxylic acid and an alcohol.",
                "Alkaline hydrolysis produces a carboxylate salt and an alcohol."
            ],
            "Acyl Compounds": [
                "Acyl chlorides are reactive carboxylic acid derivatives.",
                "Acyl chlorides undergo nucleophilic addition-elimination reactions.",
                "They react with water, alcohols and ammonia."
            ]
        },

        "Nitrogen Compounds": {
            "Amines": [
                "Amines are derivatives of ammonia in which one or more hydrogen atoms are replaced by carbon groups.",
                "Amines act as bases because nitrogen has a lone pair of electrons.",
                "Amines react with acids to form ammonium salts."
            ],
            "Amides": [
                "Amides contain the -CONH2 functional group or related substituted groups.",
                "Amides can be formed from acyl chlorides and ammonia or amines.",
                "Amides can undergo hydrolysis under acidic or alkaline conditions."
            ],
            "Amino Acids": [
                "Amino acids contain both an amino group and a carboxylic acid group.",
                "Amino acids can exist as zwitterions.",
                "Amino acids can join through peptide bonds to form polypeptides."
            ]
        },

        "Polymerisation": {
            "Addition Polymerisation": [
                "Addition polymerisation joins unsaturated monomers to form a polymer.",
                "The double bond in an alkene monomer opens to form single bonds in the polymer chain.",
                "No small molecule is eliminated during addition polymerisation."
            ],
            "Condensation Polymerisation": [
                "Condensation polymerisation involves monomers joining with the elimination of a small molecule.",
                "Polyesters contain ester links.",
                "Polyamides contain amide links."
            ],
            "Polymer Properties": [
                "Polymer properties depend on chain length, branching and intermolecular forces.",
                "Thermoplastics soften when heated and can be reshaped.",
                "Thermosetting polymers form cross-linked structures."
            ]
        },

        "Organic Synthesis": {
            "Planning Synthesis": [
                "Organic synthesis involves converting a starting compound into a desired product through a sequence of reactions.",
                "Identify the functional group changes needed at each stage.",
                "Choose reagents and conditions that give the required transformation."
            ],
            "Reaction Pathways": [
                "Alcohols can be converted into alkenes by dehydration.",
                "Alkenes can be converted into halogenoalkanes by addition of hydrogen halides.",
                "Halogenoalkanes can be converted into alcohols by nucleophilic substitution.",
                "Primary alcohols can be oxidised to aldehydes and carboxylic acids."
            ],
            "Purification": [
                "Distillation separates liquids with different boiling points.",
                "Recrystallisation purifies suitable solid compounds.",
                "Chromatography separates substances based on their different interactions with stationary and mobile phases."
            ]
        },

        "Analytical Techniques": {
            "Mass Spectrometry": [
                "Mass spectrometry can be used to determine relative molecular mass.",
                "The molecular ion peak can indicate the relative molecular mass of a compound.",
                "Fragment peaks provide information about molecular structure."
            ],
            "Infrared Spectroscopy": [
                "Infrared spectroscopy identifies bonds and functional groups through characteristic absorption frequencies.",
                "O-H bonds show broad absorption at characteristic wavenumbers.",
                "C=O bonds show a strong absorption in the carbonyl region."
            ],
            "NMR Spectroscopy": [
                "Nuclear magnetic resonance spectroscopy gives information about the chemical environments of nuclei.",
                "The number of peaks indicates the number of different chemical environments.",
                "Chemical shift is measured in parts per million (ppm).",
                "Integration can indicate the relative number of hydrogen atoms in each environment."
            ]
        }
    },

    "Biology": {

        "Energy and Respiration": {
            "ATP": [
                "ATP is the immediate energy source used by cells.",
                "ATP is hydrolysed to ADP and inorganic phosphate, releasing energy.",
                "ATP is regenerated by phosphorylation of ADP."
            ],
            "Glycolysis": [
                "Glycolysis takes place in the cytoplasm.",
                "Glucose is phosphorylated and split into two molecules of triose phosphate.",
                "Triose phosphate is oxidised to pyruvate.",
                "A net gain of two ATP molecules and two reduced NAD molecules occurs per glucose."
            ],
            "Link Reaction and Krebs Cycle": [
                "The link reaction takes place in the mitochondrial matrix.",
                "Pyruvate is decarboxylated and dehydrogenated to form acetate, which combines with coenzyme A.",
                "The Krebs cycle releases carbon dioxide and produces reduced NAD and reduced FAD.",
                "The Krebs cycle occurs in the mitochondrial matrix."
            ],
            "Oxidative Phosphorylation": [
                "Reduced NAD and reduced FAD donate electrons to the electron transport chain.",
                "Energy released during electron transfer is used to pump protons across the inner mitochondrial membrane.",
                "Protons flow through ATP synthase, driving ATP production.",
                "Oxygen is the final electron acceptor and combines with protons to form water."
            ],
            "Anaerobic Respiration": [
                "Anaerobic respiration occurs without oxygen.",
                "In mammals, pyruvate is reduced to lactate.",
                "In yeast, pyruvate is converted into ethanol and carbon dioxide."
            ]
        },

        "Photosynthesis": {
            "Light-Dependent Reaction": [
                "The light-dependent reaction occurs on the thylakoid membranes.",
                "Chlorophyll absorbs light energy and excites electrons.",
                "Photolysis of water produces electrons, protons and oxygen.",
                "ATP and reduced NADP are produced."
            ],
            "Cyclic and Non-Cyclic Photophosphorylation": [
                "Non-cyclic photophosphorylation involves photosystems I and II.",
                "Non-cyclic photophosphorylation produces ATP, reduced NADP and oxygen.",
                "Cyclic photophosphorylation involves photosystem I and produces ATP only."
            ],
            "Calvin Cycle": [
                "The Calvin cycle takes place in the stroma of the chloroplast.",
                "Carbon dioxide combines with RuBP, catalysed by rubisco.",
                "The unstable six-carbon compound splits into two molecules of GP.",
                "GP is reduced to triose phosphate using ATP and reduced NADP.",
                "Some triose phosphate is used to regenerate RuBP."
            ],
            "Limiting Factors": [
                "The rate of photosynthesis can be limited by light intensity, carbon dioxide concentration or temperature.",
                "A limiting factor is the factor in shortest supply relative to the rate of the process.",
                "Increasing a factor increases the rate only until another factor becomes limiting."
            ]
        },

        "Homeostasis": {
            "Principles of Homeostasis": [
                "Homeostasis is the maintenance of a relatively constant internal environment.",
                "Negative feedback reverses a change away from a set point.",
                "Receptors detect changes, coordination centres process information and effectors produce responses."
            ],
            "Blood Glucose Regulation": [
                "Insulin is secreted by beta cells of the pancreas when blood glucose rises.",
                "Insulin increases glucose uptake and promotes glycogenesis.",
                "Glucagon is secreted by alpha cells when blood glucose falls.",
                "Glucagon promotes glycogenolysis and gluconeogenesis."
            ],
            "Kidney Function": [
                "Ultrafiltration occurs in the glomerulus and Bowman's capsule.",
                "Selective reabsorption returns useful substances to the blood.",
                "The loop of Henle establishes a water potential gradient in the medulla.",
                "ADH increases the water permeability of collecting ducts."
            ]
        },

        "Control and Coordination": {
            "Nervous Coordination": [
                "A neurone transmits electrical impulses.",
                "Sensory neurones carry impulses from receptors to the central nervous system.",
                "Motor neurones carry impulses from the central nervous system to effectors.",
                "Synapses transmit signals between neurones using neurotransmitters."
            ],
            "Action Potentials": [
                "At rest, a neurone has a potential difference across its membrane.",
                "Depolarisation occurs when voltage-gated sodium channels open and sodium ions enter.",
                "Repolarisation occurs when potassium ions leave the neurone.",
                "The refractory period helps ensure impulses travel in one direction."
            ],
            "Hormonal Coordination": [
                "Hormones are chemical messengers transported in the blood.",
                "Hormones bind to specific receptors on target cells.",
                "The endocrine system generally produces slower but longer-lasting responses than the nervous system."
            ],
            "Muscle Contraction": [
                "Muscle contraction involves interactions between actin and myosin filaments.",
                "Calcium ions expose binding sites on actin.",
                "Myosin heads form cross-bridges and use ATP during the contraction cycle."
            ]
        },

        "Inheritance": {
            "Genetic Terminology": [
                "A gene is a length of DNA that codes for a polypeptide or functional RNA.",
                "Alleles are alternative forms of a gene.",
                "Genotype refers to the alleles possessed by an organism.",
                "Phenotype refers to the observable characteristics of an organism."
            ],
            "Monohybrid Inheritance": [
                "A monohybrid cross follows the inheritance of one gene.",
                "A heterozygous cross between two individuals can produce a 3:1 phenotypic ratio with complete dominance.",
                "A test cross involves crossing an individual with a dominant phenotype with a homozygous recessive individual."
            ],
            "Dihybrid Inheritance": [
                "A dihybrid cross follows the inheritance of two genes.",
                "With independent assortment and complete dominance, a typical heterozygous dihybrid cross can produce a 9:3:3:1 phenotypic ratio.",
                "Linked genes do not assort independently."
            ],
            "Meiosis and Variation": [
                "Meiosis produces haploid cells.",
                "Crossing over and independent assortment produce genetic variation.",
                "Random fertilisation increases genetic variation."
            ],
            "Gene Expression": [
                "Transcription produces mRNA from a DNA template.",
                "Translation occurs at ribosomes, where codons in mRNA determine the amino acid sequence.",
                "Mutations can alter DNA base sequences and may affect protein structure or function."
            ]
        },

        "Selection and Evolution": {
            "Natural Selection": [
                "Individuals in a population show genetic variation.",
                "Individuals with advantageous inherited characteristics are more likely to survive and reproduce.",
                "Alleles associated with advantageous characteristics may increase in frequency over generations."
            ],
            "Evolution": [
                "Evolution is a change in allele frequencies in a population over generations.",
                "Mutation introduces new alleles.",
                "Natural selection, genetic drift and gene flow can change allele frequencies."
            ],
            "Speciation": [
                "Speciation is the formation of new species.",
                "Reproductive isolation prevents gene flow between populations.",
                "Genetic differences can accumulate until populations become separate species."
            ]
        },

        "Classification and Biodiversity": {
            "Classification": [
                "Classification groups organisms based on shared characteristics and evolutionary relationships.",
                "The binomial system gives each species a two-part scientific name.",
                "DNA and protein comparisons can provide evidence of evolutionary relationships."
            ],
            "Biodiversity": [
                "Biodiversity includes genetic diversity, species diversity and ecosystem diversity.",
                "Species richness is the number of different species in a habitat.",
                "Species evenness describes how evenly individuals are distributed among species."
            ],
            "Sampling Methods": [
                "Random sampling reduces sampling bias.",
                "Quadrats can be used to estimate the abundance of plants or slow-moving organisms.",
                "Transects can be used to study changes in distribution across an environmental gradient."
            ]
        },

        "Conservation": {
            "Threats to Biodiversity": [
                "Habitat destruction, pollution, climate change and overexploitation can reduce biodiversity.",
                "Small populations are vulnerable to inbreeding and loss of genetic diversity.",
                "Invasive species can compete with native species or alter ecosystems."
            ],
            "Conservation Methods": [
                "In situ conservation protects species in their natural habitats.",
                "Ex situ conservation protects species outside their natural habitats, such as in seed banks and captive breeding programmes.",
                "Protected areas can help preserve habitats and ecosystems."
            ],
            "Sustainable Management": [
                "Sustainable resource use allows resources to be used without compromising future availability.",
                "Conservation programmes can include habitat restoration and controlled harvesting.",
                "Monitoring populations helps assess conservation success."
            ]
        },

        "Genetic Technology": {
            "Genetic Engineering": [
                "Genetic engineering involves changing an organism's genetic material.",
                "Restriction enzymes cut DNA at specific recognition sequences.",
                "DNA ligase joins DNA fragments together.",
                "Vectors such as plasmids can transfer genes into cells."
            ],
            "Polymerase Chain Reaction": [
                "PCR amplifies a specific DNA sequence.",
                "The stages are denaturation, primer annealing and extension.",
                "A heat-stable DNA polymerase is used to synthesise new DNA strands."
            ],
            "Gel Electrophoresis": [
                "DNA fragments are separated according to size using gel electrophoresis.",
                "DNA is negatively charged and moves towards the positive electrode.",
                "Smaller fragments generally move further through the gel."
            ],
            "Applications and Ethics": [
                "Genetic technology can be used in medicine, agriculture and scientific research.",
                "Genetically modified organisms contain introduced or altered genetic material.",
                "Ethical considerations include safety, environmental effects and access to technology."
            ]
        }
    },

    "Accounting": {

        "Financial Reporting": {
            "Financial Statements": [
                "Financial statements communicate the financial performance and position of a business.",
                "The income statement reports income and expenses over a period.",
                "The statement of financial position reports assets, liabilities and equity at a particular date."
            ],
            "Accounting Principles": [
                "The accruals principle records income and expenses in the period to which they relate.",
                "The going concern assumption assumes that a business will continue operating.",
                "Consistency means accounting policies should be applied consistently between periods."
            ],
            "Adjustments": [
                "Depreciation allocates the depreciable amount of a non-current asset over its useful life.",
                "An allowance for receivables recognises expected irrecoverable debts.",
                "Accruals and prepayments adjust expenses and income to the correct accounting period."
            ]
        },

        "Business Purchase and Merger": {
            "Business Acquisitions": [
                "A business acquisition occurs when one business purchases another business.",
                "A merger occurs when businesses combine their operations.",
                "The purchase consideration is the amount paid to acquire a business."
            ],
            "Goodwill": [
                "Goodwill arises when the purchase consideration exceeds the fair value of identifiable net assets acquired.",
                "Goodwill = purchase consideration - fair value of identifiable net assets acquired.",
                "Goodwill is recognised as an intangible non-current asset when appropriate."
            ],
            "Accounting Treatment": [
                "Identify the assets and liabilities acquired.",
                "Determine the fair values of identifiable net assets.",
                "Compare the purchase consideration with the net assets acquired to calculate goodwill or a bargain purchase gain."
            ]
        },

        "Advanced Partnership Accounts": {
            "Partnership Changes": [
                "A partnership agreement may specify profit-sharing ratios, interest on capital and partners' salaries.",
                "A change in partnership can occur when a partner joins, retires or dies.",
                "Goodwill may need to be valued when the partnership structure changes."
            ],
            "Revaluation and Goodwill": [
                "A revaluation account records changes in the values of partnership assets and liabilities.",
                "Revaluation profit or loss is shared according to the relevant agreement.",
                "Goodwill adjustments recognise changes in partners' capital interests."
            ],
            "Dissolution": [
                "Dissolution involves closing the partnership's books and settling its affairs.",
                "Assets are realised and liabilities are paid.",
                "Any final profit or loss on realisation is shared between partners according to the agreed ratio."
            ]
        },

        "Company Accounts": {
            "Share Capital": [
                "Companies can raise finance by issuing shares.",
                "Ordinary shareholders are owners of the company.",
                "Share premium is the amount received above the nominal value of shares."
            ],
            "Reserves and Dividends": [
                "Retained earnings are accumulated profits not distributed as dividends.",
                "Dividends are distributions of profits to shareholders.",
                "A company may transfer amounts between reserves in accordance with relevant rules."
            ],
            "Company Financial Statements": [
                "Company financial statements include an income statement and statement of financial position.",
                "Equity may include share capital, share premium and retained earnings.",
                "Companies must account for taxation and other relevant liabilities."
            ]
        },

        "Business Analysis": {
            "Financial Ratios": [
                "Gross profit margin = gross profit / revenue × 100%.",
                "Profit for the year margin = profit for the year / revenue × 100%.",
                "Current ratio = current assets / current liabilities.",
                "Acid test ratio = (current assets - inventory) / current liabilities."
            ],
            "Efficiency Ratios": [
                "Inventory turnover period = average inventory / cost of sales × 365 days.",
                "Trade receivables collection period = trade receivables / credit sales × 365 days.",
                "Trade payables payment period = trade payables / credit purchases × 365 days."
            ],
            "Interpretation": [
                "Ratios help assess profitability, liquidity, efficiency and financial position.",
                "Compare ratios with previous years, competitors and industry averages.",
                "A ratio should not be interpreted in isolation."
            ]
        },

        "Management Accounting": {
            "Cost Classification": [
                "Direct costs can be traced directly to a cost unit.",
                "Indirect costs cannot be traced directly to a particular cost unit.",
                "Fixed costs remain constant in total within a relevant range.",
                "Variable costs change in total with the level of activity."
            ],
            "Absorption Costing": [
                "Absorption costing includes both variable and fixed production overheads in product costs.",
                "An overhead absorption rate is used to allocate production overheads.",
                "Under-absorption occurs when absorbed overhead is less than actual overhead."
            ],
            "Marginal Costing": [
                "Marginal costing includes variable production costs in unit cost.",
                "Contribution = sales revenue - variable costs.",
                "Profit = contribution - fixed costs."
            ]
        },

        "Budgeting": {
            "Purpose of Budgets": [
                "A budget is a financial plan for a future period.",
                "Budgets help with planning, coordination, communication and control.",
                "Budgetary control compares actual results with budgeted results."
            ],
            "Variance Analysis": [
                "A variance is the difference between actual and budgeted performance.",
                "A favourable variance improves profit compared with the budget.",
                "An adverse variance reduces profit compared with the budget."
            ],
            "Cash Budgets": [
                "A cash budget forecasts cash receipts and payments.",
                "Closing balance = opening balance + receipts - payments.",
                "Cash budgets help identify future cash shortages or surpluses."
            ]
        },

        "Standard Costing": {
            "Standard Costs": [
                "A standard cost is a predetermined cost for a product or service.",
                "Standards can be used to monitor performance and control costs.",
                "Standard costing compares actual costs with predetermined standards."
            ],
            "Material Variances": [
                "Material price variance = actual quantity × (standard price - actual price).",
                "Material usage variance = standard price × (standard quantity - actual quantity).",
                "Always state whether the variance is favourable or adverse."
            ],
            "Labour Variances": [
                "Labour rate variance = actual hours × (standard rate - actual rate).",
                "Labour efficiency variance = standard rate × (standard hours - actual hours).",
                "Variances can arise from changes in wages, efficiency, materials or working conditions."
            ]
        },

        "Investment Appraisal": {
            "Payback Period": [
                "Payback period measures the time taken for an investment to recover its initial cost.",
                "A shorter payback period generally indicates faster recovery of the initial investment.",
                "Payback does not fully account for cash flows after the payback point."
            ],
            "Accounting Rate of Return": [
                "ARR = average annual accounting profit / average investment × 100%.",
                "ARR uses accounting profit rather than cash flow.",
                "The calculated ARR can be compared with a target rate."
            ],
            "Net Present Value": [
                "NPV is the present value of expected cash inflows minus the initial investment.",
                "Future cash flows are discounted to account for the time value of money.",
                "A positive NPV indicates that the investment is expected to add value at the chosen discount rate."
            ]
        }
    },

    "Economics": {

        "The Price System and Microeconomic Decision Making": {
            "Demand and Supply": [
                "Demand is the quantity consumers are willing and able to buy at different prices.",
                "Supply is the quantity producers are willing and able to sell at different prices.",
                "A change in price causes movement along a demand or supply curve.",
                "A non-price factor causes a shift in the demand or supply curve."
            ],
            "Elasticity": [
                "Price elasticity of demand = percentage change in quantity demanded / percentage change in price.",
                "Price elasticity of supply = percentage change in quantity supplied / percentage change in price.",
                "Income elasticity of demand = percentage change in quantity demanded / percentage change in income.",
                "Cross elasticity of demand = percentage change in demand for X / percentage change in price of Y."
            ],
            "Market Equilibrium": [
                "Equilibrium occurs where quantity demanded equals quantity supplied.",
                "A shortage creates upward pressure on price.",
                "A surplus creates downward pressure on price."
            ],
            "Market Failure": [
                "Market failure occurs when the free market fails to allocate resources efficiently.",
                "Causes include externalities, public goods, information failure and market power.",
                "External costs and benefits can cause private and social costs or benefits to differ."
            ]
        },

        "Government Microeconomic Intervention": {
            "Indirect Taxes and Subsidies": [
                "An indirect tax increases the cost of production or consumption and can reduce quantity traded.",
                "A subsidy reduces production costs or consumer prices and can increase quantity traded.",
                "The effect depends on the price elasticities of demand and supply."
            ],
            "Maximum and Minimum Prices": [
                "A maximum price below equilibrium can create excess demand.",
                "A minimum price above equilibrium can create excess supply.",
                "Governments may use price controls to influence affordability or producer incomes."
            ],
            "Government Regulation": [
                "Regulation can be used to control pollution, product safety and market power.",
                "Competition policy aims to prevent anti-competitive behaviour.",
                "Government intervention can create unintended consequences and opportunity costs."
            ]
        },

        "The Macroeconomy": {
            "Macroeconomic Objectives": [
                "Common macroeconomic objectives include economic growth, low unemployment, price stability and balance of payments stability.",
                "Economic growth is an increase in real GDP over time.",
                "Inflation is a sustained increase in the general price level.",
                "Unemployment occurs when people willing and able to work cannot find employment."
            ],
            "Aggregate Demand and Supply": [
                "Aggregate demand = C + I + G + (X - M).",
                "Aggregate demand represents total planned expenditure in an economy.",
                "Aggregate supply represents total output firms are willing and able to produce.",
                "Changes in aggregate demand or supply can affect real output and the price level."
            ],
            "National Income": [
                "GDP measures the value of final goods and services produced within a country over a period.",
                "Real GDP adjusts nominal GDP for changes in the price level.",
                "GDP per capita is GDP divided by population.",
                "National income can be measured using output, income or expenditure approaches."
            ],
            "Unemployment and Inflation": [
                "Demand-pull inflation results from increases in aggregate demand.",
                "Cost-push inflation results from increases in production costs.",
                "Cyclical unemployment is associated with weak aggregate demand.",
                "Structural unemployment occurs when workers' skills or locations do not match available jobs."
            ]
        },

        "Government Macroeconomic Intervention": {
            "Fiscal Policy": [
                "Fiscal policy involves changes in government spending and taxation.",
                "Expansionary fiscal policy can increase aggregate demand.",
                "Contractionary fiscal policy can reduce aggregate demand.",
                "A budget deficit occurs when government expenditure exceeds government revenue."
            ],
            "Monetary Policy": [
                "Monetary policy involves controlling interest rates and influencing the money supply or credit conditions.",
                "Lower interest rates can encourage borrowing and spending.",
                "Higher interest rates can reduce borrowing and aggregate demand."
            ],
            "Supply-Side Policy": [
                "Supply-side policies aim to increase productive capacity and efficiency.",
                "Examples include education, training, infrastructure and measures to improve competition.",
                "Supply-side improvements can increase long-run aggregate supply."
            ],
            "Policy Evaluation": [
                "Macroeconomic policies may involve time lags.",
                "Policies can have conflicting effects on different macroeconomic objectives.",
                "The effectiveness of a policy depends on economic conditions and the size of the response."
            ]
        },

        "International Economic Issues": {
            "Globalisation and Trade": [
                "Globalisation is the increasing integration of economies through trade, investment, technology and movement of people.",
                "Specialisation allows countries to focus on producing goods and services in which they have a comparative advantage.",
                "Free trade can increase competition, choice and efficiency."
            ],
            "Protectionism": [
                "Protectionism involves restricting international trade to protect domestic industries.",
                "Methods include tariffs, quotas and subsidies.",
                "Protectionism may protect jobs but can increase prices and reduce efficiency."
            ],
            "Balance of Payments": [
                "The current account records trade in goods and services, primary income and secondary income.",
                "A current account deficit occurs when debits exceed credits.",
                "Exchange rates influence the prices of exports and imports."
            ],
            "Exchange Rates": [
                "An appreciation means a currency increases in value relative to another currency.",
                "A depreciation means a currency decreases in value relative to another currency.",
                "Exchange rates can be fixed, floating or managed."
            ]
        },

        "Economic Development": {
            "Economic Growth and Development": [
                "Economic growth is an increase in real output over time.",
                "Economic development involves improvements in living standards and quality of life.",
                "GDP per capita does not fully measure welfare or income distribution."
            ],
            "Development Indicators": [
                "Indicators include life expectancy, literacy, education and income per capita.",
                "The Human Development Index combines health, education and income measures.",
                "Multidimensional indicators can provide a broader picture of living standards."
            ],
            "Barriers to Development": [
                "Barriers can include low savings, limited infrastructure, poor education and weak institutions.",
                "Dependence on primary commodities can expose economies to price fluctuations.",
                "High debt can restrict government spending on development."
            ],
            "Development Strategies": [
                "Strategies include investment in education, healthcare and infrastructure.",
                "Trade, foreign direct investment and aid can support development.",
                "The effectiveness of a strategy depends on the country's economic and institutional conditions."
            ]
        }
    },

    "Business": {

        "Business and Its Environment": {
            "Business Activity": [
                "Businesses combine resources to produce goods and services.",
                "The factors of production are land, labour, capital and enterprise.",
                "Added value is the difference between the selling price of a product and the cost of bought-in materials and components."
            ],
            "Business Objectives": [
                "Objectives provide targets that guide business decisions.",
                "Common objectives include survival, profit, growth and market share.",
                "Business objectives may change as the business develops."
            ],
            "Business Growth": [
                "Internal growth occurs when a business expands its own operations.",
                "External growth occurs through mergers or takeovers.",
                "Growth can create economies of scale but may also cause diseconomies of scale."
            ],
            "External Environment": [
                "Businesses are affected by political, economic, social, technological, legal and environmental factors.",
                "Stakeholders include employees, customers, owners, suppliers and governments.",
                "Stakeholder objectives can conflict."
            ]
        },

        "Human Resource Management": {
            "Human Resource Planning": [
                "Human resource planning aims to ensure that a business has the right number of employees with appropriate skills.",
                "Recruitment attracts applicants for a job.",
                "Selection identifies the most suitable applicant."
            ],
            "Training and Development": [
                "Induction introduces new employees to the organisation and their roles.",
                "On-the-job training takes place while carrying out work.",
                "Off-the-job training takes place away from the normal workplace."
            ],
            "Motivation": [
                "Motivation is the willingness of employees to work towards objectives.",
                "Financial rewards include wages, salaries, bonuses and commission.",
                "Non-financial methods include job enrichment, empowerment and recognition."
            ],
            "Leadership": [
                "Autocratic leadership involves centralised decision-making.",
                "Democratic leadership involves employee participation.",
                "Laissez-faire leadership gives employees substantial freedom."
            ]
        },

        "Marketing": {
            "Market Research": [
                "Market research collects information about customers, competitors and markets.",
                "Primary research collects new data directly.",
                "Secondary research uses existing information.",
                "Quantitative research produces numerical data; qualitative research explores opinions and reasons."
            ],
            "Segmentation and Positioning": [
                "Market segmentation divides a market into groups with similar characteristics.",
                "Segmentation can be based on demographic, geographic, psychographic or behavioural factors.",
                "Positioning describes how customers perceive a product compared with competitors."
            ],
            "Marketing Mix": [
                "The traditional marketing mix consists of product, price, place and promotion.",
                "Product decisions include design, quality, branding and packaging.",
                "Pricing methods include cost-based, competition-based and demand-based pricing.",
                "Promotion includes advertising, public relations and sales promotion."
            ],
            "Marketing Strategy": [
                "A marketing strategy coordinates marketing decisions to achieve objectives.",
                "The product life cycle includes introduction, growth, maturity and decline.",
                "A business may adapt its marketing mix as a product moves through its life cycle."
            ]
        },

        "Operations Management": {
            "Production Methods": [
                "Job production makes individual products to specific requirements.",
                "Batch production produces groups of similar products.",
                "Flow production produces standardised products continuously."
            ],
            "Productivity and Efficiency": [
                "Productivity measures output per unit of input.",
                "Efficiency involves minimising waste and making effective use of resources.",
                "Automation can increase consistency and output but may require high initial investment."
            ],
            "Quality Management": [
                "Quality control checks products against required standards.",
                "Quality assurance aims to prevent defects throughout production.",
                "Total quality management involves continuous improvement and participation across the organisation."
            ],
            "Inventory Management": [
                "Inventory includes raw materials, work in progress and finished goods.",
                "Holding inventory can prevent production interruptions but creates storage costs.",
                "Just-in-time inventory aims to minimise stock held by receiving materials when needed."
            ]
        },

        "Finance and Accounting": {
            "Sources of Finance": [
                "Internal sources include retained profits and sale of assets.",
                "External sources include bank loans, share capital and trade credit.",
                "The choice of finance depends on cost, risk, ownership and the time period required."
            ],
            "Costs and Revenue": [
                "Total revenue = selling price × quantity sold.",
                "Total cost = fixed costs + variable costs.",
                "Profit = total revenue - total costs.",
                "Contribution per unit = selling price - variable cost per unit."
            ],
            "Break-Even Analysis": [
                "Break-even output = fixed costs / contribution per unit.",
                "At the break-even point, total revenue equals total costs.",
                "Margin of safety = actual or budgeted output - break-even output.",
                "Break-even analysis assumes costs and revenue behave in a predictable way."
            ],
            "Cash Flow": [
                "Cash flow is the movement of money into and out of a business.",
                "Net cash flow = cash inflows - cash outflows.",
                "A profitable business can still experience cash flow problems."
            ]
        },

        "Strategic Management": {
            "Strategic Analysis": [
                "Strategic management involves setting long-term objectives and deciding how to achieve them.",
                "SWOT analysis identifies strengths, weaknesses, opportunities and threats.",
                "PEST analysis considers political, economic, social and technological influences."
            ],
            "Strategic Choice": [
                "A business strategy may focus on cost leadership, differentiation or a particular market segment.",
                "Ansoff's matrix considers market penetration, market development, product development and diversification.",
                "Strategic decisions involve risk and opportunity cost."
            ],
            "Strategic Implementation": [
                "Implementation converts strategic plans into actions.",
                "Effective implementation requires communication, resources and clear responsibilities.",
                "Performance should be monitored against strategic objectives."
            ],
            "Change Management": [
                "Organisational change may be caused by technology, competition or changes in customer needs.",
                "Employees may resist change because of uncertainty or fear of losing established roles.",
                "Communication, consultation and training can help manage change."
            ]
        }
    },

    "Mathematics": {

        "Functions": {
            "Function Notation": [
                "A function maps each input in its domain to exactly one output.",
                "f(x) represents the output of function f for input x.",
                "The domain is the set of allowed inputs and the range is the set of possible outputs."
            ],
            "Composite Functions": [
                "A composite function combines two functions: fg(x) = f(g(x)).",
                "The function on the right is applied first.",
                "Check the domain of the inner function and the outer function."
            ],
            "Inverse Functions": [
                "The inverse function reverses the effect of the original function.",
                "The inverse is written as f⁻¹(x).",
                "A function must be one-to-one on its domain to have an inverse function.",
                "The graphs of f and f⁻¹ are reflections in the line y = x."
            ],
            "Transformations": [
                "y = f(x) + a translates the graph vertically by a units.",
                "y = f(x - a) translates the graph horizontally by a units to the right.",
                "y = af(x) stretches the graph vertically by scale factor a.",
                "y = f(ax) changes the horizontal scale by factor 1/a."
            ]
        },

        "Sequences and Series": {
            "Arithmetic Sequences": [
                "An arithmetic sequence has a constant difference between consecutive terms.",
                "nth term: un = a + (n - 1)d.",
                "Sum of n terms: Sn = n/2 [2a + (n - 1)d]."
            ],
            "Geometric Sequences": [
                "A geometric sequence has a constant ratio between consecutive terms.",
                "nth term: un = arⁿ⁻¹.",
                "Sum of n terms: Sn = a(1 - rⁿ)/(1 - r), for r ≠ 1.",
                "Sum to infinity: S∞ = a/(1 - r), when |r| < 1."
            ],
            "Binomial Expansion": [
                "(1 + x)ⁿ can be expanded using binomial coefficients.",
                "The general term is nCr × xʳ when expanding (1 + x)ⁿ.",
                "For non-integer or negative powers, the binomial expansion is generally valid within its interval of convergence."
            ]
        },

        "Differentiation": {
            "Differentiation Rules": [
                "The derivative gives the gradient of a curve.",
                "If y = axⁿ, then dy/dx = anxⁿ⁻¹.",
                "The derivative of a constant is zero.",
                "Use the chain rule when differentiating a function of another function."
            ],
            "Applications": [
                "At a stationary point, dy/dx = 0.",
                "A positive second derivative indicates a local minimum; a negative second derivative indicates a local maximum.",
                "The gradient of a tangent gives the derivative at that point.",
                "The gradient of a normal is the negative reciprocal of the tangent gradient."
            ],
            "Implicit Differentiation": [
                "Implicit differentiation is used when x and y are related in an equation that is not written as y = f(x).",
                "Differentiate both sides with respect to x.",
                "When differentiating a term involving y, use the chain rule and include dy/dx."
            ]
        },

        "Integration": {
            "Integration Rules": [
                "Integration is the reverse process of differentiation.",
                "∫ axⁿ dx = axⁿ⁺¹/(n + 1) + C, for n ≠ -1.",
                "The constant C is included for indefinite integrals.",
                "∫ 1/x dx = ln|x| + C."
            ],
            "Definite Integration": [
                "A definite integral gives the signed area between a curve and the x-axis over an interval.",
                "Evaluate the antiderivative at the upper limit and subtract its value at the lower limit.",
                "Area below the x-axis is negative in a definite integral."
            ],
            "Applications": [
                "Integration can be used to calculate areas between curves.",
                "Volume of revolution can be found using integration.",
                "Always identify the correct limits and whether the required quantity is signed area or total area."
            ]
        },

        "Numerical Solutions": {
            "Finding Roots": [
                "A root of an equation f(x) = 0 is a value of x for which the function equals zero.",
                "A sign change between two values may indicate a root in the interval.",
                "A graph can be used to estimate the location of a root."
            ],
            "Iteration": [
                "An iterative formula generates successive approximations to a solution.",
                "A common form is xn+1 = g(xn).",
                "Continue until the required accuracy is achieved.",
                "The method converges when successive values approach a fixed point."
            ],
            "Newton-Raphson Method": [
                "Newton-Raphson formula: xn+1 = xn - f(xn)/f'(xn).",
                "The method uses the tangent to the curve to estimate a root.",
                "The starting value can affect whether the method converges."
            ]
        },

        "Vectors": {
            "Vector Basics": [
                "A vector has both magnitude and direction.",
                "A scalar has magnitude only.",
                "Position vectors describe the position of a point relative to an origin.",
                "Vectors can be added and multiplied by scalars."
            ],
            "Vector Geometry": [
                "The magnitude of vector a = (x, y, z) is √(x² + y² + z²).",
                "Parallel vectors are scalar multiples of one another.",
                "A unit vector has magnitude 1."
            ],
            "Scalar Product": [
                "The scalar product is a · b = |a||b|cos θ.",
                "For perpendicular vectors, a · b = 0.",
                "The scalar product can be used to find the angle between two vectors."
            ],
            "Lines and Intersections": [
                "A line can be written as r = a + λb.",
                "To find an intersection, equate the position vectors and solve the resulting equations.",
                "Two lines may intersect, be parallel or be skew."
            ]
        },

        "Differential Equations": {
            "First-Order Differential Equations": [
                "A differential equation contains an unknown function and one or more of its derivatives.",
                "Separate variables when the equation can be expressed as a function of y multiplied by dy and a function of x multiplied by dx.",
                "Integrate both sides and include a constant of integration."
            ],
            "Exponential Models": [
                "An equation of the form dy/dx = ky has solution y = Aeᵏˣ.",
                "If k is positive, the model describes exponential growth.",
                "If k is negative, the model describes exponential decay."
            ],
            "Applications": [
                "Differential equations can model growth, decay and changing physical quantities.",
                "Use the initial condition to determine the constant of integration.",
                "Check that the solution satisfies both the differential equation and the given condition."
            ]
        },

        "Complex Numbers": {
            "Complex Number Basics": [
                "A complex number is written as z = a + bi, where i² = -1.",
                "The real part is a and the imaginary part is b.",
                "The conjugate of a + bi is a - bi.",
                "The product of a complex number and its conjugate is real."
            ],
            "Modulus and Argument": [
                "The modulus is |z| = √(a² + b²).",
                "The argument is the angle made by the complex number with the positive real axis.",
                "The quadrant must be considered when finding the argument."
            ],
            "Argand Diagrams": [
                "Complex numbers can be represented as points on an Argand diagram.",
                "The horizontal axis represents the real part.",
                "The vertical axis represents the imaginary part."
            ],
            "Polar Form": [
                "A complex number can be written as z = r(cos θ + i sin θ).",
                "In polar form, multiplication multiplies the moduli and adds the arguments.",
                "De Moivre's theorem: [r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)."
            ]
        },

        "Probability": {
            "Probability Rules": [
                "Probability lies between 0 and 1.",
                "P(not A) = 1 - P(A).",
                "P(A or B) = P(A) + P(B) - P(A and B).",
                "For mutually exclusive events, P(A and B) = 0."
            ],
            "Conditional Probability": [
                "P(A|B) = P(A and B)/P(B), provided P(B) is not zero.",
                "Independent events satisfy P(A and B) = P(A)P(B).",
                "For independent events, P(A|B) = P(A)."
            ],
            "Probability Distributions": [
                "A discrete random variable takes a countable set of values.",
                "The probabilities of all possible values sum to 1.",
                "Expected value: E(X) = ΣxP(X = x)."
            ]
        },

        "Statistical Distributions": {
            "Binomial Distribution": [
                "The binomial distribution models the number of successes in a fixed number of independent trials.",
                "Each trial has two possible outcomes and a constant probability of success.",
                "P(X = x) = nCx pˣ(1 - p)ⁿ⁻ˣ.",
                "Mean = np and variance = np(1 - p)."
            ],
            "Normal Distribution": [
                "The normal distribution is continuous, symmetrical and bell-shaped.",
                "The mean, median and mode are equal.",
                "For X ~ N(μ, σ²), standardise using Z = (X - μ)/σ.",
                "The total area under the normal curve is 1."
            ],
            "Statistical Inference": [
                "A sample is used to make conclusions about a population.",
                "A hypothesis test uses a null hypothesis and an alternative hypothesis.",
                "The significance level is the probability of rejecting a true null hypothesis.",
                "A p-value is compared with the significance level to decide whether to reject the null hypothesis."
            ]
        }
    },

"Hindi": {
    "Reading Comprehension": {
        "Understanding Texts": [
            "Read passages carefully to identify the central idea and supporting details.",
            "Identify the author's purpose, tone and intended audience.",
            "Use evidence from the passage to support answers.",
            "Understand unfamiliar vocabulary through context."
        ]
    },
    "Essay Writing": {
        "Essay Structure": [
            "Begin with an introduction that introduces the topic.",
            "Develop each main argument in a separate paragraph.",
            "Support arguments with relevant examples.",
            "Conclude by summarising the main points."
        ],
        "Writing Skills": [
            "Use accurate grammar and varied vocabulary.",
            "Maintain logical connections between paragraphs.",
            "Adapt the writing style to the essay topic."
        ]
    },
    "Translation": {
        "Translation Skills": [
            "Translate meaning accurately rather than translating word for word.",
            "Maintain the original meaning and tone.",
            "Check grammar, vocabulary and sentence structure."
        ]
    },
    "Language Analysis": {
        "Analysing Language": [
            "Identify the writer's choice of words and expressions.",
            "Explain how language creates meaning and tone.",
            "Support analysis with relevant examples."
        ]
    },
    "Literary and Cultural Contexts": {
        "Literature and Society": [
            "Understand how historical and cultural contexts influence literature.",
            "Identify important themes and social issues in literary works.",
            "Explain how writers reflect cultural values and experiences."
        ]
    }
},

"French Language": {
    "Reading Comprehension": {
        "Understanding Texts": [
            "Identify the main ideas and specific information in French texts.",
            "Use context to understand unfamiliar vocabulary.",
            "Recognise the writer's purpose, tone and viewpoint."
        ]
    },
    "Essay Writing": {
        "Essay Structure": [
            "Plan ideas before beginning the essay.",
            "Use an introduction, developed paragraphs and a conclusion.",
            "Support arguments with relevant examples.",
            "Use linking expressions to connect ideas."
        ],
        "Accuracy": [
            "Check verb conjugations and agreements.",
            "Use appropriate vocabulary and sentence structures.",
            "Maintain accurate spelling and punctuation."
        ]
    },
    "Translation": {
        "Translation Skills": [
            "Translate the meaning accurately rather than word for word.",
            "Maintain correct sentence structure.",
            "Check verb tenses, agreements and vocabulary."
        ]
    },
    "Grammar and Vocabulary": {
        "French Grammar": [
            "Use articles, pronouns and prepositions correctly.",
            "Understand present, past and future tenses.",
            "Apply adjective agreement and correct verb conjugations.",
            "Use appropriate conjunctions and sentence structures."
        ],
        "Vocabulary": [
            "Develop vocabulary related to everyday and academic themes.",
            "Use synonyms and expressions appropriately."
        ]
    },
    "French Society": {
        "Social Issues": [
            "Explore important social issues in French-speaking communities.",
            "Consider education, employment and changing family structures.",
            "Discuss social challenges using relevant examples."
        ]
    },
    "French Culture": {
        "Cultural Topics": [
            "Explore traditions, customs and cultural practices.",
            "Understand the importance of French-speaking cultural heritage.",
            "Consider how culture influences everyday life."
        ]
    },
    "Literary and Cultural Topics": {
        "Literature and Culture": [
            "Identify important themes in literary and cultural texts.",
            "Analyse how writers communicate ideas and viewpoints.",
            "Relate texts to their historical and cultural contexts."
        ]
    }
},

"Psychology": {
    "Research Methods": {
        "Research Designs": [
            "Experiments investigate relationships between variables.",
            "Independent variables are manipulated or compared.",
            "Dependent variables are measured.",
            "Correlations identify relationships but do not establish causation."
        ],
        "Sampling Methods": [
            "Random sampling gives members of a population an equal chance of selection.",
            "Opportunity sampling uses readily available participants.",
            "Volunteer sampling uses participants who choose to take part."
        ],
        "Ethics and Evaluation": [
            "Research should obtain informed consent.",
            "Participants should have the right to withdraw.",
            "Reliability concerns consistency of results.",
            "Validity concerns whether a study measures what it intends to measure."
        ]
    },
    "Psychological Approaches": {
        "Major Approaches": [
            "The behaviourist approach focuses on observable behaviour and learning.",
            "The cognitive approach studies mental processes.",
            "The biological approach examines the brain, nervous system and genetics.",
            "The social approach considers the influence of other people and groups."
        ],
        "Evaluation": [
            "Compare approaches using their assumptions and explanations.",
            "Evaluate strengths and limitations using research evidence."
        ]
    },
    "Biological Psychology": {
        "Biological Influences": [
            "The brain and nervous system are involved in behaviour.",
            "Neurotransmitters transmit signals between neurons.",
            "Hormones can influence behaviour and physiological processes.",
            "Genetic factors may contribute to individual differences."
        ]
    },
    "Cognitive Psychology": {
        "Mental Processes": [
            "Cognitive psychology investigates processes such as memory, attention and perception.",
            "Memory involves encoding, storage and retrieval.",
            "Attention helps individuals select and process information."
        ]
    },
    "Learning Psychology": {
        "Learning Theories": [
            "Classical conditioning involves learning through association.",
            "Operant conditioning involves learning through consequences.",
            "Observational learning occurs by watching and imitating others."
        ],
        "Reinforcement": [
            "Positive reinforcement introduces a desirable consequence.",
            "Negative reinforcement removes an unpleasant stimulus.",
            "Punishment aims to reduce the likelihood of a behaviour."
        ]
    },
    "Social Psychology": {
        "Social Influence": [
            "Conformity involves changing behaviour or beliefs to match a group.",
            "Obedience involves following instructions from an authority figure.",
            "Group behaviour can influence individual decisions."
        ],
        "Social Behaviour": [
            "Social identity can influence how people perceive themselves and others.",
            "Stereotypes are generalised beliefs about groups.",
            "Prejudice involves negative attitudes towards individuals based on group membership."
        ]
    },
    "Psychological Issues and Debates": {
        "Nature and Nurture": [
            "The nature perspective emphasises biological and genetic influences.",
            "The nurture perspective emphasises environmental and experiential influences.",
            "Many behaviours result from interactions between nature and nurture."
        ],
        "Other Debates": [
            "Free will considers whether people control their own behaviour.",
            "Determinism suggests behaviour is influenced by factors beyond conscious control.",
            "Reductionism explains complex behaviour through simpler components.",
            "Holism considers the whole person and multiple influences."
        ]
    }
},

"English Language": {
    "Text Analysis": {
        "Reading and Analysis": [
            "Identify the purpose, audience and context of a text.",
            "Analyse vocabulary, imagery and sentence structure.",
            "Explain how language choices create particular effects."
        ],
        "Writer's Methods": [
            "Identify tone, register and point of view.",
            "Use relevant textual evidence to support analysis.",
            "Explain the effects of specific language choices."
        ]
    },
    "Directed Writing": {
        "Purpose and Audience": [
            "Identify the purpose and intended audience of the task.",
            "Adapt vocabulary, tone and register to the situation.",
            "Include relevant information from the source material."
        ],
        "Structure": [
            "Organise ideas logically into paragraphs.",
            "Use an appropriate format for the task.",
            "Maintain a consistent voice and style."
        ]
    },
    "Writing for Different Audiences": {
        "Audience and Register": [
            "Formal writing uses precise vocabulary and appropriate sentence structures.",
            "Informal writing may use a conversational tone.",
            "Adapt language and content to the intended audience."
        ],
        "Writing Forms": [
            "Different forms include articles, speeches, letters and reports.",
            "Each form has its own conventions and structure."
        ]
    },
    "Language and Context": {
        "Language Variation": [
            "Language varies according to audience, purpose and situation.",
            "Register refers to the level of formality used.",
            "Context influences vocabulary, tone and style."
        ],
        "Language and Identity": [
            "Language can communicate identity and social relationships.",
            "Regional and social variations influence language use."
        ]
    },
    "Linguistic Frameworks": {
        "Language Levels": [
            "Lexis refers to vocabulary and word choice.",
            "Grammar examines how words and sentences are structured.",
            "Semantics studies meaning.",
            "Pragmatics examines meaning in context.",
            "Phonology studies speech sounds and sound patterns."
        ],
        "Language Analysis": [
            "Identify relevant linguistic features in a text.",
            "Use appropriate linguistic terminology.",
            "Explain how linguistic choices create meaning and effects."
        ]
    },
    "Language Change": {
        "Historical Change": [
            "Language changes over time through social and cultural influences.",
            "New words enter languages through technology and cultural contact.",
            "Word meanings and pronunciation can change over generations."
        ],
        "Language and Technology": [
            "Digital communication introduces new vocabulary and expressions.",
            "Social media influences informal language use."
        ]
    },
    "Child Language Acquisition": {
        "Language Development": [
            "Children develop language through interaction and exposure.",
            "Early language development includes babbling and first words.",
            "Vocabulary and grammatical complexity generally increase with age."
        ],
        "Theories of Acquisition": [
            "Behaviourist explanations emphasise imitation and reinforcement.",
            "Nativist explanations emphasise an innate capacity for language.",
            "Interactionist explanations emphasise social interaction and cognitive development."
        ]
    }
}

}
            }

function showStudySection(section) {
    const content = document.getElementById("study-content");
    if (!content) return;
    



if (section === "topical") {

    const params = new URLSearchParams(window.location.search);
    const subjectName = params.get("subject") || "Physics";
    const grade = localStorage.getItem("studentGrade") || "IGCSE";

    const chapters = chapterDatabase[grade]?.[subjectName] || [];

    if (chapters.length === 0) {
        content.innerHTML = `
            <h2>📝 ${subjectName} Topical Questions</h2>
            <p class="muted">Chapters are being prepared for this subject.</p>
        `;
        return;
    }

    content.innerHTML = `
        <h2>📝 ${subjectName} Topical Questions</h2>
        <p class="muted">
            Choose a chapter to practise exam-style questions.
        </p>

        <div class="chapter-list">
            ${chapters.map((chapter, index) => `
                <div class="chapter-item">
                    <h3>${index + 1}. ${chapter}</h3>

                    <button class="main-button"
                        onclick="window.location.href='topical-questions.html?subject=' + encodeURIComponent('${subjectName}') + '&chapter=' + encodeURIComponent('${chapter}') + '&grade=' + encodeURIComponent('${grade}')">
                        Open Questions
                    </button>
                </div>
            `).join("")}
        </div>
    `;

    content.scrollIntoView({ behavior: "smooth" });
    return;
}


if (section === "flashcards") {
    const params = new URLSearchParams(window.location.search);
    const subjectName = params.get("subject") || "Physics";
    const grade = localStorage.getItem("studentGrade") || "IGCSE";

    const flashcards =
        flashcardDatabase[grade]?.[subjectName] || [];

    window.currentFlashcards = flashcards;

    if (flashcards.length === 0) {
        content.innerHTML = `
            <h2>🃏 ${subjectName} Flashcards</h2>
            <p class="muted">Flashcards are being prepared for this subject.</p>
        `;
        return;
    }

    content.innerHTML = `
        <h2>🃏 ${subjectName} Flashcards</h2>
        <p class="muted">Click a card to reveal its answer.</p>

        <div class="chapter-list">
            ${flashcards.map((card, index) => `
                <div class="chapter-item"
                     onclick="revealFlashcard(${index})">
                    <h3 id="flashcard-${index}">${card.question}</h3>
                    <p class="muted" id="flashcard-hint-${index}">
                        Click to reveal answer
                    </p>
                </div>
            `).join("")}
        </div>
    `;

    content.scrollIntoView({ behavior: "smooth" });
    return;
}

if (section === "quiz" || section === "quizzes") {


    const grade = localStorage.getItem("studentGrade");

    let savedSubjects = [];

    try {
        savedSubjects = JSON.parse(
            localStorage.getItem("studentSubjects") || "[]"
        );
    } catch (error) {
        savedSubjects = [];
    }

    // Support both saved subject objects and older string entries
    const selectedSubjects = savedSubjects.map(subject => {

        if (typeof subject === "string") {
            return { name: subject, tier: "" };
        }

        return {
            name: subject.name,
            tier: subject.tier || ""
        };

    }).filter(subject => subject.name);

    if (!grade || selectedSubjects.length === 0) {

        content.innerHTML = `
            <h2>🎯 Mixed Quiz</h2>
            <p class="muted">
                Please choose your grade and subjects first.
            </p>
            <a class="main-button" href="customise.html">
                Choose Subjects
            </a>
        `;

        return;
    }

    const gradeQuestions = quizDatabase[grade] || {};

    // Get questions from selected subjects only
    const subjectPools = selectedSubjects.map(subject => {

        const bank = gradeQuestions[subject.name] || [];

        const eligibleQuestions = bank.filter(question => {

            if (grade !== "IGCSE" || !subject.tier) {
                return true;
            }

            const questionTier = question.tier || "Both";

            return (
                questionTier === "Both" ||
                questionTier === subject.tier
            );

        }).map(question => ({
            ...question,
            subject: subject.name
        }));

        return {
            name: subject.name,
            questions: shuffleQuizQuestions(eligibleQuestions)
        };

    }).filter(pool => pool.questions.length > 0);

    // Mix questions fairly across selected subjects
    const questions = [];

    let questionIndex = 0;

    while (questions.length < 10) {

        let addedQuestion = false;

        for (const pool of subjectPools) {

            if (
                pool.questions[questionIndex] &&
                questions.length < 10
            ) {

                questions.push(
                    pool.questions[questionIndex]
                );

                addedQuestion = true;
            }
        }

        if (!addedQuestion) break;

        questionIndex++;
    }

    window.currentQuiz = questions;

    if (questions.length === 0) {

        content.innerHTML = `
            <h2>🎯 Mixed Quiz</h2>
            <p class="muted">
                No quiz questions are available for your
                selected subjects yet.
            </p>
        `;

        return;
    }

    const shortageMessage = questions.length < 10
        ? `<p class="muted">
            Only ${questions.length} questions are currently
            available. More questions will be added soon.
           </p>`
        : "";

    content.innerHTML = `

        <h2>🎯 Mixed Quiz</h2>

        <p class="muted">
            ${grade} · ${questions.length} questions
        </p>

        ${shortageMessage}

        ${questions.map((q, i) => `

            <div class="chapter-item">

                <p class="muted">${q.subject}</p>

                <h3>
                    ${i + 1}. ${q.question}
                </h3>

               ${q.options.map((option, j) => `

    <label class="quiz-option">
        <input
            type="radio"
            name="quiz-${i}"
            value="${j}"
        >
        <span>${option}</span>
    </label>

`).join("")}
            </div>

        `).join("")}

       <div class="quiz-buttons">

  <div class="quiz-buttons">

    <button class="main-button" onclick="checkQuiz()">
        Submit Quiz
    </button>

    <button class="main-button" onclick="closeQuiz()">
        ✖ Close Quiz
    </button>

</div>

</div>
        <h3 id="quiz-result"></h3>

    `;

    content.scrollIntoView({
        behavior: "smooth"
    });

    return;
}


if (section !== "notes") {
    content.innerHTML = `
        <h2>🎯 Quizzes</h2>
        <p class="muted">Coming soon!</p>
    `;
    content.scrollIntoView({ behavior: "smooth" });
    return;
}

const params = new URLSearchParams(window.location.search);
const subjectName = params.get("subject") || "Physics";
const grade = localStorage.getItem("studentGrade") || "IGCSE";

const chapters = chapterDatabase[grade]?.[subjectName] || [];

if (chapters.length === 0) {
    content.innerHTML = `
        <h2>📖 ${subjectName} Notes</h2>
        <p class="muted">
            Notes for this subject are being prepared.
        </p>
    `;
    return;
}

const saved = JSON.parse(
    localStorage.getItem("completedChapters") || "{}"
);

const completed = saved[subjectName] || [];

content.innerHTML = `
    <h2>📖 ${subjectName} Notes</h2>
    <p class="muted">Select a chapter to open its notes.</p>

    <div class="chapter-list">
        ${chapters.map((chapter, index) => `
            <div class="chapter-item">
                <h3>${index + 1}. ${chapter}</h3>

                <p class="muted">
                    ${completed.includes(chapter) ? "✅ Completed" : "Not completed yet"}
                </p>

                <button class="main-button"
                    onclick="openChapter('${chapter.replace(/'/g, "\\'")}')">
                    Open Chapter
                </button>

                <button class="main-button"
                    onclick="toggleChapter('${chapter.replace(/'/g, "\\'")}')">
                    ${completed.includes(chapter) ? "Mark Incomplete" : "Mark Completed"}
                </button>
            </div>
        `).join("")}
    </div>
`;

content.scrollIntoView({ behavior: "smooth" });
}

function closeQuiz() {
    window.currentQuiz = [];
    window.location.href = "index.html";
}

function openChapter(chapter) {

    const params = new URLSearchParams(window.location.search);

    const subjectName = params.get("subject") || "Physics";
    const grade = localStorage.getItem("studentGrade") || "IGCSE";

    let tier = "Standard";

    if (grade === "IGCSE") {

        let selectedSubjects = [];

        try {
            selectedSubjects = JSON.parse(
                localStorage.getItem("studentSubjects") || "[]"
            );
        } catch (error) {
            selectedSubjects = [];
        }

        const selectedSubject = selectedSubjects.find(subject =>
            typeof subject === "string"
                ? subject === subjectName
                : subject.name === subjectName
        );

        tier = typeof selectedSubject === "object"
            ? selectedSubject?.tier || "Core"
            : "Core";
    }

    const notesParams = new URLSearchParams({
        grade: grade,
        subject: subjectName,
        chapter: chapter,
        tier: tier
    });

    window.location.href = `notes.html?${notesParams.toString()}`;
}
// Topical chapter display is defined once below, after the study-page helpers.

function revealFlashcard(index) {
    const card = window.currentFlashcards[index];
    const heading = document.getElementById(`flashcard-${index}`);

    if (heading.dataset.revealed === "true") {
        heading.textContent = card.question;
        heading.dataset.revealed = "false";
    } else {
        heading.textContent = card.answer;
        heading.dataset.revealed = "true";
    }
}

function toggleChapter(chapter) {
    const subjectName =
        new URLSearchParams(window.location.search).get("subject") || "Physics";

    let saved = JSON.parse(
        localStorage.getItem("completedChapters") || "{}"
    );

    // Make sure saved data is an object, not an array
    if (Array.isArray(saved) || typeof saved !== "object" || saved === null) {
        saved = {};
    }

    if (!saved[subjectName]) {
        saved[subjectName] = [];
    }

    if (saved[subjectName].includes(chapter)) {
        saved[subjectName] = saved[subjectName].filter(
            item => item !== chapter
        );
    } else {
        saved[subjectName].push(chapter);
    }

    localStorage.setItem(
        "completedChapters",
        JSON.stringify(saved)
    );

    showStudySection("notes");
}

window.toggleChapter = toggleChapter;

loadDashboard();





function checkQuiz() {
    const questions = window.currentQuiz || [];

    if (questions.length === 0) return;

    const resultBox = document.getElementById("quiz-result");

    if (!resultBox) {
        console.error("quiz-result element not found.");
        return;
    }

    let score = 0;

    // REMOVE OLD FEEDBACK IF QUIZ IS SUBMITTED AGAIN
    document.querySelectorAll(".question-feedback").forEach(box => {
        box.remove();
    });

    const questionCards = document.querySelectorAll(
        "#study-content .chapter-item"
    );

    questions.forEach((q, i) => {

        const selected = document.querySelector(
            `input[name="quiz-${i}"]:checked`
        );

        const selectedIndex = selected
            ? Number(selected.value)
            : null;

        const isCorrect = selectedIndex === q.answer;

        if (isCorrect) score++;

        // CREATE FEEDBACK UNDER EACH QUESTION
        const feedback = document.createElement("div");

        feedback.className = "question-feedback";

        feedback.innerHTML = `
            <p style="color: ${isCorrect ? '#188044' : '#dc2626'}; font-weight: 700;">
                ${isCorrect ? '✓ Correct!' : '✕ Incorrect'}
            </p>

            <p>
                <strong>Your answer:</strong>
                ${selectedIndex !== null
                    ? q.options[selectedIndex]
                    : "Not attempted"}
            </p>

            <p style="color: #188044;">
                <strong>Correct answer:</strong>
                ${q.options[q.answer]}
            </p>
        `;

        if (questionCards[i]) {
            questionCards[i].appendChild(feedback);
        }
    });

    const percentage = Math.round(
        (score / questions.length) * 100
    );

  // SAVE BEST QUIZ SCORE FOR CLASS LEADERBOARD

const group = JSON.parse(localStorage.getItem("classGroup"));

if (group) {
    const studentName =
        localStorage.getItem("studentName") || "Student";

    let leaderboard =
        JSON.parse(localStorage.getItem("classLeaderboard")) || [];

    const existingStudent = leaderboard.find(
        student => student.name === studentName
    );

    if (!existingStudent) {
        leaderboard.push({
            name: studentName,
            score: score,
            total: questions.length,
            percentage: percentage
        });
    } else if (percentage > existingStudent.percentage) {
        existingStudent.score = score;
        existingStudent.total = questions.length;
        existingStudent.percentage = percentage;
    }

    localStorage.setItem(
        "classLeaderboard",
        JSON.stringify(leaderboard)
    );
}

    // DISPLAY OVERALL SCORE
    resultBox.innerHTML = `
        <div class="quiz-results-container">

            <div class="results-heading">
                <span class="results-tag">QUIZ COMPLETED</span>
                <h2>Your Results</h2>
            </div>

            <div class="score-summary">

                <div class="score-circle">
                    <strong>${percentage}%</strong>
                    <span>YOUR SCORE</span>
                </div>

                <div class="score-details">
                    <h2>${score} <span>/ ${questions.length}</span></h2>

                    <div class="score-progress">
                        <div class="score-progress-fill"
                            style="width: ${percentage}%;">
                        </div>
                    </div>
                </div>

            </div>

        </div>
    `;

    // PREVENT CHANGING ANSWERS AFTER SUBMISSION
    document.querySelectorAll(
        '#study-content input[type="radio"]'
    ).forEach(input => {
        input.disabled = true;
    });

    resultBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


window.openChapter = openChapter;


function openTopicalChapter(chapter) {
    const content = document.getElementById("study-content");
    if (!content) return;

    const params = new URLSearchParams(window.location.search);
    const subjectName = params.get("subject") || "Physics";
    const grade = localStorage.getItem("studentGrade") || "A Level";
    const databaseSubject =
        subjectName === "Business Studies" ? "Business" : subjectName;

    let tier = "Core";

    if (grade === "IGCSE") {
        const selectedSubjects = JSON.parse(
            localStorage.getItem("studentSubjects") || "[]"
        );

        const selectedSubject = selectedSubjects.find(
            item => item.name === subjectName || item.name === databaseSubject
        );

        tier = selectedSubject?.tier || "Core";
    }

    let questionDatabase;

    if (grade === "IGCSE") {
        questionDatabase = tier === "Extended"
            ? igcseExtendedTopicalQuestions
            : igcseTopicalQuestions;
    } else if (grade === "AS Level") {
        questionDatabase = asLevelTopicalQuestions;
    } else {
        questionDatabase = aLevelTopicalQuestions;
    }

    const questions = questionDatabase[databaseSubject]?.[chapter] || [];

    if (questions.length === 0) {
        content.innerHTML = `
            <h2>${chapter}</h2>
            <p class="muted">Questions for this chapter are being prepared.</p>
            <button class="main-button"
                onclick="showStudySection('topical')">
                Back to Chapters
            </button>
        `;
        return;
    }

    content.innerHTML = `
        <h2>${chapter}</h2>
        <p class="muted">${grade} · ${databaseSubject} · Practice Questions</p>

        <div class="chapter-list">
            ${questions.map((q, index) => `
                <div class="chapter-item">
                    <h3>Question ${index + 1} (${q.marks} marks)</h3>
                    <p>${q.question}</p>

                    <button class="main-button"
                        onclick="revealTopicalMarkScheme('${databaseSubject}', '${chapter.replace(/'/g, "\\'")}', ${index})">
                        View Mark Scheme
                    </button>

                    <div id="topical-scheme-${index}" style="display:none;">
                        <h4>Mark Scheme</h4>
                        <ul>
                            ${(q.markScheme || []).map(point => `<li>${point}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            `).join("")}
        </div>

        <button class="main-button"
            onclick="showStudySection('topical')">
            ← Back to Chapters
        </button>
    `;

    content.scrollIntoView({ behavior: "smooth" });
}

function revealTopicalMarkScheme(subject, chapter, index) {
    const scheme = document.getElementById(`topical-scheme-${index}`);

    if (!scheme) return;

    scheme.style.display =
        scheme.style.display === "none" ? "block" : "none";
}

window.openTopicalChapter = openTopicalChapter;
window.revealTopicalMarkScheme = revealTopicalMarkScheme;


const aLevelTopicalQuestions = {
    "Physics": {
        "Circular Motion": [
            {
                question: "A particle moves in a horizontal circle of radius 0.80 m at a constant speed of 6.0 m s⁻¹. Calculate its angular speed and centripetal acceleration.",
                marks: 4,
                markScheme: [
                    "Angular speed: ω = v / r.",
                    "ω = 6.0 / 0.80 = 7.5 rad s⁻¹.",
                    "Centripetal acceleration: a = v² / r.",
                    "a = 6.0² / 0.80 = 45 m s⁻²."
                ]
            },
            {
                question: "Explain why a particle moving at constant speed in a circular path is accelerating.",
                marks: 3,
                markScheme: [
                    "Velocity is a vector quantity.",
                    "The direction of velocity continuously changes.",
                    "Acceleration is the rate of change of velocity and is directed towards the centre."
                ]
            }
        ],

        "Gravitational Fields": [
            {
                question: "A planet has mass 6.0 × 10²⁴ kg and radius 6.4 × 10⁶ m. Calculate the gravitational field strength at its surface. Take G = 6.67 × 10⁻¹¹ N m² kg⁻².",
                marks: 3,
                markScheme: [
                    "Use g = GM / r².",
                    "Substitute the given values correctly.",
                    "g ≈ 9.8 N kg⁻¹."
                ]
            },
            {
                question: "Define gravitational potential at a point and state why its value is negative around an isolated positive mass.",
                marks: 3,
                markScheme: [
                    "Work done per unit mass by an external force in bringing a small test mass from infinity to the point.",
                    "Gravitational potential is zero at infinity.",
                    "The gravitational force is attractive, so work is done by the field and potential is negative."
                ]
            }
        ],

        "Temperature and Thermal Properties": [
            {
                question: "Explain the difference between internal energy and temperature.",
                marks: 3,
                markScheme: [
                    "Internal energy is the total random kinetic and potential energy of the particles in a system.",
                    "Temperature is related to the average random kinetic energy of particles.",
                    "Internal energy depends on the amount of substance as well as its state."
                ]
            },
            {
                question: "A metal block of mass 2.0 kg is heated from 20°C to 70°C. Its specific heat capacity is 450 J kg⁻¹ K⁻¹. Calculate the energy transferred.",
                marks: 3,
                markScheme: [
                    "Use Q = mcΔT.",
                    "Temperature change = 50 K.",
                    "Q = 2.0 × 450 × 50 = 45 000 J."
                ]
            }
        ],

        "Ideal Gases": [
            {
                question: "State two assumptions of the kinetic theory model for an ideal gas.",
                marks: 2,
                markScheme: [
                    "Molecules have negligible volume compared with the volume of the gas.",
                    "There are no intermolecular forces except during collisions."
                ]
            },
            {
                question: "A gas has pressure 1.2 × 10⁵ Pa, volume 0.030 m³ and temperature 300 K. Calculate the amount of gas in moles. Take R = 8.31 J mol⁻¹ K⁻¹.",
                marks: 3,
                markScheme: [
                    "Use pV = nRT.",
                    "Rearrange: n = pV / RT.",
                    "n = (1.2 × 10⁵ × 0.030) / (8.31 × 300) ≈ 1.44 mol."
                ]
            }
        ],

        "Thermodynamics": [
            {
                question: "State the first law of thermodynamics and explain the meaning of each term in ΔU = q + w.",
                marks: 3,
                markScheme: [
                    "The change in internal energy equals the energy transferred to the system by heating plus the work done on the system.",
                    "ΔU is the change in internal energy.",
                    "q is energy transferred by heating and w is work done on the system."
                ]
            },
            {
                question: "Explain why the efficiency of a heat engine cannot be 100%.",
                marks: 3,
                markScheme: [
                    "Some energy is transferred to the surroundings.",
                    "Not all thermal energy supplied can be converted into useful work.",
                    "This is consistent with the second law of thermodynamics."
                ]
            }
        ]


        ,
        "Oscillations": [
            {
                question: "A particle oscillates with amplitude 0.12 m and angular frequency 5.0 rad s⁻¹. Calculate its maximum speed.",
                marks: 2,
                markScheme: [
                    "Use vmax = ωA.",
                    "vmax = 5.0 × 0.12 = 0.60 m s⁻¹."
                ]
            },
            {
                question: "State the conditions for simple harmonic motion.",
                marks: 3,
                markScheme: [
                    "The acceleration is proportional to the displacement from the equilibrium position.",
                    "Acceleration is directed towards the equilibrium position.",
                    "a = −ω²x."
                ]
            }
        ],

        "Electric Fields": [
            {
                question: "Define electric field strength and state its SI unit.",
                marks: 2,
                markScheme: [
                    "Force per unit positive test charge.",
                    "Unit: N C⁻¹."
                ]
            },
            {
                question: "Two point charges are separated by 0.20 m. Explain how the electrostatic force changes if their separation is doubled.",
                marks: 2,
                markScheme: [
                    "Coulomb's law gives F ∝ 1/r².",
                    "The force becomes one quarter of its original value."
                ]
            }
        ],

        "Capacitance": [
            {
                question: "A capacitor stores a charge of 240 μC when connected to a potential difference of 12 V. Calculate its capacitance.",
                marks: 2,
                markScheme: [
                    "Use C = Q/V.",
                    "C = 240 × 10⁻⁶ / 12 = 20 μF."
                ]
            },
            {
                question: "Explain what happens to the energy stored in a capacitor when the potential difference across it is doubled while its capacitance remains constant.",
                marks: 2,
                markScheme: [
                    "Use E = ½CV².",
                    "Energy becomes four times its original value."
                ]
            }
        ],

        "Magnetic Fields": [
            {
                question: "A straight wire of length 0.25 m carries a current of 4.0 A perpendicular to a magnetic field of flux density 0.30 T. Calculate the magnetic force on the wire.",
                marks: 2,
                markScheme: [
                    "Use F = BIL sin θ.",
                    "F = 0.30 × 4.0 × 0.25 = 0.30 N."
                ]
            },
            {
                question: "Explain why two parallel wires carrying currents in the same direction attract each other.",
                marks: 3,
                markScheme: [
                    "Each wire produces a magnetic field.",
                    "The magnetic field of each wire exerts a force on the current in the other wire.",
                    "The forces act towards each other."
                ]
            }
        ],

        "Electromagnetic Induction": [
            {
                question: "State Faraday's law of electromagnetic induction.",
                marks: 2,
                markScheme: [
                    "The induced e.m.f. is proportional to the rate of change of magnetic flux linkage.",
                    "E = −N ΔΦ/Δt, with the negative sign indicating Lenz's law."
                ]
            },
            {
                question: "Explain how the induced e.m.f. in a coil can be increased.",
                marks: 3,
                markScheme: [
                    "Increase the number of turns in the coil.",
                    "Increase the magnetic field strength.",
                    "Increase the rate of change of magnetic flux linkage."
                ]
            }
        ],

        "Alternating Currents": [
            {
                question: "An alternating voltage has a peak value of 340 V. Calculate its r.m.s. value, assuming a sinusoidal waveform.",
                marks: 2,
                markScheme: [
                    "Use Vrms = V₀/√2.",
                    "Vrms = 340/√2 ≈ 240 V."
                ]
            },
            {
                question: "Explain why electrical power is transmitted at high voltage.",
                marks: 3,
                markScheme: [
                    "For a given power, increasing voltage reduces current.",
                    "Power loss in cables is given by P = I²R.",
                    "A smaller current reduces power loss in transmission cables."
                ]
            }
        ],

        "Quantum Physics": [
            {
                question: "Light of frequency 8.0 × 10¹⁴ Hz consists of photons. Calculate the energy of one photon. Take h = 6.63 × 10⁻³⁴ J s.",
                marks: 2,
                markScheme: [
                    "Use E = hf.",
                    "E = 6.63 × 10⁻³⁴ × 8.0 × 10¹⁴ = 5.30 × 10⁻¹⁹ J."
                ]
            },
            {
                question: "Explain why increasing the intensity of light above the threshold frequency increases the photoelectric current but does not increase the maximum kinetic energy of emitted electrons.",
                marks: 3,
                markScheme: [
                    "Greater intensity means more photons incident per second.",
                    "More photoelectrons are emitted per second, increasing current.",
                    "Maximum kinetic energy depends on photon frequency, not intensity."
                ]
            }
        ],

        "Nuclear Physics": [
            {
                question: "A radioactive sample has an initial activity of 800 Bq. Its half-life is 4 hours. Calculate its activity after 12 hours.",
                marks: 3,
                markScheme: [
                    "Number of half-lives = 12/4 = 3.",
                    "Activity halves three times.",
                    "Activity = 800/2³ = 100 Bq."
                ]
            },
            {
                question: "Explain the difference between nuclear fission and nuclear fusion.",
                marks: 3,
                markScheme: [
                    "Fission involves a large nucleus splitting into smaller nuclei.",
                    "Fusion involves small nuclei joining to form a larger nucleus.",
                    "Both processes can release energy due to an increase in binding energy per nucleon."
                ]
            }
        ],

        "Medical Physics": [
            {
                question: "Explain why ultrasound waves are useful for imaging soft tissues in the human body.",
                marks: 3,
                markScheme: [
                    "Ultrasound is reflected at boundaries between tissues with different acoustic impedances.",
                    "The reflected waves are detected by a transducer.",
                    "The time taken for echoes to return is used to determine the depth of boundaries."
                ]
            },
            {
                question: "State two reasons why X-rays are suitable for imaging bones.",
                marks: 2,
                markScheme: [
                    "X-rays are ionising electromagnetic radiation that can pass through soft tissue.",
                    "Bones absorb more X-rays than surrounding soft tissue, producing contrast."
                ]
            }
        ],

        "Astronomy and Cosmology": [
            {
                question: "State Hubble's law and explain what is meant by the Hubble constant.",
                marks: 3,
                markScheme: [
                    "Recessional velocity of a galaxy is proportional to its distance.",
                    "v = H₀d.",
                    "H₀ is the proportionality constant, representing the gradient of a velocity-distance graph."
                ]
            },
            {
                question: "Explain how the redshift of light from distant galaxies provides evidence for the expansion of the Universe.",
                marks: 3,
                markScheme: [
                    "Light from distant galaxies is shifted towards longer wavelengths.",
                    "This is interpreted as galaxies moving away from us.",
                    "The observation that more distant galaxies generally recede faster supports an expanding Universe."
                ]
            }
        ]
    },

"Chemistry": {
    "Chemical Energetics": [
        {
            question: "Define enthalpy change of reaction and explain why it is measured under constant pressure.",
            marks: 2,
            markScheme: [
                "Enthalpy change is the heat energy change during a reaction.",
                "It is measured at constant pressure."
            ]
        },
        {
            question: "A reaction releases 12.5 kJ of heat when 0.50 mol of reactant is used. Calculate the enthalpy change per mole.",
            marks: 2,
            markScheme: [
                "Enthalpy change = -12.5 / 0.50.",
                "Answer = -25.0 kJ mol⁻¹."
            ]
        }
    ],

    "Electrochemistry": [
        {
            question: "Explain the difference between oxidation and reduction in terms of electron transfer.",
            marks: 2,
            markScheme: [
                "Oxidation is loss of electrons.",
                "Reduction is gain of electrons."
            ]
        },
        {
            question: "Explain why a more positive standard electrode potential indicates a greater tendency for reduction.",
            marks: 2,
            markScheme: [
                "A more positive electrode potential means the species has a greater tendency to gain electrons.",
                "It is more readily reduced."
            ]
        }
    ],

    "Equilibria": [
        {
            question: "State Le Chatelier's principle.",
            marks: 2,
            markScheme: [
                "When a system at equilibrium is subjected to a change, the equilibrium shifts.",
                "The shift opposes the change imposed."
            ]
        },
        {
            question: "Explain the effect of increasing pressure on the position of equilibrium for a gaseous reaction with fewer moles of gas on the product side.",
            marks: 2,
            markScheme: [
                "Equilibrium shifts to the side with fewer moles of gas.",
                "The equilibrium shifts towards the products."
            ]
        }
    ],

    "Reaction Kinetics": [
        {
            question: "Define the rate of reaction.",
            marks: 2,
            markScheme: [
                "Rate is the change in concentration of a reactant or product.",
                "Measured per unit time."
            ]
        },
        {
            question: "Explain why increasing temperature increases the rate of reaction.",
            marks: 3,
            markScheme: [
                "Particles have greater average kinetic energy.",
                "A greater proportion of particles have energy equal to or greater than the activation energy.",
                "There are more successful collisions per unit time."
            ]
        }
    ],

    "Group 2": [
        {
            question: "Describe the trend in the reactivity of Group 2 elements down the group.",
            marks: 2,
            markScheme: [
                "Reactivity increases down the group.",
                "The outer electrons are further from the nucleus and are more shielded, so they are lost more easily."
            ]
        },
        {
            question: "Explain why the solubility of Group 2 hydroxides increases down the group.",
            marks: 2,
            markScheme: [
                "The solubility of Group 2 hydroxides increases down the group.",
                "The balance between lattice enthalpy and hydration enthalpy becomes more favourable for dissolution."
            ]
        }
    ],

    "Chemistry of Transition Elements": [
        {
            question: "State two characteristic properties of transition elements.",
            marks: 2,
            markScheme: [
                "They form ions with variable oxidation states.",
                "They form coloured compounds or act as catalysts."
            ]
        },
        {
            question: "Explain why transition metal ions often form coloured compounds.",
            marks: 2,
            markScheme: [
                "The d orbitals are split into different energy levels.",
                "Electrons absorb visible light to move between these levels."
            ]
        }
    ],

    "An Introduction to Organic Chemistry": [
        {
            question: "Explain what is meant by a homologous series.",
            marks: 3,
            markScheme: [
                "A family of organic compounds with the same functional group.",
                "Members have the same general formula.",
                "Successive members differ by CH₂."
            ]
        },
        {
            question: "Define structural isomerism.",
            marks: 2,
            markScheme: [
                "Compounds have the same molecular formula.",
                "They have different structural formulae."
            ]
        }
    ],

    "Hydrocarbons": [
        {
            question: "Describe the reaction of an alkene with bromine water.",
            marks: 2,
            markScheme: [
                "Bromine water changes from orange to colourless.",
                "A dibromoalkane is formed by addition across the C=C bond."
            ]
        },
        {
            question: "Explain why alkenes are more reactive than alkanes.",
            marks: 2,
            markScheme: [
                "Alkenes contain a C=C double bond.",
                "The pi bond is relatively weak and can be broken during addition reactions."
            ]
        }
    ],

    "Halogen Compounds": [
        {
            question: "Describe the mechanism for the nucleophilic substitution of a halogenoalkane by aqueous hydroxide ions.",
            marks: 3,
            markScheme: [
                "The hydroxide ion acts as a nucleophile.",
                "It attacks the carbon atom bonded to the halogen.",
                "The C–halogen bond breaks and a halide ion leaves."
            ]
        },
        {
            question: "Explain why the rate of hydrolysis of halogenoalkanes increases in the order chloroalkane, bromoalkane, iodoalkane.",
            marks: 2,
            markScheme: [
                "The C–I bond is weaker than the C–Br bond, which is weaker than the C–Cl bond.",
                "The weaker bond breaks more easily."
            ]
        }
    ],

    "Hydroxy Compounds": [
        {
            question: "Describe the oxidation of a primary alcohol using acidified potassium dichromate(VI).",
            marks: 3,
            markScheme: [
                "A primary alcohol is oxidised to an aldehyde under controlled conditions.",
                "Further oxidation produces a carboxylic acid.",
                "The dichromate(VI) changes from orange to green."
            ]
        },
        {
            question: "Explain why phenol is more acidic than ethanol.",
            marks: 2,
            markScheme: [
                "The phenoxide ion formed from phenol is stabilised by delocalisation of its negative charge.",
                "The ethoxide ion has no equivalent resonance stabilisation."
            ]
        }
    ],

    "Carbonyl Compounds": [
        {
            question: "Describe the reaction of an aldehyde with Tollens' reagent.",
            marks: 2,
            markScheme: [
                "The aldehyde is oxidised to a carboxylate ion or carboxylic acid.",
                "A silver mirror is formed."
            ]
        },
        {
            question: "Explain why aldehydes and ketones undergo nucleophilic addition reactions.",
            marks: 2,
            markScheme: [
                "The C=O bond is polar.",
                "The carbonyl carbon is partially positive and is attacked by a nucleophile."
            ]
        }
    ],

    "Carboxylic Acids and Derivatives": [
        {
            question: "Describe how an ester can be prepared from a carboxylic acid and an alcohol.",
            marks: 3,
            markScheme: [
                "React the carboxylic acid with an alcohol.",
                "Heat with an acid catalyst, such as concentrated sulfuric acid.",
                "An ester and water are produced."
            ]
        },
        {
            question: "Explain why acyl chlorides are more reactive than carboxylic acids.",
            marks: 2,
            markScheme: [
                "The carbonyl carbon in an acyl chloride is strongly electron-deficient.",
                "The chloride ion is a good leaving group."
            ]
        }
    ],

    "Nitrogen Compounds": [
        {
            question: "Describe the reaction of a primary amine with an acid to form a salt.",
            marks: 2,
            markScheme: [
                "The amine acts as a base and accepts a proton.",
                "An ammonium salt is formed."
            ]
        },
        {
            question: "Explain why phenylamine is a weaker base than ethylamine.",
            marks: 2,
            markScheme: [
                "The lone pair on nitrogen in phenylamine is delocalised into the benzene ring.",
                "The lone pair is less available to accept a proton."
            ]
        }
    ],

    "Polymerisation": [
        {
            question: "Explain the difference between addition polymerisation and condensation polymerisation.",
            marks: 3,
            markScheme: [
                "Addition polymerisation involves unsaturated monomers joining together.",
                "No small molecule is eliminated in addition polymerisation.",
                "Condensation polymerisation eliminates a small molecule such as water or HCl."
            ]
        },
        {
            question: "State the type of polymerisation used to produce poly(ethene).",
            marks: 1,
            markScheme: [
                "Addition polymerisation."
            ]
        }
    ],

    "Organic Synthesis": [
        {
            question: "Explain what is meant by a synthetic route in organic chemistry.",
            marks: 2,
            markScheme: [
                "A sequence of chemical reactions.",
                "Used to convert a starting compound into a desired product."
            ]
        },
        {
            question: "State why reflux is used when heating a reaction mixture in organic synthesis.",
            marks: 2,
            markScheme: [
                "It allows the mixture to be heated for a prolonged period.",
                "Vapours condense and return to the reaction flask, preventing loss of volatile substances."
            ]
        }
    ],

    "Analytical Techniques": [
        {
            question: "Explain how infrared spectroscopy can be used to identify a functional group in an organic compound.",
            marks: 2,
            markScheme: [
                "Different bonds absorb infrared radiation at characteristic wavenumbers.",
                "Absorption peaks can be compared with known characteristic ranges to identify functional groups."
            ]
        },
        {
            question: "Explain how mass spectrometry can be used to determine the relative molecular mass of a compound.",
            marks: 2,
            markScheme:             [
                "The molecular ion peak represents the molecular ion.",
                "Its m/z value gives the relative molecular mass when the ion has a single positive charge."
            ]
        }
    ]
    },
        "Biology": {
        "Energy and Respiration": [
            {
                question: "Describe the role of ATP in providing energy for cellular activities.",
                marks: 3,
                markScheme: [
                    "ATP is hydrolysed to ADP and inorganic phosphate.",
                    "The reaction releases energy.",
                    "Energy is used for cellular processes such as active transport and muscle contraction."
                ]
            },
            {
                question: "Explain how oxidative phosphorylation produces ATP in mitochondria.",
                marks: 4,
                markScheme: [
                    "Reduced NAD and reduced FAD donate electrons to the electron transport chain.",
                    "Electrons pass along carriers, releasing energy.",
                    "Energy is used to pump protons across the inner mitochondrial membrane.",
                    "Protons flow through ATP synthase, producing ATP by chemiosmosis."
                ]
            }
        ],

        "Photosynthesis": [
            {
                question: "Describe the events of the light-dependent reaction of photosynthesis.",
                marks: 4,
                markScheme: [
                    "Light energy is absorbed by chlorophyll.",
                    "Electrons become excited and leave chlorophyll.",
                    "Photolysis of water replaces the lost electrons and releases oxygen and protons.",
                    "ATP and reduced NADP are produced."
                ]
            },
            {
                question: "Explain the role of the Calvin cycle in photosynthesis.",
                marks: 4,
                markScheme: [
                    "Carbon dioxide combines with ribulose bisphosphate (RuBP).",
                    "The reaction is catalysed by rubisco.",
                    "The unstable six-carbon compound splits into two molecules of glycerate 3-phosphate (GP).",
                    "GP is reduced to triose phosphate (TP), using ATP and reduced NADP."
                ]
            }
        ],

        "Homeostasis": [
            {
                question: "Explain how negative feedback maintains blood glucose concentration.",
                marks: 4,
                markScheme: [
                    "A change in blood glucose concentration is detected by the pancreas.",
                    "Beta cells secrete insulin when blood glucose rises.",
                    "Insulin increases glucose uptake and glycogenesis.",
                    "Blood glucose concentration returns towards its normal level."
                ]
            },
            {
                question: "Describe the role of the kidneys in osmoregulation.",
                marks: 4,
                markScheme: [
                    "The hypothalamus detects changes in blood water potential.",
                    "The posterior pituitary releases ADH.",
                    "ADH increases the permeability of collecting ducts to water.",
                    "More water is reabsorbed into the blood, producing concentrated urine."
                ]
            }
        ],

        "Control and Coordination": [
            {
                question: "Describe how an action potential is generated in a neurone.",
                marks: 4,
                markScheme: [
                    "A stimulus causes voltage-gated sodium ion channels to open.",
                    "Sodium ions enter the neurone by diffusion.",
                    "The membrane depolarises.",
                    "Voltage-gated potassium ion channels open, allowing potassium ions to leave and repolarise the membrane."
                ]
            },
            {
                question: "Explain how transmission occurs across a cholinergic synapse.",
                marks: 4,
                markScheme: [
                    "An action potential arrives at the presynaptic membrane.",
                    "Calcium ion channels open and calcium ions enter.",
                    "Vesicles release acetylcholine by exocytosis.",
                    "Acetylcholine binds to receptors on the postsynaptic membrane, causing sodium ion channels to open."
                ]
            }
        ],

        "Inheritance": [
            {
                question: "Explain the difference between codominance and incomplete dominance.",
                marks: 3,
                markScheme: [
                    "In codominance, both alleles are fully expressed in the heterozygote.",
                    "In incomplete dominance, neither allele is fully dominant.",
                    "The heterozygote shows an intermediate phenotype."
                ]
            },
            {
                question: "Explain how meiosis produces genetic variation.",
                marks: 3,
                markScheme: [
                    "Crossing over occurs between homologous chromosomes.",
                    "Alleles are exchanged between non-sister chromatids.",
                    "Independent assortment produces different combinations of chromosomes in gametes."
                ]
            }
        ],

        "Selection and Evolution": [
            {
                question: "Explain how natural selection can lead to evolution.",
                marks: 4,
                markScheme: [
                    "There is genetic variation within a population.",
                    "Individuals with advantageous alleles are more likely to survive and reproduce.",
                    "They pass these alleles to their offspring.",
                    "The frequency of advantageous alleles increases over generations."
                ]
            },
            {
                question: "Describe how antibiotic resistance can develop in a bacterial population.",
                marks: 4,
                markScheme: [
                    "Random mutations may produce antibiotic-resistant bacteria.",
                    "Antibiotics kill susceptible bacteria.",
                    "Resistant bacteria survive and reproduce.",
                    "Resistance alleles become more common in the population."
                ]
            }
        ],

        "Classification and Biodiversity": [
            {
                question: "Explain why DNA sequencing can be used to determine evolutionary relationships between organisms.",
                marks: 3,
                markScheme: [
                    "DNA base sequences can be compared between organisms.",
                    "A greater similarity in sequences indicates a more recent common ancestor.",
                    "Differences arise through mutations over time."
                ]
            },
            {
                question: "Describe the importance of biodiversity in maintaining stable ecosystems.",
                marks: 3,
                markScheme: [
                    "Different species occupy different ecological niches.",
                    "Biodiversity supports food webs and ecosystem processes.",
                    "Greater biodiversity can increase ecosystem resilience to environmental changes."
                ]
            }
        ],

        "Conservation": [
            {
                question: "Describe two methods used to conserve endangered species.",
                marks: 4,
                markScheme: [
                    "In situ conservation protects species in their natural habitats.",
                    "National parks and protected areas reduce habitat destruction.",
                    "Ex situ conservation involves keeping organisms outside their natural habitats.",
                    "Captive breeding programmes can increase population size."
                ]
            },
            {
                question: "Explain how habitat destruction can reduce biodiversity.",
                marks: 3,
                markScheme: [
                    "Organisms lose their habitats and resources.",
                    "Populations decrease due to reduced survival and reproduction.",
                    "Species may become extinct, reducing biodiversity."
                ]
            }
        ],

        "Genetic Technology": [
            {
                question: "Describe how a gene can be transferred into a bacterial cell using a plasmid.",
                marks: 4,
                markScheme: [
                    "The required gene is isolated using a restriction endonuclease.",
                    "The plasmid is cut using the same restriction endonuclease.",
                    "The gene is inserted into the plasmid using DNA ligase.",
                    "The recombinant plasmid is introduced into a bacterial cell."
                ]
            },
            {
                question: "Explain how the polymerase chain reaction (PCR) amplifies DNA.",
                marks: 4,
                markScheme: [
                    "DNA is heated to separate the two strands.",
                    "The mixture is cooled so primers anneal to complementary sequences.",
                    "DNA polymerase extends the primers using free nucleotides.",
                    "Repeated cycles produce many copies of the target DNA."
                ]
            }
        ]
    },

    "Accounting": {
        "Financial Reporting": [
            {
                question: "Explain two purposes of preparing financial statements.",
                marks: 4,
                markScheme: [
                    "They provide information about the financial performance of a business.",
                    "They show the financial position of a business.",
                    "They help owners and investors make decisions.",
                    "They allow comparison between accounting periods."
                ]
            },
            {
                question: "Explain the difference between profit and cash flow.",
                marks: 3,
                markScheme: [
                    "Profit is the excess of income over expenses during an accounting period.",
                    "Cash flow represents actual cash received and paid.",
                    "A profitable business may still experience cash flow problems."
                ]
            }
        ],

        "Business Purchase and Merger": [
            {
                question: "Explain two reasons why a business may acquire another business.",
                marks: 4,
                markScheme: [
                    "To increase market share and reduce competition.",
                    "To achieve economies of scale and reduce average costs.",
                    "To gain access to new markets or customers.",
                    "To acquire technology, resources or expertise."
                ]
            },
            {
                question: "Explain the difference between goodwill and the purchase consideration when acquiring a business.",
                marks: 3,
                markScheme: [
                    "Purchase consideration is the amount paid to acquire the business.",
                    "Goodwill arises when the purchase consideration exceeds the fair value of identifiable net assets acquired.",
                    "Goodwill represents benefits such as reputation and customer loyalty."
                ]
            }
        ],

        "Advanced Partnership Accounts": [
            {
                question: "Explain the purpose of a partnership appropriation account.",
                marks: 3,
                markScheme: [
                    "It shows how partnership profit is distributed between partners.",
                    "It records items such as partners' salaries and interest on capital.",
                    "It shows the remaining profit available for sharing."
                ]
            },
            {
                question: "A partnership has a profit of $60 000. Partner A receives a salary of $10 000. The remaining profit is shared equally. Calculate each partner's total share if there are two partners.",
                marks: 3,
                markScheme: [
                    "Remaining profit = $60 000 − $10 000 = $50 000.",
                    "Each partner receives $25 000 of the remaining profit.",
                    "Partner A receives $35 000 and Partner B receives $25 000."
                ]
            }
        ],

        "Company Accounts": [
            {
                question: "Explain two differences between ordinary shares and preference shares.",
                marks: 4,
                markScheme: [
                    "Ordinary shareholders usually have voting rights.",
                    "Preference shareholders generally receive a fixed rate of dividend.",
                    "Preference shareholders have priority over ordinary shareholders for dividends.",
                    "Ordinary dividends depend on available profits and company decisions."
                ]
            },
            {
                question: "Explain the purpose of a company's statement of changes in equity.",
                marks: 3,
                markScheme: [
                    "It shows changes in equity during the accounting period.",
                    "It includes movements in share capital and reserves.",
                    "It shows the effect of profit, dividends and other equity movements."
                ]
            }
        ],

        "Business Analysis": [
            {
                question: "Explain how accounting ratios can help assess the performance of a business.",
                marks: 3,
                markScheme: [
                    "Ratios measure areas such as profitability, liquidity and efficiency.",
                    "They allow comparison with previous years or other businesses.",
                    "They help identify strengths and weaknesses in performance."
                ]
            },
            {
                question: "A business has current assets of $80 000 and current liabilities of $40 000. Calculate its current ratio.",
                marks: 2,
                markScheme: [
                    "Current ratio = Current assets / Current liabilities.",
                    "Current ratio = 80 000 / 40 000 = 2:1."
                ]
            }
        ],

        "Management Accounting": [
            {
                question: "Explain the difference between fixed costs and variable costs.",
                marks: 3,
                markScheme: [
                    "Fixed costs remain constant in total within a relevant range of activity.",
                    "Variable costs change in total with the level of output.",
                    "Examples include rent for fixed costs and direct materials for variable costs."
                ]
            },
            {
                question: "A product sells for $50 per unit and has a variable cost of $30 per unit. Calculate its contribution per unit and explain its significance.",
                marks: 3,
                markScheme: [
                    "Contribution per unit = Selling price − Variable cost.",
                    "Contribution = $50 − $30 = $20.",
                    "Contribution covers fixed costs and then contributes towards profit."
                ]
            }
        ],

        "Budgeting": [
            {
                question: "Explain two advantages of preparing budgets.",
                marks: 4,
                markScheme: [
                    "Budgets help plan future income and expenditure.",
                    "They provide targets against which actual performance can be compared.",
                    "They help control costs and identify overspending.",
                    "They improve coordination between departments."
                ]
            },
            {
                question: "Explain what is meant by a favourable variance.",
                marks: 2,
                markScheme: [
                    "A favourable variance occurs when actual results improve on budgeted results.",
                    "For example, actual costs are lower than budgeted costs or actual revenue is higher."
                ]
            }
        ],

        "Standard Costing": [
            {
                question: "Explain the purpose of standard costing.",
                marks: 3,
                markScheme: [
                    "It establishes predetermined costs for products or services.",
                    "Actual costs can be compared with standard costs.",
                    "Variances help management identify and investigate differences."
                ]
            },
            {
                question: "A product has a standard material cost of $500. The actual material cost is $560. Calculate the material cost variance and state whether it is favourable or adverse.",
                marks: 3,
                markScheme: [
                    "Variance = Standard cost − Actual cost.",
                    "Variance = $500 − $560 = −$60.",
                    "The material cost variance is $60 adverse."
                ]
            }
        ],

        "Investment Appraisal": [
            {
                question: "Explain two factors a business should consider when evaluating an investment project.",
                marks: 4,
                markScheme: [
                    "The initial cost of the investment.",
                    "Expected future cash flows and returns.",
                    "The risk and uncertainty of the project.",
                    "The time taken to recover the initial investment."
                ]
            },
            {
                question: "An investment costs $20 000 and generates annual net cash inflows of $5 000. Calculate the payback period.",
                marks: 2,
                markScheme: [
                    "Payback period = Initial investment / Annual cash inflow.",
                    "Payback period = 20 000 / 5 000 = 4 years."
                ]
            }
        ]
    },

    "Economics": {
        "The Price System and Microeconomic Decision Making": [
            {
                question: "Explain how an increase in demand affects the equilibrium price and quantity of a product.",
                marks: 4,
                markScheme: [
                    "An increase in demand shifts the demand curve to the right.",
                    "At the original price, excess demand occurs.",
                    "This creates upward pressure on price.",
                    "The new equilibrium has a higher price and quantity."
                ]
            },
            {
                question: "Explain two factors that may cause a firm's supply curve to shift to the right.",
                marks: 4,
                markScheme: [
                    "A reduction in production costs makes supply more profitable.",
                    "Improved technology increases productivity.",
                    "A subsidy reduces production costs.",
                    "An increase in the number of firms increases market supply."
                ]
            }
        ],

        "Government Microeconomic Intervention": [
            {
                question: "Explain how an indirect tax can reduce the consumption of a demerit good.",
                marks: 4,
                markScheme: [
                    "An indirect tax increases firms' costs of supplying the product.",
                    "The supply curve shifts to the left.",
                    "The market price increases.",
                    "The quantity demanded and consumed decreases."
                ]
            },
            {
                question: "Explain one advantage and one disadvantage of a maximum price.",
                marks: 4,
                markScheme: [
                    "A maximum price below equilibrium can make essential goods more affordable.",
                    "It can protect consumers from excessively high prices.",
                    "It may create excess demand or shortages.",
                    "It may encourage an unofficial market."
                ]
            }
        ],

        "The Macroeconomy": [
            {
                question: "Explain the difference between real GDP and nominal GDP.",
                marks: 3,
                markScheme: [
                    "Nominal GDP measures output using current market prices.",
                    "Real GDP adjusts for changes in the price level.",
                    "Real GDP is more useful for measuring changes in actual output over time."
                ]
            },
            {
                question: "Explain two possible causes of cost-push inflation.",
                marks: 4,
                markScheme: [
                    "An increase in raw material prices raises production costs.",
                    "Higher wages increase firms' costs.",
                    "An increase in energy prices raises production expenses.",
                    "Higher costs may cause firms to increase prices."
                ]
            }
        ],

        "Government Macroeconomic Intervention": [
            {
                question: "Explain how expansionary fiscal policy can increase aggregate demand.",
                marks: 4,
                markScheme: [
                    "The government increases spending or reduces taxation.",
                    "Government spending directly increases aggregate demand.",
                    "Lower taxes increase disposable income and consumption.",
                    "Aggregate demand increases, potentially raising real output."
                ]
            },
            {
                question: "Explain how an increase in interest rates may reduce inflation.",
                marks: 4,
                markScheme: [
                    "Higher interest rates increase the cost of borrowing.",
                    "Households may reduce consumption.",
                    "Firms may reduce investment spending.",
                    "Lower aggregate demand reduces demand-pull inflationary pressure."
                ]
            }
        ],

        "International Economic Issues": [
            {
                question: "Explain two possible benefits of international trade.",
                marks: 4,
                markScheme: [
                    "Countries can specialise according to comparative advantage.",
                    "Specialisation can increase total world output.",
                    "Consumers gain access to a wider range of products.",
                    "Trade can increase competition and efficiency."
                ]
            },
            {
                question: "Explain how a depreciation of a country's currency may affect its current account.",
                marks: 4,
                markScheme: [
                    "Exports become cheaper in foreign currency.",
                    "Imports become more expensive in domestic currency.",
                    "Export revenue may increase and import expenditure may decrease.",
                    "The current account may improve, depending on price elasticities and other factors."
                ]
            }
        ],

        "Economic Development": [
            {
                question: "Explain two indicators that can be used to measure economic development.",
                marks: 4,
                markScheme: [
                    "Real GDP per capita measures average real income per person.",
                    "Life expectancy indicates health and living conditions.",
                    "Literacy or education levels indicate access to education.",
                    "The Human Development Index combines income, education and life expectancy."
                ]
            },
            {
                question: "Explain two barriers to economic development in a low-income country.",
                marks: 4,
                markScheme: [
                    "Poor infrastructure increases transport and production costs.",
                    "Low levels of education reduce labour productivity.",
                    "Political instability discourages investment.",
                    "High levels of debt can limit funds available for development."
                ]
            }
        ]
    },

    "Business": {
        "Business and Its Environment": [
            {
                question: "Explain two advantages of a business operating as a private limited company.",
                marks: 4,
                markScheme: [
                    "Shareholders have limited liability.",
                    "The business has a separate legal identity.",
                    "It may be easier to raise finance by issuing shares privately.",
                    "It can continue operating despite changes in ownership."
                ]
            },
            {
                question: "Explain the difference between internal and external stakeholders.",
                marks: 3,
                markScheme: [
                    "Internal stakeholders are members of or directly involved in the organisation.",
                    "Examples include employees, managers and owners.",
                    "External stakeholders are outside the organisation, such as customers, suppliers and governments."
                ]
            }
        ],

        "Human Resource Management": [
            {
                question: "Explain two advantages of effective employee training.",
                marks: 4,
                markScheme: [
                    "It improves employee skills and productivity.",
                    "It can reduce mistakes and improve quality.",
                    "It may increase employee motivation.",
                    "It can help employees adapt to new technology."
                ]
            },
            {
                question: "Explain the difference between recruitment and selection.",
                marks: 3,
                markScheme: [
                    "Recruitment involves attracting suitable applicants for a vacancy.",
                    "Selection involves assessing applicants.",
                    "Selection identifies the most suitable candidate for the position."
                ]
            }
        ],

        "Marketing": [
            {
                question: "Explain how market segmentation can benefit a business.",
                marks: 4,
                markScheme: [
                    "It divides a market into groups with similar characteristics.",
                    "Marketing activities can be targeted at specific customer groups.",
                    "Products can be adapted to meet customer needs.",
                    "This may increase customer satisfaction and sales."
                ]
            },
            {
                question: "Explain the difference between price skimming and penetration pricing.",
                marks: 3,
                markScheme: [
                    "Price skimming involves initially charging a high price for a new product.",
                    "Penetration pricing involves initially charging a low price.",
                    "Penetration pricing aims to gain market share quickly, while skimming aims to maximise early revenue per unit."
                ]
            }
        ],

        "Operations Management": [
            {
                question: "Explain two advantages of lean production.",
                marks: 4,
                markScheme: [
                    "It reduces waste in the production process.",
                    "It can reduce inventory holding costs.",
                    "It improves efficiency and productivity.",
                    "It may improve product quality through continuous improvement."
                ]
            },
            {
                question: "Explain the difference between job production and flow production.",
                marks: 3,
                markScheme: [
                    "Job production makes individual products to specific customer requirements.",
                    "Flow production produces standardised products continuously.",
                    "Flow production is generally suitable for high-volume output."
                ]
            }
        ],

        "Finance and Accounting": [
            {
                question: "Explain why a business may experience a cash flow problem despite making a profit.",
                marks: 4,
                markScheme: [
                    "Sales may be made on credit, delaying cash receipts.",
                    "The business may have high expenditure on equipment or other assets.",
                    "Loan repayments may reduce available cash.",
                    "Cash may be tied up in inventory or unpaid customer accounts."
                ]
            },
            {
                question: "A business has revenue of $100 000 and total costs of $75 000. Calculate its profit margin as a percentage of revenue.",
                marks: 3,
                markScheme: [
                    "Profit = Revenue − Total costs.",
                    "Profit = $100 000 − $75 000 = $25 000.",
                    "Profit margin = (25 000 / 100 000) × 100 = 25%."
                ]
            }
        ],

        "Strategic Management": [
            {
                question: "Explain two benefits of using SWOT analysis when developing business strategy.",
                marks: 4,
                markScheme: [
                    "It identifies internal strengths that can be used to gain an advantage.",
                    "It identifies internal weaknesses that need improvement.",
                    "It identifies external opportunities for growth.",
                    "It identifies external threats that may affect business performance."
                ]
            },
            {
                question: "Explain the difference between corporate objectives and functional objectives.",
                marks: 3,
                markScheme: [
                    "Corporate objectives are the overall aims of the business.",
                    "Functional objectives relate to individual departments.",
                    "Functional objectives should support the achievement of corporate objectives."
                ]
            }
        ]
    },

    "Mathematics": {
        "Functions": [
            {
                question: "Given f(x) = 2x + 3, find f⁻¹(x).",
                marks: 3,
                markScheme: [
                    "Let y = 2x + 3.",
                    "Rearrange to make x the subject: x = (y − 3) / 2.",
                    "Therefore f⁻¹(x) = (x − 3) / 2."
                ]
            },
            {
                question: "Given f(x) = x² and g(x) = x + 2, find fg(x) and state the domain if f has domain x ≥ 0.",
                marks: 3,
                markScheme: [
                    "fg(x) = f(g(x)).",
                    "fg(x) = (x + 2)².",
                    "The domain requires x + 2 ≥ 0, so x ≥ −2."
                ]
            }
        ],

        "Sequences and Series": [
            {








                question: "An arithmetic sequence has first term 5 and common difference 3. Find the 20th term.",
                marks: 2,
                markScheme: [
                    "Use uₙ = a + (n − 1)d.",
                    "u₂₀ = 5 + 19(3) = 62."
                ]
            },
            {
                question: "Find the sum of the first 10 terms of the geometric series 2 + 6 + 18 + ...",
                marks: 3,
                markScheme: [
                    "First term a = 2 and common ratio r = 3.",
                    "Use Sₙ = a(rⁿ − 1)/(r − 1).",
                    "S₁₀ = 2(3¹⁰ − 1)/2 = 59048."
                ]
            }
        ],

        "Differentiation": [
            {
                question: "Differentiate y = 3x⁴ − 5x² + 7 with respect to x.",
                marks: 3,
                markScheme: [
                    "Apply the power rule to each term.",
                    "The derivative of 3x⁴ is 12x³ and of −5x² is −10x.",
                    "dy/dx = 12x³ − 10x."
                ]
            },
            {
                question: "Find the stationary point of y = x² − 6x + 5.",
                marks: 4,
                markScheme: [
                    "Differentiate: dy/dx = 2x − 6.",
                    "Set dy/dx = 0: 2x − 6 = 0.",
                    "x = 3 and y = 9 − 18 + 5 = −4.",
                    "The stationary point is (3, −4), a minimum."
                ]
            }
        ],

        "Integration": [
            {
                question: "Find the integral of 6x² − 4x + 3 with respect to x.",
                marks: 3,
                markScheme: [
                    "Integrate each term using the reverse power rule.",
                    "The integral is 2x³ − 2x² + 3x.",
                    "Include the constant of integration: 2x³ − 2x² + 3x + C."
                ]
            },
            {
                question: "Find the area under the curve y = 2x between x = 0 and x = 3.",
                marks: 3,
                markScheme: [
                    "Area = ∫₀³ 2x dx.",
                    "Integrate to obtain [x²]₀³.",
                    "Area = 9 square units."
                ]
            }
        ],

        "Numerical Solutions": [
            {
                question: "Explain how the Newton-Raphson method can be used to find an approximate root of an equation.",
                marks: 3,
                markScheme: [
                    "Choose an initial estimate x₀.",
                    "Use the iteration formula xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ).",
                    "Repeat until successive estimates are sufficiently close."
                ]
            },
            {
                question: "For f(x) = x² − 5, use one Newton-Raphson iteration starting at x₀ = 2 to find x₁.",
                marks: 3,
                markScheme: [
                    "f(2) = 2² − 5 = −1.",
                    "f'(x) = 2x, so f'(2) = 4.",
                    "x₁ = 2 − (−1/4) = 2.25."
                ]
            }
        ],

        "Vectors": [
            {
                question: "Given a = (2, 3) and b = (4, −1), find 2a − b.",
                marks: 2,
                markScheme: [
                    "2a = (4, 6).",
                    "2a − b = (4, 6) − (4, −1) = (0, 7)."
                ]
            },
            {
                question: "Find the magnitude of the vector (3, 4, 12).",
                marks: 2,
                markScheme: [
                    "Magnitude = √(3² + 4² + 12²).",
                    "Magnitude = √169 = 13."
                ]
            }
        ],

        "Differential Equations": [
            {
                question: "Solve the differential equation dy/dx = 3x².",
                marks: 2,
                markScheme: [
                    "Integrate both sides with respect to x.",
                    "y = x³ + C."
                ]
            },
            {
                question: "Solve dy/dx = 2y, given that y = 3 when x = 0.",
                marks: 4,
                markScheme: [
                    "Separate variables: dy/y = 2 dx.",
                    "Integrate: ln|y| = 2x + C.",
                    "Rearrange: y = Ae²ˣ.",
                    "Using y = 3 when x = 0 gives A = 3, so y = 3e²ˣ."
                ]
            }
        ],

        "Complex Numbers": [
            {
                question: "Given z = 3 + 4i, find the modulus of z.",
                marks: 2,
                markScheme: [
                    "The modulus is √(3² + 4²).",
                    "|z| = √25 = 5."
                ]
            },
            {
                question: "Simplify (2 + 3i)(1 − 2i), giving your answer in the form a + bi.",
                marks: 3,
                markScheme: [
                    "Expand: 2 − 4i + 3i − 6i².",
                    "Use i² = −1.",
                    "Answer = 8 − i."
                ]
            }
        ],

        "Probability": [
            {
                question: "Two independent events A and B have probabilities P(A) = 0.4 and P(B) = 0.5. Find P(A and B).",
                marks: 2,
                markScheme: [
                    "For independent events, P(A and B) = P(A) × P(B).",
                    "P(A and B) = 0.4 × 0.5 = 0.2."
                ]
            },
            {
                question: "A bag contains 5 red and 3 blue balls. Two balls are selected without replacement. Find the probability that both are red.",
                marks: 3,
                markScheme: [
                    "Probability of first red = 5/8.",
                    "Probability of second red = 4/7.",
                    "Probability = (5/8)(4/7) = 5/14."
                ]
            }
        ],

        "Statistical Distributions": [
            {
                question: "A random variable X follows a binomial distribution with n = 5 and p = 0.2. Find P(X = 2).",
                marks: 3,
                markScheme: [
                    "Use P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ.",
                    "P(X = 2) = ⁵C₂(0.2)²(0.8)³.",
                    "P(X = 2) = 0.2048."
                ]
            },
            {
                question: "State two conditions required for a binomial distribution.",
                marks: 2,
                markScheme: [
                    "There is a fixed number of independent trials.",
                    "Each trial has two possible outcomes and the probability of success remains constant."
                ]
            }
        ]
    },

};

const asLevelTopicalQuestions = {
    "Physics": {

        "Physical Quantities and Units": [
            {
                question: "Define a scalar quantity and a vector quantity. Give one example of each.",
                marks: 2,
                markScheme: [
                    "A scalar has magnitude only.",
                    "A vector has both magnitude and direction."
                ]
            },
            {
                question: "A student measures the length of a wire as 2.40 m. State the number of significant figures and explain why SI units are important.",
                marks: 2,
                markScheme: [
                    "The measurement has 3 significant figures.",
                    "SI units provide a standard system of measurement used internationally."
                ]
            }
        ],

        "Kinematics": [
            {
                question: "Define acceleration and state its SI unit.",
                marks: 2,
                markScheme: [
                    "Acceleration is the rate of change of velocity.",
                    "Its SI unit is m s⁻²."
                ]
            },
            {
                question: "A car accelerates uniformly from 5.0 m s⁻¹ to 25.0 m s⁻¹ in 4.0 s. Calculate its acceleration.",
                marks: 2,
                markScheme: [
                    "Use a = (v − u) / t.",
                    "a = (25.0 − 5.0) / 4.0 = 5.0 m s⁻²."
                ]
            }
        ],

        "Dynamics": [
            {
                question: "State Newton's second law of motion.",
                marks: 2,
                markScheme: [
                    "The resultant force is proportional to the rate of change of momentum.",
                    "For constant mass, F = ma."
                ]
            },
            {
                question: "A resultant force of 12 N acts on an object of mass 3.0 kg. Calculate its acceleration.",
                marks: 2,
                markScheme: [
                    "Use F = ma.",
                    "a = 12 / 3.0 = 4.0 m s⁻²."
                ]
            }
        ],

        "Forces, Density and Pressure": [
            {
                question: "Define density and state its SI unit.",
                marks: 2,
                markScheme: [
                    "Density is mass per unit volume.",
                    "Its SI unit is kg m⁻³."
                ]
            },
            {
                question: "A force of 200 N acts normally on an area of 0.50 m². Calculate the pressure.",
                marks: 2,
                markScheme: [
                    "Use pressure = force / area.",
                    "Pressure = 200 / 0.50 = 400 Pa."
                ]
            }
        ],

        "Work, Energy and Power": [
            {
                question: "Define work done by a force.",
                marks: 2,
                markScheme: [
                    "Work done is the energy transferred by a force.",
                    "It is equal to force multiplied by displacement in the direction of the force."
                ]
            },
            {
                question: "A motor transfers 600 J of energy in 20 s. Calculate its power.",
                marks: 2,
                markScheme: [
                    "Use P = E / t.",
                    "P = 600 / 20 = 30 W."
                ]
            }
        ],

        "Deformation of Solids": [
            {
                question: "Define tensile stress and tensile strain.",
                marks: 2,
                markScheme: [
                    "Tensile stress is force per unit cross-sectional area.",
                    "Tensile strain is extension divided by original length."
                ]
            },
            {
                question: "A wire of original length 2.0 m extends by 4.0 mm. Calculate the tensile strain.",
                marks: 2,
                markScheme: [
                    "Convert extension: 4.0 mm = 0.0040 m.",
                    "Strain = 0.0040 / 2.0 = 0.0020."
                ]
            }
        ],

        "Waves": [
            {
                question: "Explain the difference between transverse and longitudinal waves.",
                marks: 2,
                markScheme: [
                    "In a transverse wave, oscillations are perpendicular to the direction of energy transfer.",
                    "In a longitudinal wave, oscillations are parallel to the direction of energy transfer."
                ]
            },
            {
                question: "A wave has frequency 50 Hz and wavelength 0.80 m. Calculate its speed.",
                marks: 2,
                markScheme: [
                    "Use v = fλ.",
                    "v = 50 × 0.80 = 40 m s⁻¹."
                ]
            }
        ],

        "Superposition": [
            {
                question: "State the principle of superposition of waves.",
                marks: 2,
                markScheme: [
                    "When two or more waves meet, the resultant displacement is found by adding their individual displacements.",
                    "The displacements are added algebraically."
                ]
            },
            {
                question: "Explain the conditions required for two coherent waves to produce a stable interference pattern.",
                marks: 2,
                markScheme: [
                    "The waves must have the same frequency.",
                    "They must maintain a constant phase difference."
                ]
            }
        ],

        "Electric Fields": [
            {
                question: "Define electric field strength.",
                marks: 2,
                markScheme: [
                    "Electric field strength is the force per unit positive test charge.",
                    "E = F / Q."
                ]
            },
            {
                question: "A charge of 2.0 μC experiences a force of 0.12 N in an electric field. Calculate the field strength.",
                marks: 2,
                markScheme: [
                    "Convert charge: 2.0 μC = 2.0 × 10⁻⁶ C.",
                    "E = F / Q = 0.12 / (2.0 × 10⁻⁶) = 6.0 × 10⁴ N C⁻¹."
                ]
            }
        ],

        "Capacitance": [
            {
                question: "Define capacitance and state its SI unit.",
                marks: 2,
                markScheme: [
                    "Capacitance is the charge stored per unit potential difference.",
                    "Its SI unit is the farad (F)."
                ]
            },
            {
                question: "A capacitor stores a charge of 600 μC when connected to a potential difference of 12 V. Calculate its capacitance.",
                marks: 2,
                markScheme: [
                    "Use C = Q / V.",
                    "C = 600 × 10⁻⁶ / 12 = 50 μF."
                ]
            }
        ],

        "Current of Electricity": [
            {
                question: "Define electric current and state its SI unit.",
                marks: 2,
                markScheme: [
                    "Electric current is the rate of flow of electric charge.",
                    "Its SI unit is the ampere (A)."
                ]
            },
            {
                question: "A resistor has a potential difference of 6.0 V across it and a current of 0.50 A through it. Calculate its resistance.",
                marks: 2,
                markScheme: [
                    "Use V = IR.",
                    "R = V / I = 6.0 / 0.50 = 12 Ω."
                ]
            }
        ]

    },

    "Chemistry": {

        "Atomic Structure": [
            {
                question: "Describe the structure of an atom in terms of protons, neutrons and electrons.",
                marks: 3,
                markScheme: [
                    "Protons and neutrons are found in the nucleus.",
                    "Protons have a positive charge and neutrons have no charge.",
                    "Electrons have a negative charge and occupy shells or energy levels around the nucleus."
                ]
            },
            {
                question: "An atom has proton number 17 and nucleon number 35. Determine the number of protons, neutrons and electrons in the neutral atom.",
                marks: 3,
                markScheme: [
                    "Protons = 17.",
                    "Neutrons = 35 − 17 = 18.",
                    "Electrons = 17."
                ]
            }
        ],

        "Atoms, Molecules and Stoichiometry": [
            {
                question: "Define the mole and state the Avogadro constant.",
                marks: 2,
                markScheme: [
                    "One mole is the amount of substance containing the Avogadro number of particles.",
                    "Avogadro constant = 6.02 × 10²³ mol⁻¹."
                ]
            },
            {
                question: "Calculate the amount, in moles, in 9.0 g of water. (Mr of H₂O = 18.0)",
                marks: 2,
                markScheme: [
                    "Use amount = mass / Mr.",
                    "Amount = 9.0 / 18.0 = 0.50 mol."
                ]
            }
        ],

        "Chemical Bonding": [
            {
                question: "Explain how an ionic bond is formed.",
                marks: 2,
                markScheme: [
                    "Electrons are transferred from one atom to another.",
                    "The resulting oppositely charged ions are held together by electrostatic attraction."
                ]
            },
            {
                question: "Explain why magnesium oxide has a high melting point.",
                marks: 2,
                markScheme: [
                    "It has a giant ionic lattice.",
                    "Strong electrostatic attractions between oppositely charged ions require much energy to overcome."
                ]
            }
        ],

        "States of Matter": [
            {
                question: "Describe the arrangement and movement of particles in a liquid.",
                marks: 2,
                markScheme: [
                    "Particles are close together in a random arrangement.",
                    "They move randomly and slide past one another."
                ]
            },
            {
                question: "Explain why a gas can be compressed much more easily than a liquid.",
                marks: 2,
                markScheme: [
                    "Gas particles are widely separated.",
                    "There is a large amount of empty space between the particles that can be reduced."
                ]
            }
        ],

        "Chemical Energetics": [
            {
                question: "Define the standard enthalpy change of formation.",
                marks: 2,
                markScheme: [
                    "It is the enthalpy change when one mole of a compound is formed.",
                    "The formation occurs from its constituent elements in their standard states under standard conditions."
                ]
            },
            {
                question: "A reaction releases 240 kJ of energy when 2.0 mol of reactant is used. Calculate the enthalpy change per mole of reactant.",
                marks: 2,
                markScheme: [
                    "The reaction is exothermic, so the enthalpy change is negative.",
                    "ΔH = −240 / 2.0 = −120 kJ mol⁻¹."
                ]
            }
        ],

        "Electrochemistry": [
            {
                question: "Define oxidation and reduction in terms of electron transfer.",
                marks: 2,
                markScheme: [
                    "Oxidation is the loss of electrons.",
                    "Reduction is the gain of electrons."
                ]
            },
            {
                question: "State the products formed at the electrodes during the electrolysis of molten lead(II) bromide.",
                marks: 2,
                markScheme: [
                    "Lead is formed at the cathode.",
                    "Bromine is formed at the anode."
                ]
            }
        ],

        "Equilibria": [
            {
                question: "State Le Chatelier's principle.",
                marks: 2,
                markScheme: [
                    "When a system at equilibrium is subjected to a change, the equilibrium position shifts.",
                    "The shift opposes the change imposed."
                ]
            },
            {
                question: "For the equilibrium N₂(g) + 3H₂(g) ⇌ 2NH₃(g), predict the effect of increasing pressure on the equilibrium position.",
                marks: 2,
                markScheme: [
                    "The equilibrium shifts to the right.",
                    "The right-hand side has fewer moles of gas."
                ]
            }
        ],

        "Reaction Kinetics": [
            {
                question: "Explain the effect of increasing temperature on the rate of a reaction using collision theory.",
                marks: 3,
                markScheme: [
                    "Particles gain greater average kinetic energy.",
                    "They collide more frequently and a greater proportion of collisions have energy equal to or greater than the activation energy.",
                    "The number of successful collisions per unit time increases."
                ]
            },
            {
                question: "Define activation energy.",
                marks: 2,
                markScheme: [
                    "Activation energy is the minimum energy.",
                    "It is the energy required for a collision to result in a reaction."
                ]
            }
        ],

        "The Periodic Table": [
            {
                question: "Explain how atomic radius changes across Period 3 from sodium to chlorine.",
                marks: 2,
                markScheme: [
                    "Atomic radius decreases across the period.",
                    "Nuclear charge increases while shielding remains approximately constant, increasing attraction between the nucleus and outer electrons."
                ]
            },
            {
                question: "Explain why the first ionisation energy generally increases across a period.",
                marks: 2,
                markScheme: [
                    "Nuclear charge increases across the period.",
                    "The outer electron is attracted more strongly to the nucleus, so more energy is required to remove it."
                ]
            }
        ],

        "Group 2": [
            {
                question: "Describe the trend in reactivity of Group 2 elements down the group.",
                marks: 2,
                markScheme: [
                    "Reactivity increases down the group.",
                    "The outer electrons are further from the nucleus and more shielded, so they are removed more easily."
                ]
            },
            {
                question: "Write an equation for the reaction of calcium with water.",
                marks: 2,
                markScheme: [
                    "Calcium reacts with water to form calcium hydroxide and hydrogen.",
                    "Ca + 2H₂O → Ca(OH)₂ + H₂."
                ]
            }
        ],

        "Chemistry of Transition Elements": [
            {
                question: "State two characteristic properties of transition elements.",
                marks: 2,
                markScheme: [
                    "They have variable oxidation states.",
                    "They form coloured ions or compounds."
                ]
            },
            {
                question: "Explain why transition elements are often used as catalysts.",
                marks: 2,
                markScheme: [
                    "They can provide an alternative reaction pathway.",
                    "They can change oxidation state or form intermediate complexes during the reaction."
                ]
            }
        ],

        "An Introduction to Organic Chemistry": [
            {
                question: "Define a homologous series.",
                marks: 3,
                markScheme: [
                    "A family of organic compounds with the same functional group.",
                    "Members have the same general formula and similar chemical properties.",
                    "Successive members differ by a CH₂ unit."
                ]
            },
            {
                question: "Explain the difference between structural isomers and stereoisomers.",
                marks: 2,
                markScheme: [
                    "Structural isomers have the same molecular formula but different structural formulae.",
                    "Stereoisomers have the same structural formula but different arrangements of atoms in space."
                ]
            }
        ],

        "Hydrocarbons": [
            {
                question: "Describe the reaction of an alkane with chlorine in the presence of ultraviolet light.",
                marks: 2,
                markScheme: [
                    "A substitution reaction occurs.",
                    "A hydrogen atom is replaced by a chlorine atom."
                ]
            },
            {
                question: "State the reagent and observation for testing an alkene using bromine water.",
                marks: 2,
                markScheme: [
                    "Add bromine water.",
                    "The orange or brown colour is decolourised."
                ]
            }
        ],

        "Halogen Compounds": [
            {
                question: "Describe the reaction of a halogenoalkane with aqueous hydroxide ions.",
                marks: 2,
                markScheme: [
                    "A nucleophilic substitution reaction occurs.",
                    "The halogen atom is replaced by an OH group, forming an alcohol."
                ]
            },
            {
                question: "Explain why the rate of hydrolysis generally increases from chloroalkanes to iodoalkanes.",
                marks: 2,
                markScheme: [
                    "The carbon-halogen bond becomes weaker down the group.",
                    "The C–I bond breaks more easily than the C–Cl bond."
                ]
            }
        ],

        "Hydroxy Compounds": [
            {
                question: "State the functional group present in alcohols.",
                marks: 1,
                markScheme: [
                    "The hydroxyl group, –OH."
                ]
            },
            {
                question: "Describe the oxidation of a primary alcohol under suitable conditions.",
                marks: 2,
                markScheme: [
                    "A primary alcohol can be oxidised to an aldehyde using controlled oxidation conditions.",
                    "Further oxidation produces a carboxylic acid."
                ]
            }
        ],

        "Carbonyl Compounds": [
            {
                question: "State the functional group present in aldehydes and ketones.",
                marks: 1,
                markScheme: [
                    "The carbonyl group, C=O."
                ]
            },
            {
                question: "Describe a chemical test that distinguishes an aldehyde from a ketone.",
                marks: 2,
                markScheme: [
                    "Use Tollens' reagent and warm gently.",
                    "An aldehyde gives a silver mirror; a ketone gives no reaction."
                ]
            }
        ],

        "Carboxylic Acids": [
            {
                question: "State the functional group present in carboxylic acids.",
                marks: 1,
                markScheme: [
                    "The carboxyl group, –COOH."
                ]
            },
            {
                question: "Write an equation for the reaction of ethanoic acid with sodium carbonate.",
                marks: 2,
                markScheme: [
                    "Ethanoic acid reacts with sodium carbonate to form sodium ethanoate, water and carbon dioxide.",
                    "2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂."
                ]
            }
        ],

        "Nitrogen Compounds": [
            {
                question: "State the functional group present in primary amines.",
                marks: 1,
                markScheme: [
                    "The –NH₂ group."
                ]
            },
            {
                question: "Explain why amines can act as bases.",
                marks: 2,
                markScheme: [
                    "The nitrogen atom has a lone pair of electrons.",
                    "This lone pair can accept a proton, H⁺."
                ]
            }
        ],

        "Polymerisation": [
            {
                question: "Describe addition polymerisation.",
                marks: 2,
                markScheme: [
                    "Many unsaturated monomers join together.",
                    "The C=C double bonds open to form a polymer chain, with no small molecule eliminated."
                ]
            },
            {
                question: "Explain the difference between addition and condensation polymerisation.",
                marks: 2,
                markScheme: [
                    "Addition polymerisation uses unsaturated monomers and produces only the polymer.",
                    "Condensation polymerisation involves monomers with two functional groups and eliminates a small molecule."
                ]
            }
        ],

        "Analytical Techniques": [
            {
                question: "Explain how mass spectrometry can be used to determine the relative molecular mass of a compound.",
                marks: 2,
                markScheme: [
                    "The molecular ion peak represents the molecular ion.",
                    "Its m/z value gives the relative molecular mass when the ion has a single positive charge."
                ]
            },
            {
                question: "State what information infrared spectroscopy can provide about an organic compound.",
                marks: 2,
                markScheme: [
                    "It can identify functional groups present in a molecule.",
                    "Absorption peaks occur at characteristic wavenumbers due to bond vibrations."
                ]
            }
        ]
    },

    "Biology": {

        "Cell Structure": [
            {
                question: "Describe the structure and function of the nucleus.",
                marks: 3,
                markScheme: [
                    "The nucleus is surrounded by a double membrane called the nuclear envelope.",
                    "It contains DNA organised into chromosomes.",
                    "It controls cell activities by regulating gene expression."
                ]
            },
            {
                question: "State two differences between prokaryotic and eukaryotic cells.",
                marks: 2,
                markScheme: [
                    "Prokaryotic cells do not have a membrane-bound nucleus; eukaryotic cells do.",
                    "Prokaryotic cells lack membrane-bound organelles; eukaryotic cells contain them."
                ]
            }
        ],

        "Biological Molecules": [
            {
                question: "Describe the formation of a peptide bond.",
                marks: 2,
                markScheme: [
                    "A condensation reaction occurs between two amino acids.",
                    "A peptide bond forms and a molecule of water is released."
                ]
            },
            {
                question: "Explain why starch is suitable as an energy storage molecule in plants.",
                marks: 2,
                markScheme: [
                    "It is insoluble and does not affect water potential.",
                    "It can be hydrolysed to glucose when energy is needed."
                ]
            }
        ],

        "Enzymes": [
            {
                question: "Explain how an enzyme acts as a biological catalyst.",
                marks: 2,
                markScheme: [
                    "It provides an alternative reaction pathway with a lower activation energy.",
                    "It is not used up during the reaction."
                ]
            },
            {
                question: "Explain why an enzyme has an optimum temperature.",
                marks: 3,
                markScheme: [
                    "Increasing temperature increases kinetic energy and collision frequency.",
                    "The rate increases until the optimum temperature is reached.",
                    "Above the optimum, bonds maintaining the enzyme's structure are disrupted and the active site changes shape."
                ]
            }
        ],

        "Cell Membranes and Transport": [
            {
                question: "Describe the fluid mosaic model of the cell-surface membrane.",
                marks: 3,
                markScheme: [
                    "The membrane consists of a phospholipid bilayer.",
                    "Proteins are embedded within or associated with the bilayer.",
                    "The components can move laterally, giving the membrane fluidity."
                ]
            },
            {
                question: "Explain the difference between diffusion and active transport.",
                marks: 2,
                markScheme: [
                    "Diffusion is the net movement of particles down a concentration gradient.",
                    "Active transport moves substances against a concentration gradient using energy and transport proteins."
                ]
            }
        ],

        "The Mitotic Cell Cycle": [
            {
                question: "Describe the events that occur during interphase.",
                marks: 3,
                markScheme: [
                    "The cell grows and increases the number of organelles.",
                    "DNA replicates.",
                    "Proteins and other materials needed for cell division are synthesised."
                ]
            },
            {
                question: "State the importance of mitosis in multicellular organisms.",
                marks: 2,
                markScheme: [
                    "It allows growth and replacement of damaged or worn-out cells.",
                    "It produces genetically identical daughter cells with the same chromosome number."
                ]
            }
        ],

        "Nucleic Acids and Protein Synthesis": [
            {
                question: "Describe the structure of a DNA molecule.",
                marks: 3,
                markScheme: [
                    "DNA consists of two polynucleotide strands forming a double helix.",
                    "The strands are held together by hydrogen bonds between complementary bases.",
                    "A pairs with T, and C pairs with G."
                ]
            },
            {
                question: "Describe the role of mRNA in protein synthesis.",
                marks: 2,
                markScheme: [
                    "mRNA carries a copy of the genetic code from DNA to a ribosome.",
                    "Its codons determine the sequence of amino acids in a polypeptide."
                ]
            }
        ],

        "Transport in Plants": [
            {
                question: "Explain how water enters root hair cells from the soil.",
                marks: 2,
                markScheme: [
                    "Water enters by osmosis.",
                    "It moves from a higher water potential in the soil to a lower water potential in the root hair cell through a partially permeable membrane."
                ]
            },
            {
                question: "Explain how transpiration produces a flow of water through the xylem.",
                marks: 3,
                markScheme: [
                    "Water evaporates from mesophyll cell surfaces and diffuses out through stomata.",
                    "This lowers water potential in the leaves and creates tension in the xylem.",
                    "Cohesion between water molecules maintains a continuous column of water pulled upwards."
                ]
            }
        ],

        "Transport in Mammals": [
            {
                question: "Describe the structure of a red blood cell and explain how it is adapted for oxygen transport.",
                marks: 3,
                markScheme: [
                    "It has a biconcave shape, giving a large surface area to volume ratio.",
                    "It contains haemoglobin, which binds to oxygen.",
                    "It has no nucleus, providing more space for haemoglobin."
                ]
            },
            {
                question: "Explain the difference between arteries and veins.",
                marks: 2,
                markScheme: [
                    "Arteries carry blood away from the heart and have thick muscular, elastic walls.",
                    "Veins carry blood towards the heart and contain valves to prevent backflow."
                ]
            }
        ],

        "Gas Exchange": [
            {
                question: "Describe three features of the alveoli that make gas exchange efficient.",
                marks: 3,
                markScheme: [
                    "A large surface area.",
                    "A thin wall, giving a short diffusion distance.",
                    "A rich blood supply and ventilation maintain steep concentration gradients."
                ]
            },
            {
                question: "Explain how oxygen moves from the alveoli into the blood.",
                marks: 2,
                markScheme: [
                    "Oxygen diffuses across the alveolar and capillary walls.",
                    "It moves down its partial pressure gradient into the blood."
                ]
            }
        ],

        "Infectious Diseases": [
            {
                question: "Define a pathogen and give two examples.",
                marks: 2,
                markScheme: [
                    "A pathogen is a disease-causing organism or agent.",
                    "Examples include bacteria, viruses, fungi or protoctists."
                ]
            },
            {
                question: "Explain how a bacterial infection can cause disease symptoms.",
                marks: 2,
                markScheme: [
                    "Bacteria may damage host cells or tissues.",
                    "Some bacteria release toxins that disrupt normal body functions."
                ]
            }
        ],

        "Immunity": [
            {
                question: "Explain the role of phagocytes in the immune response.",
                marks: 2,
                markScheme: [
                    "Phagocytes recognise and engulf pathogens by phagocytosis.",
                    "They digest pathogens using enzymes in lysosomes."
                ]
            },
            {
                question: "Explain how vaccination can provide immunity against a pathogen.",
                marks: 3,
                markScheme: [
                    "A vaccine introduces antigens from a pathogen.",
                    "Specific lymphocytes are activated and produce antibodies.",
                    "Memory cells remain and produce a faster, stronger response on later exposure."
                ]
            }
        ],

        "Energy and Respiration": [
            {
                question: "State the site of glycolysis and describe its main products.",
                marks: 3,
                markScheme: [
                    "Glycolysis occurs in the cytoplasm.",
                    "One glucose molecule is converted into two pyruvate molecules.",
                    "A net gain of two ATP and reduced NAD are produced."
                ]
            },
            {
                question: "Explain why oxygen is needed for aerobic respiration.",
                marks: 2,
                markScheme: [
                    "Oxygen acts as the final electron acceptor in the electron transport chain.",
                    "It combines with electrons and protons to form water, allowing electron transport and oxidative phosphorylation to continue."
                ]
            }
        ],

        "Photosynthesis": [
            {
                question: "State the role of chlorophyll in photosynthesis.",
                marks: 2,
                markScheme: [
                    "Chlorophyll absorbs light energy.",
                    "The absorbed energy is used to drive the light-dependent reactions."
                ]
            },
            {
                question: "Describe the role of carbon dioxide in the Calvin cycle.",
                marks: 2,
                markScheme: [
                    "Carbon dioxide is fixed by combining with ribulose bisphosphate (RuBP).",
                    "The reaction is catalysed by rubisco, producing glycerate 3-phosphate (GP)."
                ]
            }
        ],

        "Homeostasis": [
            {
                question: "Define homeostasis.",
                marks: 2,
                markScheme: [
                    "Homeostasis is the maintenance of a constant internal environment.",
                    "It occurs within narrow limits despite changes in the external or internal environment."
                ]
            },
            {
                question: "Explain the role of negative feedback in homeostasis.",
                marks: 2,
                markScheme: [
                    "A change away from the normal level is detected by receptors.",
                    "Effectors produce a response that reverses the change and returns the condition towards its normal level."
                ]
            }
        ],

        "Control and Coordination": [
            {
                question: "Describe the pathway of a nervous impulse in a simple reflex arc.",
                marks: 3,
                markScheme: [
                    "A receptor detects a stimulus and generates an impulse.",
                    "The impulse travels along a sensory neurone to the central nervous system, often through a relay neurone.",
                    "A motor neurone carries the impulse to an effector, producing a response."
                ]
            },
            {
                question: "Explain how a synapse ensures that an impulse travels in one direction.",
                marks: 2,
                markScheme: [
                    "Neurotransmitter is released from vesicles in the presynaptic neurone.",
                    "Receptors for the neurotransmitter are located on the postsynaptic membrane."
                ]
            }
        ],

        "Inheritance": [
            {
                question: "Explain the difference between a genotype and a phenotype.",
                marks: 2,
                markScheme: [
                    "Genotype is the alleles an organism possesses.",
                    "Phenotype is the observable characteristics resulting from genotype and environmental influences."
                ]
            },
            {
                question: "In a cross between two heterozygous individuals (Aa × Aa), state the expected genotypic and phenotypic ratios assuming complete dominance.",
                marks: 2,
                markScheme: [
                    "Genotypic ratio = 1 AA : 2 Aa : 1 aa.",
                    "Phenotypic ratio = 3 dominant : 1 recessive."
                ]
            }
        ]
    },

    "Accounting": {

        "The Accounting System": [
            {
                question: "Explain the duality concept in accounting.",
                marks: 2,
                markScheme: [
                    "Every transaction has two aspects.",
                    "The accounting equation remains balanced because each transaction affects at least two accounts."
                ]
            },
            {
                question: "State the accounting equation and explain the meaning of each element.",
                marks: 3,
                markScheme: [
                    "Assets = Capital + Liabilities.",
                    "Assets are resources controlled by a business.",
                    "Capital represents the owner's interest and liabilities are amounts owed to external parties."
                ]
            }
        ],

        "Recording Financial Information": [
            {
                question: "Explain the purpose of a trial balance.",
                marks: 2,
                markScheme: [
                    "It checks the arithmetical accuracy of ledger balances.",
                    "It checks whether total debit balances equal total credit balances."
                ]
            },
            {
                question: "A business purchases goods for cash worth $800. State the double-entry required.",
                marks: 2,
                markScheme: [
                    "Debit purchases account $800.",
                    "Credit cash account $800."
                ]
            }
        ],

        "Verification of Accounting Records": [
            {
                question: "Explain the purpose of a bank reconciliation statement.",
                marks: 2,
                markScheme: [
                    "It explains differences between the cash book balance and bank statement balance.",
                    "It helps identify errors and timing differences."
                ]
            },
            {
                question: "State two reasons why the bank statement balance may differ from the cash book balance.",
                marks: 2,
                markScheme: [
                    "Unpresented cheques.",
                    "Deposits not yet credited by the bank."
                ]
            }
        ],

        "Preparation of Financial Statements": [
            {
                question: "Explain the purpose of an income statement.",
                marks: 2,
                markScheme: [
                    "It calculates the profit or loss of a business.",
                    "It covers a particular accounting period."
                ]
            },
            {
                question: "A business has revenue of $50,000 and cost of sales of $30,000. Calculate its gross profit.",
                marks: 2,
                markScheme: [
                    "Gross profit = Revenue − Cost of sales.",
                    "Gross profit = $50,000 − $30,000 = $20,000."
                ]
            }
        ],

        "Adjustments to Financial Statements": [
            {
                question: "Explain the accruals concept.",
                marks: 2,
                markScheme: [
                    "Income and expenses are recorded in the period to which they relate.",
                    "They are recorded regardless of when cash is received or paid."
                ]
            },
            {
                question: "A business pays $12,000 for insurance covering 12 months. At the year end, three months remain unpaid for in the following accounting period. Calculate the insurance expense for the current year.",
                marks: 2,
                markScheme: [
                    "Monthly insurance expense = $12,000 / 12 = $1,000.",
                    "Current-year expense = 9 × $1,000 = $9,000."
                ]
            }
        ],

        "Accounting for Partnerships": [
            {
                question: "State two features of a partnership.",
                marks: 2,
                markScheme: [
                    "It is owned by two or more people.",
                    "Partners contribute capital and share profits or losses according to their agreement."
                ]
            },
            {
                question: "Two partners share profits in the ratio 3:2. The partnership earns a profit of $25,000. Calculate each partner's share.",
                marks: 2,
                markScheme: [
                    "Total ratio = 3 + 2 = 5.",
                    "First partner = $15,000; second partner = $10,000."
                ]
            }
        ],

        "Analysis and Interpretation": [
            {
                question: "Define the current ratio and state what it measures.",
                marks: 2,
                markScheme: [
                    "Current ratio = Current assets / Current liabilities.",
                    "It measures the ability of a business to meet its short-term liabilities."
                ]
            },
            {
                question: "A business has current assets of $60,000 and current liabilities of $30,000. Calculate its current ratio.",
                marks: 2,
                markScheme: [
                    "Current ratio = 60,000 / 30,000.",
                    "Current ratio = 2:1."
                ]
            }
        ]
    },

    "Economics": {

        "Basic Economic Ideas": [
            {
                question: "Define the economic problem of scarcity.",
                marks: 2,
                markScheme: [
                    "Resources are limited.",
                    "Human wants are unlimited, so choices must be made."
                ]
            },
            {
                question: "Explain the meaning of opportunity cost.",
                marks: 2,
                markScheme: [
                    "Opportunity cost is the next best alternative forgone.",
                    "It is the benefit sacrificed when a choice is made."
                ]
            }
        ],

        "Resource Allocation": [
            {
                question: "Explain the role of the price mechanism in allocating resources.",
                marks: 3,
                markScheme: [
                    "Prices communicate information about demand and supply.",
                    "Rising prices encourage producers to supply more and consumers to demand less.",
                    "Resources move towards goods and services with higher demand and profitability."
                ]
            },
            {
                question: "Explain how an increase in demand affects equilibrium price and quantity, assuming supply is unchanged.",
                marks: 2,
                markScheme: [
                    "The demand curve shifts to the right.",
                    "Equilibrium price and quantity both increase."
                ]
            }
        ],

        "Microeconomic Decision Makers": [
            {
                question: "Explain two factors that may influence consumer demand.",
                marks: 2,
                markScheme: [
                    "Consumer income can affect purchasing power and demand.",
                    "The prices of substitutes or complements can affect demand."
                ]
            },
            {
                question: "Explain why a firm may experience economies of scale as it expands.",
                marks: 3,
                markScheme: [
                    "Its average cost of production may fall as output increases.",
                    "It may benefit from bulk buying, specialisation or spreading fixed costs.",
                    "These advantages reduce average production costs."
                ]
            }
        ],

        "The Price System": [
            {
                question: "Distinguish between a movement along a demand curve and a shift of the demand curve.",
                marks: 2,
                markScheme: [
                    "A movement along the curve is caused by a change in the product's own price.",
                    "A shift is caused by a change in a non-price determinant of demand."
                ]
            },
            {
                question: "Explain the effect of an increase in supply on equilibrium price and quantity, assuming demand is unchanged.",
                marks: 2,
                markScheme: [
                    "The supply curve shifts to the right.",
                    "Equilibrium price falls and equilibrium quantity increases."
                ]
            }
        ],

        "Government Intervention": [
            {
                question: "Explain how an indirect tax can reduce consumption of a demerit good.",
                marks: 3,
                markScheme: [
                    "An indirect tax increases producers' costs.",
                    "The supply curve shifts to the left, increasing the market price.",
                    "The higher price reduces quantity demanded."
                ]
            },
            {
                question: "Explain one possible disadvantage of a maximum price set below the equilibrium price.",
                marks: 2,
                markScheme: [
                    "It may create excess demand or a shortage.",
                    "Consumers may be unable to obtain the good at the controlled price."
                ]
            }
        ],

        "The Macroeconomy": [
            {
                question: "Define gross domestic product (GDP).",
                marks: 2,
                markScheme: [
                    "GDP is the total value of final goods and services produced.",
                    "It is produced within a country's borders over a given period."
                ]
            },
            {
                question: "Explain two possible consequences of rising unemployment in an economy.",
                marks: 2,
                markScheme: [
                    "Household incomes and living standards may fall.",
                    "Government spending on welfare may increase while tax revenue decreases."
                ]
            }
        ],

        "Government Macroeconomic Policies": [
            {
                question: "Explain how expansionary fiscal policy can increase aggregate demand.",
                marks: 3,
                markScheme: [
                    "The government increases spending or reduces taxation.",
                    "Higher government spending directly increases aggregate demand, while lower taxes can increase disposable income.",
                    "Consumption and aggregate demand may therefore increase."
                ]
            },
            {
                question: "Explain how an increase in interest rates may reduce inflation.",
                marks: 2,
                markScheme: [
                    "Higher interest rates increase the cost of borrowing and encourage saving.",
                    "Consumption and investment may fall, reducing aggregate demand and demand-pull inflation."
                ]
            }
        ]
    },

    "Business": {

        "Business and Its Environment": [
            {
                question: "Explain the difference between internal and external stakeholders.",
                marks: 2,
                markScheme: [
                    "Internal stakeholders are individuals or groups within the business, such as employees and managers.",
                    "External stakeholders are outside the business, such as customers, suppliers and the government."
                ]
            },
            {
                question: "Explain two possible benefits of a business setting clear objectives.",
                marks: 2,
                markScheme: [
                    "Objectives provide direction for decision-making.",
                    "They allow business performance to be measured against targets."
                ]
            }
        ],

        "Human Resource Management": [
            {
                question: "Explain the difference between recruitment and selection.",
                marks: 2,
                markScheme: [
                    "Recruitment is the process of attracting suitable applicants for a vacancy.",
                    "Selection is choosing the most suitable applicant from those who applied."
                ]
            },
            {
                question: "Explain two benefits of employee training.",
                marks: 2,
                markScheme: [
                    "It improves employees' skills and knowledge.",
                    "It may increase productivity and reduce errors."
                ]
            }
        ],

        "Marketing": [
            {
                question: "Explain the meaning of market segmentation.",
                marks: 2,
                markScheme: [
                    "Market segmentation divides a market into groups of consumers.",
                    "The groups have similar characteristics, needs or buying behaviour."
                ]
            },
            {
                question: "Explain two benefits of market research to a business.",
                marks: 2,
                markScheme: [
                    "It helps identify customer needs and preferences.",
                    "It reduces uncertainty when making marketing decisions."
                ]
            }
        ],

        "Operations Management": [
            {
                question: "Explain the difference between job production and batch production.",
                marks: 2,
                markScheme: [
                    "Job production involves making individual products to specific customer requirements.",
                    "Batch production involves producing a group of identical products together."
                ]
            },
            {
                question: "Explain two benefits of quality control.",
                marks: 2,
                markScheme: [
                    "It helps identify defective products before they reach customers.",
                    "It can improve customer satisfaction and protect the business's reputation."
                ]
            }
        ],

        "Finance and Accounting": [
            {
                question: "Explain the difference between fixed costs and variable costs.",
                marks: 2,
                markScheme: [
                    "Fixed costs do not change directly with output in the short run.",
                    "Variable costs change as the level of output changes."
                ]
            },
            {
                question: "A business sells 500 units at $20 each. Its total variable cost is $6,000 and fixed costs are $2,000. Calculate its total profit.",
                marks: 3,
                markScheme: [
                    "Revenue = 500 × $20 = $10,000.",
                    "Total costs = $6,000 + $2,000 = $8,000.",
                    "Profit = $10,000 − $8,000 = $2,000."
                ]
            }
        ],

        "External Influences": [
            {
                question: "Explain how an increase in interest rates may affect a business.",
                marks: 2,
                markScheme: [
                    "Borrowing becomes more expensive.",
                    "The business may reduce investment or face higher finance costs."
                ]
            },
            {
                question: "Explain two ways in which changes in government legislation can affect a business.",
                marks: 2,
                markScheme: [
                    "New employment laws may increase labour costs or change working practices.",
                    "Environmental regulations may require investment in cleaner production methods."
                ]
            }
        ]
    },

    "Mathematics": {

        "Quadratics": [
            {
                question: "Solve the quadratic equation x² − 5x + 6 = 0.",








                marks: 2,
                markScheme: [
                    "Factorise: (x − 2)(x − 3) = 0.",
                    "x = 2 or x = 3."
                ]
            },
            {
                question: "Find the minimum value of y = x² − 6x + 11 by completing the square.",
                marks: 3,
                markScheme: [
                    "Complete the square: y = (x − 3)² + 2.",
                    "The minimum occurs when (x − 3)² = 0.",
                    "Minimum value of y = 2."
                ]
            }
        ],

        "Functions": [
            {
                question: "Given f(x) = 2x + 3, find f(4) and state the inverse function f⁻¹(x).",
                marks: 3,
                markScheme: [
                    "f(4) = 2(4) + 3 = 11.",
                    "Let y = 2x + 3 and rearrange to make x the subject.",
                    "f⁻¹(x) = (x − 3) / 2."
                ]
            },
            {
                question: "Given f(x) = x² + 1, state why f does not have an inverse function over all real numbers.",
                marks: 2,
                markScheme: [
                    "Different inputs can produce the same output.",
                    "It is not one-to-one over all real numbers, so its inverse is not a function."
                ]
            }
        ],

        "Coordinate Geometry": [
            {
                question: "Find the gradient of the straight line passing through (2, 3) and (6, 11).",
                marks: 2,
                markScheme: [
                    "Gradient = (y₂ − y₁) / (x₂ − x₁).",
                    "Gradient = (11 − 3) / (6 − 2) = 2."
                ]
            },
            {
                question: "Find the equation of the straight line with gradient 3 passing through (2, 5).",
                marks: 2,
                markScheme: [
                    "Use y − y₁ = m(x − x₁).",
                    "y − 5 = 3(x − 2), so y = 3x − 1."
                ]
            }
        ],

        "Circular Measure": [
            {
                question: "Convert 150° into radians.",
                marks: 2,
                markScheme: [
                    "Use radians = degrees × π / 180.",
                    "150 × π / 180 = 5π / 6 radians."
                ]
            },
            {
                question: "A sector has radius 6 cm and angle 1.2 radians. Calculate its arc length.",
                marks: 2,
                markScheme: [
                    "Use s = rθ.",
                    "s = 6 × 1.2 = 7.2 cm."
                ]
            }
        ],

        "Trigonometry": [
            {
                question: "Solve 2sin x = 1 for 0° ≤ x ≤ 360°.",
                marks: 3,
                markScheme: [
                    "sin x = 0.5.",
                    "Reference angle = 30°.",
                    "x = 30° or 150°."
                ]
            },
            {
                question: "State the identity connecting sin²x and cos²x.",
                marks: 1,
                markScheme: [
                    "sin²x + cos²x = 1."
                ]
            }
        ],

        "Series": [
            {
                question: "Find the 10th term of the arithmetic sequence 3, 7, 11, 15, ...",
                marks: 2,
                markScheme: [
                    "First term a = 3 and common difference d = 4.",
                    "u₁₀ = a + 9d = 3 + 36 = 39."
                ]
            },
            {
                question: "Find the sum of the first 8 terms of the geometric series 2 + 6 + 18 + ...",
                marks: 3,
                markScheme: [
                    "First term a = 2 and common ratio r = 3.",
                    "Use Sₙ = a(rⁿ − 1) / (r − 1).",
                    "S₈ = 2(3⁸ − 1) / 2 = 6560."
                ]
            }
        ],

        "Differentiation": [
            {
                question: "Differentiate y = 5x³ − 4x² + 7x − 2 with respect to x.",
                marks: 2,
                markScheme: [
                    "Apply the power rule to each term.",
                    "dy/dx = 15x² − 8x + 7."
                ]
            },
            {
                question: "Find the stationary points of y = x² − 4x + 3.",
                marks: 3,
                markScheme: [
                    "dy/dx = 2x − 4.",
                    "Set dy/dx = 0: 2x − 4 = 0, so x = 2.",
                    "y = 2² − 4(2) + 3 = −1. Stationary point is (2, −1)."
                ]
            }
        ],

        "Integration": [
            {
                question: "Integrate 6x² − 4x + 3 with respect to x.",
                marks: 2,
                markScheme: [
                    "Apply the reverse power rule.",
                    "∫(6x² − 4x + 3) dx = 2x³ − 2x² + 3x + C."
                ]
            },
            {
                question: "Find the area under the curve y = 2x between x = 0 and x = 3.",
                marks: 3,
                markScheme: [
                    "Area = ∫₀³ 2x dx.",
                    "Integrate to obtain [x²]₀³.",
                    "Area = 9 square units."
                ]
            }
        ],

        "Probability": [
            {
                question: "Two fair six-sided dice are rolled. Find the probability that their scores add up to 7.",
                marks: 2,
                markScheme: [
                    "There are 36 equally likely outcomes.",
                    "Six outcomes give a total of 7, so probability = 6/36 = 1/6."
                ]
            },
            {
                question: "Events A and B are independent. If P(A) = 0.4 and P(B) = 0.5, calculate P(A and B).",
                marks: 2,
                markScheme: [
                    "For independent events, P(A and B) = P(A) × P(B).",
                    "P(A and B) = 0.4 × 0.5 = 0.2."
                ]
            }
        ],

        "Statistical Distributions": [
            {
                question: "State two conditions required for a binomial distribution.",
                marks: 2,
                markScheme: [
                    "There is a fixed number of independent trials.",
                    "Each trial has two possible outcomes and a constant probability of success."
                ]
            },
            {
                question: "A random variable X follows a binomial distribution with n = 5 and p = 0.2. Calculate P(X = 1).",
                marks: 3,
                markScheme: [
                    "Use P(X = r) = ⁿCᵣ pʳ(1 − p)ⁿ⁻ʳ.",
                    "P(X = 1) = ⁵C₁(0.2)(0.8)⁴.",
                    "P(X = 1) = 5 × 0.2 × 0.4096 = 0.4096."
                ]
            }
        ]

    }
};

const igcseTopicalQuestions = {
    "Physics": {
        "Motion, Speed and Acceleration": [
            {
                question: "A car travels 150 m in 10 s. Calculate its average speed.",
                marks: 2,
                markScheme: ["Speed = distance / time.", "Speed = 150 / 10 = 15 m/s."]
            },
            {
                question: "Explain the difference between speed and velocity.",
                marks: 2,
                markScheme: ["Speed is distance travelled per unit time.", "Velocity is displacement per unit time and includes direction."]
            }
        ],
        "Forces and Momentum": [
            {
                question: "A resultant force of 20 N acts on a 5 kg object. Calculate its acceleration.",
                marks: 2,
                markScheme: ["Use F = ma.", "a = 20 / 5 = 4 m/s²."]
            },
            {
                question: "State Newton's third law of motion.",
                marks: 2,
                markScheme: ["When two objects interact, they exert forces on each other.", "The forces are equal in magnitude and opposite in direction."]
            }
        ],
        "Energy, Work and Power": [
            {
                question: "A force of 50 N moves an object 4 m in the direction of the force. Calculate the work done.",
                marks: 2,
                markScheme: ["Work done = force × distance.", "Work done = 50 × 4 = 200 J."]
            },
            {
                question: "State the principle of conservation of energy.",
                marks: 2,
                markScheme: ["Energy cannot be created or destroyed.", "It can only be transferred from one form to another."]
            }
        ],
        "Thermal Physics": [
            {
                question: "Explain why a metal spoon becomes hot when placed in hot water.",
                marks: 2,
                markScheme: ["Energy is transferred through the metal by conduction.", "Free electrons and vibrating particles transfer energy."]
            },
            {
                question: "Describe what happens to particles when a substance melts.",
                marks: 2,
                markScheme: ["Particles gain energy.", "They leave their fixed positions and can move past one another."]
            }
        ],
        "Properties of Waves": [
            {
                question: "A wave has a frequency of 5 Hz and a wavelength of 2 m. Calculate its speed.",
                marks: 2,
                markScheme: ["Wave speed = frequency × wavelength.", "Speed = 5 × 2 = 10 m/s."]
            },
            {
                question: "State the difference between transverse and longitudinal waves.",
                marks: 2,
                markScheme: ["Transverse vibrations are perpendicular to the direction of travel.", "Longitudinal vibrations are parallel to the direction of travel."]
            }
        ],
        "Light": [
            {
                question: "State the law of reflection.",
                marks: 2,
                markScheme: ["The angle of incidence equals the angle of reflection.", "The incident ray, reflected ray and normal lie in the same plane."]
            },
            {
                question: "Explain why light changes direction when it passes from air into glass.",
                marks: 2,
                markScheme: ["Light changes speed when it enters glass.", "The change in speed causes refraction."]
            }
        ],
        "Sound": [
            {
                question: "Explain why sound cannot travel through a vacuum.",
                marks: 2,
                markScheme: ["Sound is a mechanical wave.", "It requires particles to vibrate and transfer energy."]
            },
            {
                question: "State the approximate frequency range of human hearing.",
                marks: 1,
                markScheme: ["Approximately 20 Hz to 20 000 Hz."]
            }
        ],
        "Electricity": [
            {
                question: "A 12 V battery is connected to a 4 Ω resistor. Calculate the current.",
                marks: 2,
                markScheme: ["Use V = IR.", "I = 12 / 4 = 3 A."]
            },
            {
                question: "State the difference between series and parallel circuits.",
                marks: 2,
                markScheme: ["A series circuit has one path for current.", "A parallel circuit has separate branches."]
            }
        ],
        "Magnetism": [
            {
                question: "Describe the magnetic field pattern around a bar magnet.",
                marks: 2,
                markScheme: ["Field lines emerge from the north pole and enter the south pole.", "Field lines are closer together where the magnetic field is stronger."]
            },
            {
                question: "Name two materials that can be attracted by a magnet.",
                marks: 2,
                markScheme: ["Iron.", "Nickel or cobalt."]
            }
        ],
        "Electromagnetism": [
            {
                question: "State two ways to increase the strength of an electromagnet.",
                marks: 2,
                markScheme: ["Increase the current through the coil.", "Increase the number of turns in the coil."]
            },
            {
                question: "Describe what happens when a current-carrying wire is placed in a magnetic field.",
                marks: 2,
                markScheme: ["A force acts on the wire.", "The direction depends on the current and magnetic field directions."]
            }
        ],
        "Atomic Physics": [
            {
                question: "State the relative charge and relative mass of a proton, neutron and electron.",
                marks: 3,
                markScheme: ["Proton: charge +1, mass 1.", "Neutron: charge 0, mass 1.", "Electron: charge -1, mass approximately 1/1836."]
            },
            {
                question: "Explain what is meant by the half-life of a radioactive isotope.",
                marks: 2,
                markScheme: ["The time taken for half the unstable nuclei in a sample to decay.", "It is also the time taken for activity or count rate to halve."]
            }
        ],
        "Space Physics": [
            {
                question: "State the force that keeps planets in orbit around the Sun.",
                marks: 1,
                markScheme: ["Gravitational force."]
            },
            {
                question: "Explain why planets closer to the Sun have shorter orbital periods.",
                marks: 2,
                markScheme: ["They have smaller orbital paths.", "They travel at higher orbital speeds due to the stronger gravitational field."]
            }
        ]
    },

    "Chemistry": {
        "States of Matter": [
            {
                question: "Describe the arrangement and movement of particles in a gas.",
                marks: 2,
                markScheme: ["Particles are far apart and randomly arranged.", "They move rapidly in all directions."]
            },
            {
                question: "Explain why a gas can be compressed easily but a liquid cannot.",
                marks: 2,
                markScheme: ["Gas particles have large spaces between them.", "Liquid particles are close together with very little space between them."]
            }
        ],
        "Atoms, Elements and Compounds": [
            {
                question: "Define an isotope.",
                marks: 2,
                markScheme: ["Atoms of the same element.", "They have the same number of protons but different numbers of neutrons."]
            },
            {
                question: "State the relative charges of a proton, neutron and electron.",
                marks: 3,
                markScheme: ["Proton: +1.", "Neutron: 0.", "Electron: -1."]
            }
        ],
        "Stoichiometry": [
            {
                question: "Calculate the relative formula mass of CaCO₃. (Ar: Ca = 40, C = 12, O = 16)",
                marks: 2,
                markScheme: ["Mr = 40 + 12 + (3 × 16).", "Mr = 100."]
            },
            {
                question: "Calculate the number of moles in 9 g of water. (Mr of water = 18)",
                marks: 2,
                markScheme: ["Moles = mass / Mr.", "Moles = 9 / 18 = 0.5 mol."]
            }
        ],
        "Electrochemistry": [
            {
                question: "Explain why solid ionic compounds do not conduct electricity but molten ionic compounds do.",
                marks: 2,
                markScheme: ["In solids, ions are fixed in position and cannot move.", "When molten, ions are free to move and carry charge."]
            },
            {
                question: "State what happens at the cathode during electrolysis.",
                marks: 2,
                markScheme: ["Positive ions move towards the cathode.", "They gain electrons and are reduced."]
            }
        ],
        "Chemical Energetics": [
            {
                question: "Define an exothermic reaction.",
                marks: 2,
                markScheme: ["A reaction that transfers energy to the surroundings.", "The temperature of the surroundings increases."]
            },
            {
                question: "State the energy change that occurs during an endothermic reaction.",
                marks: 1,
                markScheme: ["Energy is taken in from the surroundings."]
            }
        ],
        "Chemical Reactions": [
            {
                question: "Explain why increasing temperature usually increases the rate of a chemical reaction.",
                marks: 2,
                markScheme: ["Particles gain more kinetic energy.", "More collisions have enough energy to overcome the activation energy."]
            },
            {
                question: "State two ways to increase the rate of reaction between a solid and a solution.",
                marks: 2,
                markScheme: ["Increase the temperature.", "Increase the concentration or increase the solid's surface area."]
            }
        ],
        "Acids, Bases and Salts": [
            {
                question: "Describe how to prepare pure, dry crystals of copper(II) sulfate from dilute sulfuric acid and copper(II) oxide.",
                marks: 4,
                markScheme: ["Warm the dilute sulfuric acid.", "Add excess copper(II) oxide until no more reacts.", "Filter to remove excess solid.", "Evaporate some water, cool to crystallise, then dry the crystals."]
            },
            {
                question: "State the colour change of litmus paper in acidic and alkaline solutions.",
                marks: 2,
                markScheme: ["Blue litmus turns red in acid.", "Red litmus turns blue in alkali."]
            }
        ],
        "The Periodic Table": [
            {
                question: "Explain why elements in the same group of the periodic table have similar chemical properties.",
                marks: 2,
                markScheme: ["They have the same number of electrons in their outer shell.", "They have similar chemical reactions."]
            },
            {
                question: "Describe the trend in reactivity down Group 1.",
                marks: 2,
                markScheme: ["Reactivity increases down the group.", "The outer electron is further from the nucleus and is lost more easily."]
            }
        ],
        "Metals": [
            {
                question: "Explain why aluminium is extracted by electrolysis rather than reduction with carbon.",
                marks: 2,
                markScheme: ["Aluminium is more reactive than carbon.", "Carbon cannot remove oxygen from aluminium oxide."]
            },
            {
                question: "State two properties of metals that make them useful for electrical wiring.",
                marks: 2,
                markScheme: ["They conduct electricity.", "They are ductile and can be drawn into wires."]
            }
        ],
        "Air and Water": [
            {
                question: "State the approximate percentage of nitrogen and oxygen in clean, dry air.",
                marks: 2,
                markScheme: ["Nitrogen: approximately 78%.", "Oxygen: approximately 21%."]
            },
            {
                question: "Describe one method used to test for the presence of water.",
                marks: 2,
                markScheme: ["Use anhydrous copper(II) sulfate.", "It changes from white to blue."]
            }
        ],
        "Sulfur": [
            {
                question: "State the main pollutant produced when sulfur-containing fuels are burned.",
                marks: 1,
                markScheme: ["Sulfur dioxide."]
            },
            {
                question: "Explain one environmental effect of sulfur dioxide.",
                marks: 2,
                markScheme: ["It contributes to acid rain.", "Acid rain damages plants, aquatic life or buildings."]
            }
        ],
        "Carbonates": [
            {
                question: "Describe what happens when calcium carbonate is heated strongly.",
                marks: 2,
                markScheme: ["It thermally decomposes.", "Calcium oxide and carbon dioxide are produced."]
            },
            {
                question: "State the test for carbon dioxide gas.",
                marks: 2,
                markScheme: ["Bubble the gas through limewater.", "The limewater turns milky or cloudy."]
            }
        ],
        "Organic Chemistry": [
            {
                question: "Define a homologous series.",
                marks: 3,
                markScheme: ["A family of organic compounds.", "Members have the same functional group and general formula.", "Successive members differ by CH₂."]
            },
            {
                question: "State the products of complete combustion of a hydrocarbon.",
                marks: 2,
                markScheme: ["Carbon dioxide.", "Water."]
            }
        ],
        "Experimental Techniques": [
            {
                question: "Describe how paper chromatography can be used to separate dyes in ink.",
                marks: 3,
                markScheme: ["Place a spot of ink on a pencil baseline on chromatography paper.", "Stand the paper in a suitable solvent with the spot above the solvent level.", "Allow the solvent to rise and separate the dyes."]
            },
            {
                question: "Explain why the baseline in paper chromatography is drawn in pencil rather than ink.",
                marks: 2,
                markScheme: ["Pencil graphite does not dissolve in the solvent.", "Ink could dissolve and interfere with the results."]
            }
        ]
    },

    "Biology": {
        "Characteristics and Classification": [
            {
                question: "State the seven characteristics of living organisms.",
                marks: 7,
                markScheme: ["Movement.", "Respiration.", "Sensitivity.", "Growth.", "Reproduction.", "Excretion.", "Nutrition."]
            },
            {
                question: "Explain why classification is useful to biologists.",
                marks: 2,
                markScheme: ["It organises organisms into groups.", "It helps identify organisms and understand relationships between them."]
            }
        ],
        "Cell Structure": [
            {
                question: "State the functions of the nucleus and cell membrane.",
                marks: 2,
                markScheme: ["The nucleus contains genetic material and controls cell activities.", "The cell membrane controls movement of substances into and out of the cell."]
            },
            {
                question: "Name two structures found in plant cells but not in typical animal cells.",
                marks: 2,
                markScheme: ["Cell wall.", "Chloroplasts or a large permanent vacuole."]
            }
        ],
        "Movement In and Out of Cells": [
            {
                question: "Define diffusion.",
                marks: 2,
                markScheme: ["The net movement of particles.", "From a region of higher concentration to a region of lower concentration."]
            },
            {
                question: "Explain why osmosis is important to plant cells.",
                marks: 2,
                markScheme: ["Water enters plant cells by osmosis.", "This makes the cells turgid and supports the plant."]
            }
        ],
        "Biological Molecules": [
            {
                question: "Describe the food test for starch.",
                marks: 2,
                markScheme: ["Add iodine solution to the food sample.", "A blue-black colour indicates starch."]
            },
            {
                question: "State the food test for protein and its positive result.",
                marks: 2,
                markScheme: ["Add Biuret reagent.", "A lilac or purple colour indicates protein."]
            }
        ],
        "Enzymes": [
            {
                question: "Explain why enzymes are described as biological catalysts.",
                marks: 2,
                markScheme: ["They speed up chemical reactions.", "They are not used up in the reactions."]
            },
            {
                question: "Explain why an enzyme stops working effectively at very high temperatures.",
                marks: 2,
                markScheme: ["The enzyme becomes denatured.", "Its active site changes shape so the substrate no longer fits."]
            }
        ],
        "Plant Nutrition": [
            {
                question: "Write the word equation for photosynthesis.",
                marks: 2,
                markScheme: ["Carbon dioxide + water.", "Glucose + oxygen, in the presence of light and chlorophyll."]
            },
            {
                question: "State two factors that can limit the rate of photosynthesis.",
                marks: 2,
                markScheme: ["Light intensity.", "Carbon dioxide concentration or temperature."]
            }
        ],
        "Human Nutrition": [
            {
                question: "State the functions of the stomach and small intestine in digestion.",
                marks: 2,
                markScheme: ["The stomach churns food and uses acid and enzymes to digest proteins.", "The small intestine completes digestion and absorbs soluble nutrients."]
            },
            {
                question: "Explain the importance of villi in the small intestine.",
                marks: 2,
                markScheme: ["They provide a large surface area for absorption.", "They have a good blood supply and a thin surface for rapid absorption."]
            }
        ],
        "Transport in Plants": [
            {
                question: "State the function of xylem tissue.",
                marks: 2,
                markScheme: ["Transports water and mineral ions from roots to leaves.", "Also provides support to the plant."]
            },
            {
                question: "Define transpiration.",
                marks: 2,
                markScheme: ["The loss of water vapour from a plant.", "Mainly through the stomata in the leaves."]
            }
        ],
        "Transport in Animals": [
            {
                question: "Name the four main components of blood and state one function of each.",
                marks: 4,
                markScheme: ["Red blood cells transport oxygen.", "White blood cells defend against pathogens.", "Platelets help blood clot.", "Plasma transports dissolved substances."]
            },
            {
                question: "Explain why the walls of arteries are thick and elastic.",
                marks: 2,
                markScheme: ["They withstand high blood pressure.", "Elastic tissue allows them to stretch and recoil."]
            }
        ],
        "Diseases and Immunity": [
            {
                question: "Explain how vaccination helps protect a person against a disease.",
                marks: 3,
                markScheme: ["A vaccine contains harmless forms or antigens of a pathogen.", "It stimulates lymphocytes to produce antibodies.", "Memory cells allow a faster response if the pathogen enters again."]
            },
            {
                question: "State two ways infectious diseases can spread.",
                marks: 2,
                markScheme: ["Through air droplets.", "Through contaminated food or water, direct contact or vectors."]
            }
        ],
        "Gas Exchange": [
            {
                question: "Explain how alveoli are adapted for gas exchange.",
                marks: 3,
                markScheme: ["They provide a large surface area.", "Their walls are thin, giving a short diffusion distance.", "They have a good blood supply and ventilation."]
            },
            {
                question: "State the direction of diffusion of oxygen and carbon dioxide at the alveoli.",
                marks: 2,
                markScheme: ["Oxygen diffuses from alveolar air into the blood.", "Carbon dioxide diffuses from the blood into the alveoli."]
            }
        ],
        "Respiration": [
            {
                question: "Define aerobic respiration.",
                marks: 2,
                markScheme: ["The breakdown of glucose to release energy.", "It uses oxygen."]
            },
            {
                question: "State the word equation for aerobic respiration.",
                marks: 2,
                markScheme: ["Glucose + oxygen.", "Carbon dioxide + water + energy."]
            }
        ],
        "Excretion": [
            {
                question: "Name the main nitrogenous waste produced by humans.",
                marks: 1,
                markScheme: ["Urea."]
            },
            {
                question: "Explain the role of the kidneys in excretion.",
                marks: 2,
                markScheme: ["They remove urea from the blood.", "They regulate water and ion concentrations by producing urine."]
            }
        ],
        "Coordination and Response": [
            {
                question: "Describe the pathway of a nervous impulse in a reflex arc.",
                marks: 3,
                markScheme: ["Receptor detects a stimulus.", "Impulse travels along a sensory neurone to the central nervous system and through a relay neurone.", "It travels along a motor neurone to an effector."]
            },
            {
                question: "Explain why reflex actions are important.",
                marks: 2,
                markScheme: ["They produce rapid responses.", "They help protect the body from harm."]
            }
        ],
        "Drugs": [
            {
                question: "Define a medicinal drug.",
                marks: 2,
                markScheme: ["A substance taken to treat or prevent disease.", "It changes chemical processes in the body."]
            },
            {
                question: "State one harmful effect of excessive alcohol consumption.",
                marks: 2,
                markScheme: ["It can damage the liver.", "It can affect coordination and reaction time or cause dependence."]
            }
        ],
        "Reproduction": [
            {
                question: "State two differences between sexual and asexual reproduction.",
                marks: 2,
                markScheme: ["Sexual reproduction involves the fusion of gametes; asexual reproduction does not.", "Sexual reproduction produces genetic variation; asexual reproduction usually produces genetically identical offspring."]
            },
            {
                question: "Describe the function of the placenta during pregnancy.",
                marks: 2,
                markScheme: ["It transfers oxygen and nutrients from the mother's blood to the fetus.", "It transfers carbon dioxide and other waste products from the fetus to the mother."]
            }
        ],
        "Inheritance": [
            {
                question: "Define the terms gene and allele.",
                marks: 2,
                markScheme: ["A gene is a length of DNA that codes for a protein or influences a characteristic.", "An allele is an alternative form of a gene."]
            },
            {
                question: "In a cross between Tt and Tt, where T is dominant, state the expected genotype ratio.",
                marks: 2,
                markScheme: ["1 TT : 2 Tt : 1 tt.", "The ratio is 1:2:1."]
            }
        ],
        "Variation and Selection": [
            {
                question: "Distinguish between continuous and discontinuous variation.",
                marks: 2,
                markScheme: ["Continuous variation shows a range of values, such as height.", "Discontinuous variation has distinct categories, such as blood groups."]
            },
            {
                question: "Explain how natural selection can lead to evolution.",
                marks: 3,
                markScheme: ["Individuals show genetic variation.", "Those with advantageous characteristics are more likely to survive and reproduce.", "They pass on their alleles, making the advantageous characteristic more common over generations."]
            }
        ],
        "Organisms and Their Environment": [
            {
                question: "Define a food chain.",
                marks: 2,
                markScheme: ["A sequence of organisms.", "Each organism is eaten by the next, showing the transfer of energy."]
            },
            {
                question: "Explain why energy is lost between trophic levels.",
                marks: 2,
                markScheme: ["Energy is released during respiration and lost as heat.", "Some material is not eaten or is not digested and absorbed."]
            }
        ],
        "Biotechnology": [
            {
                question: "State two uses of microorganisms in biotechnology.",
                marks: 2,
                markScheme: ["Production of antibiotics.", "Production of foods such as bread or yoghurt, or enzymes."]
            },
            {
                question: "Explain why fermenters are used in industrial biotechnology.",
                marks: 2,
                markScheme: ["They provide controlled conditions for microorganisms to grow.", "They allow large-scale production of useful products."]
            }
        ]
    },

    "Accounting": {
        "The Fundamentals of Accounting": [
            {
                question: "State two purposes of accounting.",
                marks: 2,
                markScheme: [
                    "To record financial transactions.",
                    "To provide financial information for decision-making."
                ]
            },
            {
                question: "Explain the accounting equation.",
                marks: 2,
                markScheme: [
                    "Assets = Capital + Liabilities.",
                    "It shows that the assets of a business are financed by capital and liabilities."
                ]
            }
        ],
        "Sources and Recording of Data": [
            {
                question: "Name two source documents used in accounting.",
                marks: 2,
                markScheme: [
                    "Invoice.",
                    "Receipt, credit note or debit note."
                ]
            },
            {
                question: "Explain the purpose of a sales invoice.",
                marks: 2,
                markScheme: [
                    "It records goods or services sold on credit.",
                    "It shows details such as quantities, prices and the amount owed."
                ]
            }
        ],
        "Verification of Accounting Records": [
            {
                question: "Calculate the gross profit if sales are $20,000 and cost of sales is $12,000.",
                marks: 2,
                markScheme: [
                    "Gross profit = Sales − Cost of sales.",
                    "Gross profit = $8,000."
                ]
            },
            {
                question: "State two errors that may not be revealed by a trial balance.",
                marks: 2,
                markScheme: [
                    "Error of omission.",
                    "Error of principle or complete reversal of entries."
                ]
            }
        ],
        "Accounting Procedures": [
            {
                question: "Explain the purpose of a journal in accounting.",
                marks: 2,
                markScheme: [
                    "It records transactions before they are transferred to ledger accounts.",
                    "It is used for adjustments and transactions not recorded in other books of prime entry."
                ]
            },
            {
                question: "State the double-entry rule for recording an increase in an asset.",
                marks: 2,
                markScheme: [
                    "Debit the asset account.",
                    "Credit the corresponding account."
                ]
            }
        ],
        "Preparation of Financial Statements": [
            {
                question: "Calculate net profit if gross profit is $15,000 and expenses are $6,000.",
                marks: 2,
                markScheme: [
                    "Net profit = Gross profit − Expenses.",
                    "Net profit = $9,000."
                ]
            },
            {
                question: "State two items shown in a statement of financial position.",
                marks: 2,
                markScheme: [
                    "Non-current assets or current assets.",
                    "Capital, current liabilities or non-current liabilities."
                ]
            }
        ],
        "Analysis and Interpretation": [
            {
                question: "Calculate the current ratio if current assets are $30,000 and current liabilities are $15,000.",
                marks: 2,
                markScheme: [
                    "Current ratio = Current assets / Current liabilities.",
                    "Current ratio = 2:1."
                ]
            },
            {
                question: "Explain what a high gross profit margin may indicate.",
                marks: 2,
                markScheme: [
                    "The business earns a relatively high gross profit from sales.",
                    "It may indicate effective pricing or control of cost of sales."
                ]
            }
        ],
        "Accounting Principles and Policies": [
            {
                question: "Explain the accruals principle.",
                marks: 2,
                markScheme: [
                    "Income and expenses are recorded in the period to which they relate.",
                    "They are not recorded only when cash is received or paid."
                ]
            },
            {
                question: "State the meaning of the prudence concept.",
                marks: 2,
                markScheme: [
                    "Care is taken when making accounting estimates.",
                    "Income and assets should not be overstated and expenses and liabilities should not be understated."
                ]
            }
        ]
    },

    "Economics": {
        "The Basic Economic Problem": [
            {
                question: "Explain why scarcity exists.",
                marks: 3,
                markScheme: [
                    "Human wants are unlimited.",
                    "Resources are limited.",
                    "Therefore, choices have to be made about how resources are used."
                ]
            },
            {
                question: "Define opportunity cost.",
                marks: 2,
                markScheme: [
                    "The next best alternative given up.",
                    "It is given up when a choice is made."
                ]
            }
        ],
        "The Allocation of Resources": [
            {
                question: "Explain the difference between a free good and an economic good.",
                marks: 2,
                markScheme: [
                    "A free good is available without an opportunity cost.",
                    "An economic good is scarce and has an opportunity cost."
                ]
            },
            {
                question: "State two factors of production.",
                marks: 2,
                markScheme: [
                    "Land.",
                    "Labour, capital or enterprise."
                ]
            }
        ],
        "Microeconomic Decision Makers": [
            {
                question: "Explain one reason why consumers may buy more of a product when their income increases.",
                marks: 2,
                markScheme: [
                    "Higher income increases purchasing power.",
                    "Consumers may purchase more normal goods."
                ]
            },
            {
                question: "State two factors that may influence a firm's choice of location.",
                marks: 2,
                markScheme: [
                    "Availability and cost of labour.",
                    "Transport links, access to markets or cost of premises."
                ]
            }
        ],
        "Government and the Macroeconomy": [
            {
                question: "State two macroeconomic objectives of a government.",
                marks: 2,
                markScheme: [
                    "Low unemployment.",
                    "Low and stable inflation, economic growth or balance of payments stability."
                ]
            },
            {
                question: "Explain how an increase in government spending may increase aggregate demand.",
                marks: 2,
                markScheme: [
                    "Government spending is a component of aggregate demand.",
                    "An increase in spending increases aggregate demand."
                ]
            }
        ],
        "Economic Development": [
            {
                question: "State two indicators of economic development.",
                marks: 2,
                markScheme: [
                    "Higher real income per head.",
                    "Improved life expectancy, literacy or access to healthcare."
                ]
            },
            {
                question: "Explain why education can improve economic development.",
                marks: 2,
                markScheme: [
                    "It improves workers' skills and productivity.",
                    "This can increase incomes and living standards."
                ]
            }
        ],
        "International Trade and Globalisation": [
            {
                question: "Define specialisation.",
                marks: 2,
                markScheme: [
                    "Concentrating on producing a particular good or service.",
                    "It allows individuals or countries to focus on what they do best."
                ]
            },
            {
                question: "State two possible benefits of international trade.",
                marks: 2,
                markScheme: [
                    "Consumers have access to a wider range of goods.",
                    "Countries can specialise and benefit from larger markets."
                ]
            }
        ]
    },

    "Business Studies": {
        "Understanding Business Activity": [
            {
                question: "State two objectives of a business.",
                marks: 2,
                markScheme: [
                    "Profit maximisation.",
                    "Survival, growth or increasing market share."
                ]
            },
            {
                question: "Explain the difference between primary and secondary sectors.",
                marks: 2,
                markScheme: [
                    "The primary sector extracts or obtains raw materials.",
                    "The secondary sector manufactures or processes goods."
                ]
            }
        ],
        "People in Business": [
            {
                question: "Explain one benefit of training employees.",
                marks: 2,
                markScheme: [
                    "Employees develop skills and knowledge.",
                    "This may improve productivity and quality of work."
                ]
            },
            {
                question: "State two methods of financial motivation.",
                marks: 2,
                markScheme: [
                    "Bonus.",
                    "Commission, piece-rate pay or profit sharing."
                ]
            }
        ],
        "Marketing": [
            {
                question: "State the four elements of the marketing mix.",
                marks: 4,
                markScheme: [
                    "Product.",
                    "Price.",
                    "Place.",
                    "Promotion."
                ]
            },
            {
                question: "Explain one benefit of market research.",
                marks: 2,
                markScheme: [
                    "It provides information about customer needs and preferences.",
                    "It helps a business make better marketing decisions."
                ]
            }
        ],
        "Operations Management": [
            {
                question: "Explain one advantage of batch production.",
                marks: 2,
                markScheme: [
                    "A range of products can be made in groups.",
                    "It allows some flexibility while retaining economies of scale."
                ]
            },
            {
                question: "Define quality control.",
                marks: 2,
                markScheme: [
                    "Checking products during or after production.",
                    "It identifies defects to ensure products meet required standards."
                ]
            }
        ],
        "Business Finance": [
            {
                question: "Calculate profit if revenue is $25,000 and total costs are $18,000.",
                marks: 2,
                markScheme: [
                    "Profit = Revenue − Total costs.",
                    "Profit = $7,000."
                ]
            },
            {
                question: "State two sources of finance available to a business.",
                marks: 2,
                markScheme: [
                    "Bank loan.",
                    "Retained profit, share capital or trade credit."
                ]
            }
        ],
        "External Influences on Business Activity": [
            {
                question: "Explain one way inflation may affect a business.",
                marks: 2,
                markScheme: [
                    "Inflation increases the general price level.",
                    "The business may face higher costs of production."
                ]
            },
            {
                question: "State two external factors that may influence business activity.",
                marks: 2,
                markScheme: [
                    "Changes in government laws and regulations.",
                    "Changes in technology, economic conditions or competition."
                ]
            }
        ]
    },

    "Business": {
        "Understanding Business Activity": [
            {
                question: "State two objectives of a business.",
                marks: 2,
                markScheme: [
                    "Profit maximisation.",
                    "Survival, growth or increasing market share."
                ]
            },
            {
                question: "Explain the difference between primary and secondary sectors.",
                marks: 2,
                markScheme: [
                    "The primary sector extracts or obtains raw materials.",
                    "The secondary sector manufactures or processes goods."
                ]
            }
        ],
        "People in Business": [
            {
                question: "Explain one benefit of training employees.",
                marks: 2,
                markScheme: [
                    "Employees develop skills and knowledge.",
                    "This may improve productivity and quality of work."
                ]
            },
            {
                question: "State two methods of financial motivation.",
                marks: 2,
                markScheme: [
                    "Bonus.",
                    "Commission, piece-rate pay or profit sharing."
                ]
            }
        ],
        "Marketing": [
            {
                question: "State the four elements of the marketing mix.",
                marks: 4,
                markScheme: [
                    "Product.",
                    "Price.",
                    "Place.",
                    "Promotion."
                ]
            },
            {
                question: "Explain one benefit of market research.",
                marks: 2,
                markScheme: [
                    "It provides information about customer needs and preferences.",
                    "It helps a business make better marketing decisions."
                ]
            }
        ],
        "Operations Management": [
            {
                question: "Explain one advantage of batch production.",
                marks: 2,
                markScheme: [
                    "A range of products can be made in groups.",
                    "It allows some flexibility while retaining economies of scale."
                ]
            },
            {
                question: "Define quality control.",
                marks: 2,
                markScheme: [
                    "Checking products during or after production.",
                    "It identifies defects to ensure products meet required standards."
                ]
            }
        ],
        "Business Finance": [
            {
                question: "Calculate profit if revenue is $25,000 and total costs are $18,000.",
                marks: 2,
                markScheme: [
                    "Profit = Revenue − Total costs.",
                    "Profit = $7,000."
                ]
            },
            {
                question: "State two sources of finance available to a business.",
                marks: 2,
                markScheme: [
                    "Bank loan.",
                    "Retained profit, share capital or trade credit."
                ]
            }
        ],
        "External Influences on Business Activity": [
            {
                question: "Explain one way inflation may affect a business.",
                marks: 2,
                markScheme: [
                    "Inflation increases the general price level.",
                    "The business may face higher costs of production."
                ]
            },
            {
                question: "State two external factors that may influence business activity.",
                marks: 2,
                markScheme: [
                    "Changes in government laws and regulations.",
                    "Changes in technology, economic conditions or competition."
                ]
            }
        ]
    },

    "Mathematics": {
        "Number": [
            {
                question: "Write 0.00056 in standard form.",
                marks: 2,
                markScheme: [
                    "Move the decimal point four places to the right.",
                    "Answer = 5.6 × 10⁻⁴."
                ]
            },
            {
                question: "Find the highest common factor (HCF) of 24 and 36.",
                marks: 2,
                markScheme: [
                    "Factors of 24 and 36 are considered.",
                    "HCF = 12."
                ]
            }
        ],
        "Algebra and Graphs": [
            {
                question: "Solve the equation 3x + 7 = 22.",
                marks: 2,
                markScheme: [
                    "3x = 22 − 7 = 15.",
                    "x = 5."
                ]
            },
            {
                question: "Expand and simplify 3(x + 4) − 2x.",
                marks: 2,
                markScheme: [
                    "Expand to get 3x + 12 − 2x.",
                    "Answer = x + 12."
                ]
            }
        ],
        "Coordinate Geometry": [
            {
                question: "Find the gradient of the line joining (2, 3) and (6, 11).",
                marks: 2,
                markScheme: [
                    "Gradient = (11 − 3) / (6 − 2).",
                    "Gradient = 2."
                ]
            },
            {
                question: "Find the midpoint of the line joining (2, 4) and (8, 10).",
                marks: 2,
                markScheme: [
                    "Midpoint = ((2 + 8)/2, (4 + 10)/2).",
                    "Answer = (5, 7)."
                ]
            }
        ],
        "Geometry": [
            {
                question: "Calculate the angle in a triangle if the other two angles are 55° and 65°.",
                marks: 2,
                markScheme: [
                    "Angles in a triangle add up to 180°.",
                    "180° − 55° − 65° = 60°."
                ]
            },
            {
                question: "State the sum of the interior angles of a quadrilateral.",
                marks: 1,
                markScheme: [
                    "360°."
                ]
            }
        ],
        "Mensuration": [
            {
                question: "Calculate the area of a circle with radius 7 cm. Give your answer in terms of π.",
                marks: 2,
                markScheme: [
                    "Area = πr².",
                    "Area = 49π cm²."
                ]
            },
            {
                question: "Calculate the volume of a cuboid measuring 5 cm × 4 cm × 3 cm.",
                marks: 2,
                markScheme: [
                    "Volume = length × width × height.",
                    "Volume = 5 × 4 × 3 = 60 cm³."
                ]
            }
        ],
        "Trigonometry": [
            {
                question: "In a right-angled triangle, the opposite side is 3 cm and the hypotenuse is 5 cm. Calculate the angle θ.",
                marks: 2,
                markScheme: [
                    "sin θ = opposite / hypotenuse = 3/5.",
                    "θ = sin⁻¹(0.6) ≈ 36.9°."
                ]
            },
            {
                question: "State the sine rule.",
                marks: 2,
                markScheme: [
                    "a / sin A = b / sin B = c / sin C.",
                    "Each side is divided by the sine of its opposite angle."
                ]
            }
        ],
        "Transformations and Vectors": [
            {
                question: "Describe the transformation that maps (2, 3) to (−2, 3).",
                marks: 2,
                markScheme: [
                    "The x-coordinate changes sign while the y-coordinate remains unchanged.",
                    "Reflection in the y-axis."
                ]
            },
            {
                question: "Given vector a = (3, 2) and vector b = (1, 4), calculate a + b.",
                marks: 2,
                markScheme: [
                    "Add corresponding components.",
                    "Answer = (4, 6)."
                ]
            }
        ],
        "Probability": [
            {
                question: "A fair six-sided die is rolled. Find the probability of obtaining an even number.",
                marks: 2,
                markScheme: [
                    "Even outcomes are 2, 4 and 6.",
                    "Probability = 3/6 = 1/2."
                ]
            },
            {
                question: "The probability of rain is 0.3. Find the probability that it does not rain.",
                marks: 1,
                markScheme: [
                    "1 − 0.3 = 0.7."
                ]
            }
        ],
        "Statistics": [
            {
                question: "Find the mean of 4, 6, 8, 10 and 12.",
                marks: 2,
                markScheme: [
                    "Total = 4 + 6 + 8 + 10 + 12 = 40.",
                    "Mean = 40 / 5 = 8."
                ]
            },
            {
                question: "Find the median of 3, 5, 7, 9 and 11.",
                marks: 1,
                markScheme: [
                    "The middle value is 7."
                ]
            }
        ]
    }
};

const igcseExtendedTopicalQuestions = {
    "Physics": {
        "Motion, Speed and Acceleration": [
            {
                question: "A car accelerates uniformly from 5 m/s to 25 m/s in 4 seconds. Calculate its acceleration and the distance travelled.",
                marks: 4,
                markScheme: [
                    "Acceleration = (25 - 5) / 4 = 5 m/s².",
                    "Average velocity = (25 + 5) / 2 = 15 m/s.",
                    "Distance = average velocity × time.",
                    "Distance = 15 × 4 = 60 m."
                ]
            },
            {
                question: "Explain how the gradient of a velocity-time graph can be used to determine acceleration.",
                marks: 2,
                markScheme: [
                    "The gradient represents the rate of change of velocity.",
                    "Acceleration = change in velocity / time taken."
                ]
            }
        ],
        "Forces and Momentum": [
            {
                question: "A 1200 kg car travelling at 20 m/s is brought to rest in 5 seconds. Calculate the average braking force.",
                marks: 3,
                markScheme: [
                    "Initial momentum = 1200 × 20 = 24000 kg m/s.",
                    "Force = change in momentum / time.",
                    "Force = 24000 / 5 = 4800 N, opposite to the motion."
                ]
            },
            {
                question: "Explain why a passenger moves forwards when a moving car suddenly stops.",
                marks: 2,
                markScheme: [
                    "The passenger tends to continue moving due to inertia.",
                    "The passenger's body resists the change in its state of motion."
                ]
            }
        ],
        "Energy, Work and Power": [
            {
                question: "A 2 kg object is lifted vertically through 5 m. Calculate its increase in gravitational potential energy. Take g = 10 N/kg.",
                marks: 2,
                markScheme: [
                    "GPE = mgh.",
                    "GPE = 2 × 10 × 5 = 100 J."
                ]
            },
            {
                question: "A machine transfers 800 J of energy usefully from an input of 1000 J. Calculate its efficiency and explain what happens to the remaining energy.",
                marks: 3,
                markScheme: [
                    "Efficiency = useful output / total input × 100%.",
                    "Efficiency = 800 / 1000 × 100 = 80%.",
                    "The remaining energy is dissipated to the surroundings, often as heat or sound."
                ]
            }
        ],
        "Thermal Physics": [
            {
                question: "Explain why evaporation causes the temperature of a liquid to decrease.",
                marks: 3,
                markScheme: [
                    "Particles with the highest kinetic energy escape from the surface.",
                    "The average kinetic energy of the remaining particles decreases.",
                    "The temperature of the liquid decreases."
                ]
            },
            {
                question: "Explain how convection transfers thermal energy through a liquid.",
                marks: 3,
                markScheme: [
                    "The heated liquid expands and becomes less dense.",
                    "The warmer liquid rises while cooler, denser liquid sinks.",
                    "This movement produces convection currents."
                ]
            }
        ],
        "Properties of Waves": [
            {
                question: "A wave travels 120 m in 8 seconds and has a frequency of 4 Hz. Calculate its speed and wavelength.",
                marks: 3,
                markScheme: [
                    "Wave speed = distance / time = 120 / 8 = 15 m/s.",
                    "Wave speed = frequency × wavelength.",
                    "Wavelength = 15 / 4 = 3.75 m."
                ]
            },
            {
                question: "Explain why sound waves are longitudinal whereas light waves are transverse.",
                marks: 2,
                markScheme: [
                    "Sound vibrations are parallel to the direction of wave travel.",
                    "Light vibrations are perpendicular to the direction of wave travel."
                ]
            }
        ],
        "Light": [
            {
                question: "A ray of light enters glass from air. Explain why it bends towards the normal.",
                marks: 3,
                markScheme: [
                    "Light travels more slowly in glass than in air.",
                    "Its speed changes as it enters the glass.",
                    "The ray bends towards the normal."
                ]
            },
            {
                question: "Explain how a converging lens forms a real image when an object is placed beyond its focal length.",
                marks: 3,








                markScheme: [
                    "The lens refracts light rays towards the principal axis.",
                    "The rays converge and meet on the opposite side of the lens.",
                    "A real, inverted image is formed."
                ]
            }
        ],
        "Sound": [
            {
                question: "An echo is heard 0.8 seconds after a sound is produced. Calculate the distance to the reflecting surface if the speed of sound is 340 m/s.",
                marks: 3,
                markScheme: [
                    "The sound travels to the surface and back.",
                    "Distance = speed × time / 2.",
                    "Distance = 340 × 0.8 / 2 = 136 m."
                ]
            },
            {
                question: "Explain why increasing the amplitude of a sound wave makes the sound louder but does not change its pitch.",
                marks: 2,
                markScheme: [
                    "Greater amplitude means greater energy transferred by the wave.",
                    "Pitch depends on frequency, not amplitude."
                ]
            }
        ],
        "Electricity": [
            {
                question: "Two resistors of 4 Ω and 6 Ω are connected in series to a 20 V supply. Calculate the current and the potential difference across each resistor.",
                marks: 4,
                markScheme: [
                    "Total resistance = 4 + 6 = 10 Ω.",
                    "Current = 20 / 10 = 2 A.",
                    "Potential difference across 4 Ω = 2 × 4 = 8 V.",
                    "Potential difference across 6 Ω = 2 × 6 = 12 V."
                ]
            },
            {
                question: "Explain why the total resistance of resistors connected in parallel is less than the resistance of the smallest individual resistor.",
                marks: 2,
                markScheme: [
                    "Parallel connections provide additional paths for current.",
                    "The total opposition to current flow decreases."
                ]
            }
        ],
        "Magnetism": [
            {
                question: "Explain why a freely suspended bar magnet comes to rest pointing approximately north-south.",
                marks: 2,
                markScheme: [
                    "Earth has its own magnetic field.",
                    "The bar magnet aligns with Earth's magnetic field."
                ]
            },
            {
                question: "Describe how the strength of the magnetic field changes as the distance from a bar magnet increases.",
                marks: 2,
                markScheme: [
                    "The magnetic field becomes weaker.",
                    "The field lines become further apart."
                ]
            }
        ],
        "Electromagnetism": [
            {
                question: "Explain how a simple electric motor produces continuous rotation.",
                marks: 3,
                markScheme: [
                    "A current-carrying coil experiences forces in a magnetic field.",
                    "Opposite forces act on opposite sides of the coil, producing a turning effect.",
                    "The split-ring commutator reverses the current every half-turn, maintaining rotation."
                ]
            },
            {
                question: "State two ways to increase the force on a current-carrying conductor in a magnetic field.",
                marks: 2,
                markScheme: [
                    "Increase the current.",
                    "Increase the magnetic field strength."
                ]
            }
        ],
        "Atomic Physics": [
            {
                question: "A radioactive sample has an initial activity of 800 counts per minute. Its half-life is 6 hours. Calculate its activity after 18 hours.",
                marks: 3,
                markScheme: [
                    "Number of half-lives = 18 / 6 = 3.",
                    "Activity halves three times: 800 → 400 → 200 → 100.",
                    "Final activity = 100 counts per minute."
                ]
            },
            {
                question: "Compare the penetrating abilities and ionising effects of alpha, beta and gamma radiation.",
                marks: 3,
                markScheme: [
                    "Alpha is the most strongly ionising and least penetrating.",
                    "Beta has intermediate ionising and penetrating abilities.",
                    "Gamma is the least ionising and most penetrating."
                ]
            }
        ],
        "Space Physics": [
            {
                question: "Explain why the orbital speed of a planet increases as its distance from the Sun decreases.",
                marks: 3,
                markScheme: [
                    "The gravitational field is stronger closer to the Sun.",
                    "A greater gravitational force acts on the planet.",
                    "The planet travels faster in its smaller orbit."
                ]
            },
            {
                question: "Explain how redshift provides evidence that the Universe is expanding.",
                marks: 3,
                markScheme: [
                    "Light from distant galaxies is shifted towards longer wavelengths.",
                    "This indicates that the galaxies are moving away.",
                    "Redshift observed from distant galaxies supports the expansion of the Universe."
                ]
            }
        ]
    },

    "Chemistry": {
        "States of Matter": [
            {
                question: "Explain why the pressure of a gas increases when its temperature increases at constant volume.",
                marks: 3,
                markScheme: [
                    "Gas particles gain kinetic energy.",
                    "They move faster and collide with the container walls more frequently.",
                    "The collisions are harder, increasing the pressure."
                ]
            },
            {
                question: "Explain why the temperature remains constant during the boiling of a pure liquid.",
                marks: 2,
                markScheme: [
                    "Energy supplied is used to overcome intermolecular forces.",
                    "It is not used to increase the average kinetic energy of the particles."
                ]
            }
        ],
        "Atoms, Elements and Compounds": [
            {
                question: "An atom has proton number 17 and nucleon number 37. Determine the number of protons, neutrons and electrons in a neutral atom.",
                marks: 3,
                markScheme: [
                    "Protons = 17.",
                    "Neutrons = 37 - 17 = 20.",
                    "Electrons = 17."
                ]
            },
            {
                question: "Explain why isotopes of the same element have similar chemical properties.",
                marks: 2,
                markScheme: [
                    "They have the same number of electrons.",
                    "They have the same electronic configuration."
                ]
            }
        ],
        "Stoichiometry": [
            {
                question: "Magnesium reacts with oxygen: 2Mg + O₂ → 2MgO. Calculate the mass of magnesium oxide formed when 12 g of magnesium reacts completely. (Ar: Mg = 24, O = 16)",
                marks: 4,
                markScheme: [
                    "Moles of Mg = 12 / 24 = 0.5 mol.",
                    "The mole ratio Mg : MgO is 1 : 1.",
                    "Moles of MgO = 0.5 mol.",
                    "Mass of MgO = 0.5 × 40 = 20 g."
                ]
            },
            {
                question: "Explain why a balanced chemical equation is necessary for calculating reacting masses.",
                marks: 2,
                markScheme: [
                    "It shows the correct mole ratio of reactants and products.",
                    "It follows the conservation of atoms and mass."
                ]
            }
        ],
        "Electrochemistry": [
            {
                question: "Molten lead(II) bromide is electrolysed using inert electrodes. State the products at each electrode and explain their formation.",
                marks: 4,
                markScheme: [
                    "Lead is produced at the cathode.",
                    "Pb²⁺ ions gain electrons: Pb²⁺ + 2e⁻ → Pb.",
                    "Bromine is produced at the anode.",
                    "2Br⁻ → Br₂ + 2e⁻."
                ]
            },
            {
                question: "Explain why graphite electrodes are suitable for many electrolysis processes.",
                marks: 2,
                markScheme: [
                    "Graphite conducts electricity.",
                    "It is relatively unreactive under many electrolysis conditions."
                ]
            }
        ],
        "Chemical Energetics": [
            {
                question: "The energy needed to break bonds in a reaction is 850 kJ/mol. The energy released when new bonds form is 1100 kJ/mol. Calculate the overall energy change and identify the reaction type.",
                marks: 3,
                markScheme: [
                    "Energy change = energy needed - energy released.",
                    "ΔH = 850 - 1100 = -250 kJ/mol.",
                    "The reaction is exothermic."
                ]
            },
            {
                question: "Explain why breaking chemical bonds is an endothermic process.",
                marks: 2,
                markScheme: [
                    "Energy must be supplied to overcome the attractive forces between atoms.",
                    "Therefore, energy is absorbed when bonds are broken."
                ]
            }
        ],
        "Chemical Reactions": [
            {
                question: "Explain, using collision theory, why increasing the concentration of a reactant increases the rate of reaction.",
                marks: 3,
                markScheme: [
                    "There are more reactant particles per unit volume.",
                    "Particles collide more frequently.",
                    "There are more successful collisions per unit time."
                ]
            },
            {
                question: "Explain why a catalyst increases the rate of a reaction without being used up.",
                marks: 2,
                markScheme: [
                    "It provides an alternative reaction pathway with lower activation energy.",
                    "It remains chemically unchanged at the end of the reaction."
                ]
            }
        ],
        "Acids, Bases and Salts": [
            {
                question: "Describe how to prepare pure, dry crystals of copper(II) sulfate from dilute sulfuric acid and copper(II) oxide.",
                marks: 4,
                markScheme: [
                    "Warm the dilute sulfuric acid.",
                    "Add excess copper(II) oxide until no more reacts.",
                    "Filter to remove excess solid.",
                    "Evaporate some water, cool to crystallise, then dry the crystals."
                ]
            },
            {
                question: "Explain why an excess of an insoluble base is added when preparing a soluble salt from an acid.",
                marks: 2,
                markScheme: [
                    "It ensures that all the acid is neutralised.",
                    "The unreacted excess solid can be removed by filtration."
                ]
            }
        ],
        "The Periodic Table": [
            {
                question: "Explain why the reactivity of Group 1 elements increases down the group.",
                marks: 3,
                markScheme: [
                    "The outer electron is further from the nucleus.",
                    "There is greater shielding by inner electron shells.",
                    "The outer electron is lost more easily."
                ]
            },
            {
                question: "Explain why noble gases are generally unreactive.",
                marks: 2,
                markScheme: [
                    "They have full outer electron shells.",
                    "They do not readily gain, lose or share electrons."
                ]
            }
        ],
        "Metals": [
            {
                question: "Explain why aluminium is extracted by electrolysis rather than reduction with carbon.",
                marks: 2,
                markScheme: [
                    "Aluminium is more reactive than carbon.",
                    "Carbon cannot remove oxygen from aluminium oxide."
                ]
            },
            {
                question: "Explain why steel is generally harder than pure iron.",
                marks: 2,
                markScheme: [
                    "Steel contains atoms of different sizes.",
                    "These distort the layers and make it more difficult for them to slide over each other."
                ]
            }
        ],
        "Air and Water": [
            {
                question: "Explain how nitrogen oxides are formed in car engines and describe one environmental effect.",
                marks: 3,
                markScheme: [
                    "High temperatures cause nitrogen and oxygen in air to react.",
                    "Nitrogen oxides are produced.",
                    "They contribute to acid rain or photochemical smog."
                ]
            },
            {
                question: "Describe how water can be purified on a large scale to make it suitable for drinking.",
                marks: 3,
                markScheme: [
                    "Filter the water to remove insoluble particles.",
                    "Sedimentation may be used to remove suspended solids.",
                    "Sterilise using chlorine, ozone or ultraviolet light."
                ]
            }
        ],
        "Sulfur": [
            {
                question: "Explain how sulfur dioxide contributes to acid rain and describe one effect of acid rain.",
                marks: 3,
                markScheme: [
                    "Sulfur dioxide dissolves in water and is oxidised in the atmosphere.",
                    "Acidic solutions form and fall as acid rain.",
                    "Acid rain damages aquatic ecosystems, plants or limestone buildings."
                ]
            },
            {
                question: "Describe one method used to reduce sulfur dioxide emissions from power stations.",
                marks: 2,
                markScheme: [
                    "Flue-gas desulfurisation uses an alkaline substance such as calcium oxide.",
                    "It reacts with and removes sulfur dioxide from waste gases."
                ]
            }
        ],
        "Carbonates": [
            {
                question: "A sample of calcium carbonate is heated strongly. Write the equation for the reaction and identify the type of reaction.",
                marks: 2,
                markScheme: [
                    "CaCO₃ → CaO + CO₂.",
                    "This is thermal decomposition."
                ]
            },
            {
                question: "Explain why limestone is used to neutralise acidic soil.",
                marks: 2,
                markScheme: [
                    "Calcium carbonate is basic and reacts with acids.",
                    "It reduces the acidity of the soil."
                ]
            }
        ],
        "Organic Chemistry": [
            {
                question: "An alkane has the molecular formula C₄H₁₀. Write its equation for complete combustion and identify the products.",
                marks: 3,
                markScheme: [
                    "C₄H₁₀ + 6.5O₂ → 4CO₂ + 5H₂O.",
                    "The products are carbon dioxide and water.",
                    "A whole-number equation may be written as 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O."
                ]
            },
            {
                question: "Explain why alkenes are more reactive than alkanes.",
                marks: 2,
                markScheme: [
                    "Alkenes contain a carbon-carbon double bond.",
                    "The double bond can open during addition reactions."
                ]
            }
        ],
        "Experimental Techniques": [
            {
                question: "A mixture contains sand, salt and water. Describe how to obtain dry samples of both sand and salt.",
                marks: 4,
                markScheme: [
                    "Filter the mixture to separate the sand from the salt solution.",
                    "Wash the sand with distilled water.",
                    "Dry the sand.",
                    "Evaporate the filtrate to concentrate it, allow crystals to form, then dry the salt."
                ]
            },
            {
                question: "In chromatography, a dye moves 6 cm while the solvent front moves 10 cm. Calculate the Rf value.",
                marks: 2,
                markScheme: [
                    "Rf = distance travelled by substance / distance travelled by solvent.",
                    "Rf = 6 / 10 = 0.6."
                ]
            }
        ]
    },

    "Biology": {
        "Characteristics and Classification": [
            {
                question: "Explain how the binomial naming system helps scientists identify organisms accurately.",
                marks: 3,
                markScheme: [
                    "Each organism has a two-part scientific name.",
                    "The first part identifies the genus and the second identifies the species.",
                    "The system provides a universal name and avoids confusion caused by local names."
                ]
            },
            {
                question: "Explain why organisms are classified using similarities in DNA as well as physical characteristics.",
                marks: 2,
                markScheme: [
                    "DNA similarities provide evidence of genetic relationships.",
                    "They can reveal evolutionary relationships that may not be obvious from appearance."
                ]
            }
        ],
        "Cell Structure": [
            {
                question: "A cell has a large number of mitochondria and ribosomes. Explain how these structures support its function.",
                marks: 3,
                markScheme: [
                    "Mitochondria are the site of aerobic respiration.",
                    "They release energy for cellular activities.",
                    "Ribosomes synthesise proteins needed by the cell."
                ]
            },
            {
                question: "Explain why a root hair cell has a long extension and many mitochondria.",
                marks: 3,
                markScheme: [
                    "The extension increases surface area for absorption.",
                    "This increases the rate of water and mineral ion uptake.",
                    "Mitochondria release energy for active transport of mineral ions."
                ]
            }
        ],
        "Movement In and Out of Cells": [
            {
                question: "Explain how the rate of diffusion is affected by temperature and concentration gradient.",
                marks: 3,
                markScheme: [
                    "Higher temperature gives particles more kinetic energy.",
                    "Particles move faster.",
                    "A steeper concentration gradient increases the net movement of particles."
                ]
            },
            {
                question: "A plant cell is placed in a concentrated sugar solution. Explain what happens to the cell.",
                marks: 3,
                markScheme: [
                    "Water moves out of the cell by osmosis.",
                    "The vacuole and cytoplasm shrink.",
                    "The cell membrane pulls away from the cell wall and the cell becomes plasmolysed."
                ]
            }
        ],
        "Biological Molecules": [
            {
                question: "Describe how to test a food sample for reducing sugar and explain the positive result.",
                marks: 3,
                markScheme: [
                    "Add Benedict's solution to the sample.",
                    "Heat the mixture in a hot water bath.",
                    "A positive result is a colour change from blue to green, yellow, orange or brick-red precipitate."
                ]
            },
            {
                question: "Explain why proteins are important for growth and repair in the human body.",
                marks: 2,
                markScheme: [
                    "Proteins provide amino acids.",
                    "Amino acids are used to build and repair tissues and make enzymes."
                ]
            }
        ],
        "Enzymes": [
            {
                question: "Explain how increasing temperature initially increases the rate of an enzyme-controlled reaction, and why very high temperatures reduce the rate.",
                marks: 3,
                markScheme: [
                    "Particles gain kinetic energy and move faster.",
                    "There are more frequent successful collisions between enzyme and substrate.",
                    "At high temperatures the enzyme denatures and its active site changes shape."
                ]
            },
            {
                question: "Explain why an enzyme is specific to its substrate.",
                marks: 2,
                markScheme: [
                    "The active site has a particular shape.",
                    "Only a substrate with a complementary shape can bind effectively."
                ]
            }
        ],
        "Plant Nutrition": [
            {
                question: "A plant is kept in darkness for 48 hours and then part of a leaf is exposed to light. Describe how to test whether photosynthesis has occurred in the exposed region.",
                marks: 4,
                markScheme: [
                    "Boil the leaf in water.",
                    "Heat it in ethanol in a water bath to remove chlorophyll.",
                    "Rinse the leaf in warm water and spread it on a white tile.",
                    "Add iodine solution; the exposed region turns blue-black if starch is present."
                ]
            },
            {
                question: "Explain why a lack of magnesium ions reduces the rate of photosynthesis.",
                marks: 2,
                markScheme: [
                    "Magnesium is needed to make chlorophyll.",
                    "Less chlorophyll reduces light absorption."
                ]
            }
        ],
        "Human Nutrition": [
            {
                question: "Explain how the structure of the small intestine makes it efficient at absorbing digested food.",
                marks: 4,
                markScheme: [
                    "Villi and microvilli provide a large surface area.",
                    "The epithelium is thin, giving a short diffusion distance.",
                    "A good blood supply maintains concentration gradients.",
                    "Epithelial cells contain mitochondria for active transport."
                ]
            },
            {
                question: "Explain why bile helps the digestion of fats even though it does not contain digestive enzymes.",
                marks: 2,
                markScheme: [
                    "Bile emulsifies fats into smaller droplets.",
                    "This increases the surface area available for lipase."
                ]
            }
        ],
        "Transport in Plants": [
            {
                question: "Explain how transpiration creates a pull that moves water from the roots to the leaves.",
                marks: 3,
                markScheme: [
                    "Water evaporates from mesophyll cells and diffuses out through stomata.",
                    "This lowers the water potential in the leaf and draws water from the xylem.",
                    "Cohesion between water molecules maintains a continuous column of water."
                ]
            },
            {
                question: "Explain how increasing wind speed can increase the rate of transpiration.",
                marks: 2,
                markScheme: [
                    "Wind removes water vapour from around the leaf.",
                    "This maintains a steep water vapour concentration gradient."
                ]
            }
        ],
        "Transport in Animals": [
            {
                question: "Explain how red blood cells are adapted to transport oxygen efficiently.",
                marks: 3,
                markScheme: [
                    "They contain haemoglobin which combines with oxygen.",
                    "They have a biconcave shape, giving a large surface area.",
                    "They lack a nucleus, allowing more space for haemoglobin."
                ]
            },
            {
                question: "Explain why the wall of the left ventricle is thicker than the wall of the right ventricle.",
                marks: 2,
                markScheme: [
                    "The left ventricle pumps blood around the entire body.",
                    "It needs to generate higher pressure than the right ventricle."
                ]
            }
        ],
        "Diseases and Immunity": [
            {
                question: "Explain how memory cells provide long-term protection after a person has recovered from an infection.",
                marks: 3,
                markScheme: [
                    "Memory cells remain in the body after the first infection.",
                    "They recognise the same antigen if it enters again.",
                    "They trigger a faster and greater production of antibodies."
                ]
            },
            {
                question: "Explain why antibiotics are ineffective against viral infections.",
                marks: 2,
                markScheme: [
                    "Viruses reproduce inside host cells and do not have the same cell structures as bacteria.",
                    "Antibiotics target bacterial structures or processes, not viruses."
                ]
            }
        ],
        "Gas Exchange": [
            {
                question: "Explain how alveoli maintain a steep concentration gradient for oxygen and carbon dioxide.",
                marks: 3,
                markScheme: [
                    "Ventilation continually replaces air in the alveoli.",
                    "Blood flow continually brings carbon dioxide-rich blood and carries oxygen away.",
                    "This maintains concentration gradients for diffusion."
                ]
            },
            {
                question: "Explain why smoking can reduce the efficiency of gas exchange.",
                marks: 3,
                markScheme: [
                    "Tar damages the cilia and increases mucus build-up.",
                    "Alveolar walls may be damaged, reducing surface area.",
                    "Carbon monoxide reduces the oxygen-carrying capacity of blood."
                ]
            }
        ],
        "Respiration": [
            {
                question: "Compare aerobic and anaerobic respiration in human muscle cells.",
                marks: 4,
                markScheme: [
                    "Aerobic respiration uses oxygen.",
                    "It releases much more energy from each glucose molecule.",
                    "Anaerobic respiration occurs without oxygen.",
                    "It produces lactic acid and releases less energy."
                ]
            },
            {
                question: "Explain why breathing rate remains high after vigorous exercise.",
                marks: 2,
                markScheme: [
                    "Extra oxygen is needed to help remove or process lactic acid.",
                    "This helps repay the oxygen debt."
                ]
            }
        ],
        "Excretion": [
            {
                question: "Explain how the kidneys help regulate the water content of the blood.",
                marks: 3,
                markScheme: [
                    "Blood is filtered in the kidney nephrons.",
                    "Useful substances and required water are selectively reabsorbed.",
                    "The amount of water reabsorbed is adjusted according to the body's needs."
                ]
            },
            {
                question: "Explain why urea is produced in the liver.",
                marks: 2,
                markScheme: [
                    "Excess amino acids are broken down by deamination.",
                    "Ammonia is converted into urea because ammonia is toxic."
                ]
            }
        ],
        "Coordination and Response": [
            {
                question: "Explain the role of the nervous system in producing a rapid response to a stimulus.",
                marks: 3,
                markScheme: [
                    "Receptors detect changes in the environment.",
                    "Electrical impulses travel through neurones to the central nervous system.",
                    "Motor impulses travel to effectors to produce a response."
                ]
            },
            {
                question: "Explain why reflex actions are faster than conscious responses.",
                marks: 2,
                markScheme: [
                    "The pathway involves a short reflex arc.",
                    "The response does not require conscious processing by the brain before it begins."
                ]
            }
        ],
        "Drugs": [
            {
                question: "Explain the difference between a medicinal drug and an illegal recreational drug.",
                marks: 2,
                markScheme: [
                    "Medicinal drugs are used to prevent or treat disease under appropriate guidance.",
                    "Recreational drugs are taken for their effects on the body or mind and may carry health risks."
                ]
            },
            {
                question: "Explain how antibiotic resistance can develop in a bacterial population.",
                marks: 3,
                markScheme: [
                    "Random mutations may produce resistant bacteria.",
                    "Antibiotics kill susceptible bacteria while resistant bacteria survive.",
                    "Resistant bacteria reproduce and pass on resistance."
                ]
            }
        ],
        "Reproduction": [
            {
                question: "Explain the advantages of sexual reproduction in producing variation among offspring.",
                marks: 3,
                markScheme: [
                    "Gametes are produced by meiosis.",
                    "Fertilisation combines genetic material from two parents.",
                    "Offspring have different combinations of alleles."
                ]
            },
            {
                question: "Explain how the placenta allows exchange between the mother and fetus while keeping their blood separate.",
                marks: 3,
                markScheme: [
                    "The placenta has a large surface area and a thin exchange barrier.",
                    "Oxygen and nutrients diffuse from maternal blood to fetal blood.",
                    "Carbon dioxide and other wastes pass from fetal blood to maternal blood."
                ]
            }
        ],
        "Inheritance": [
            {
                question: "In a genetic cross between two heterozygous tall plants (Tt × Tt), where T is dominant, determine the expected genotype and phenotype ratios.",
                marks: 4,
                markScheme: [
                    "Possible offspring genotypes: TT, Tt, Tt and tt.",
                    "Genotype ratio = 1 TT : 2 Tt : 1 tt.",
                    "TT and Tt are tall.",
                    "Phenotype ratio = 3 tall : 1 short."
                ]
            },
            {
                question: "Explain the difference between genotype and phenotype.",
                marks: 2,
                markScheme: [
                    "Genotype is the alleles an organism possesses.",
                    "Phenotype is the observable characteristic resulting from genotype and environmental influences."
                ]
            }
        ],
        "Variation and Selection": [
            {
                question: "Explain how natural selection can lead to the evolution of a population over many generations.",
                marks: 4,
                markScheme: [
                    "Individuals in a population show genetic variation.",
                    "Some individuals have advantageous characteristics.",
                    "They are more likely to survive and reproduce.",
                    "They pass on their alleles, increasing the frequency of advantageous alleles over generations."
                ]
            },
            {
                question: "Explain why variation caused by environmental factors is not usually inherited.",
                marks: 2,
                markScheme: [
                    "Environmental changes do not usually alter the genes in reproductive cells.",
                    "Only genetic information passed through gametes is inherited."
                ]
            }
        ],
        "Organisms and Their Environment": [
            {
                question: "Explain why only a small proportion of energy is transferred from one trophic level to the next.",
                marks: 3,
                markScheme: [
                    "Energy is lost as heat during respiration.",
                    "Some parts of organisms are not eaten or digested.",
                    "Energy is lost in waste materials."
                ]
            },
            {
                question: "Explain how deforestation can disrupt a food web.",
                marks: 3,
                markScheme: [
                    "Habitats are destroyed and populations may decrease.",
                    "Food sources become less available for consumers.",
                    "Changes in one population can affect other populations in the food web."
                ]
            }
        ],
        "Biotechnology": [
            {
                question: "Explain why microorganisms are useful in industrial fermentation.",
                marks: 3,
                markScheme: [
                    "Microorganisms reproduce rapidly.",
                    "They can produce useful substances such as enzymes or food products.",
                    "Fermenters allow temperature, pH and oxygen conditions to be controlled."
                ]
            },
            {
                question: "Explain why sterile conditions are maintained in a fermenter.",
                marks: 2,
                markScheme: [
                    "To prevent contamination by unwanted microorganisms.",
                    "Contamination could reduce product yield or produce harmful substances."
                ]
            }
        ]
    },

   
"Mathematics": {
    "Number": [
        {
            question: "A jacket costs $240. Its price is increased by 15% and then reduced by 20%. Calculate its final price.",
            marks: 3,
            markScheme: [
                "After 15% increase: 240 × 1.15 = 276.",
                "After 20% reduction: 276 × 0.80.",
                "Final price = $220.80."
            ]
        },
        {
            question: "Express 0.0000725 in standard form and calculate (3 × 10⁵) × (4 × 10⁻³). Give your answer in standard form.",
            marks: 3,
            markScheme: [
                "0.0000725 = 7.25 × 10⁻⁵.",
                "Multiply the numbers: 3 × 4 = 12.",
                "Multiply powers: 10⁵ × 10⁻³ = 10². Answer = 1.2 × 10³."
            ]
        }
    ],

    "Algebra and Graphs": [
        {
            question: "Solve the simultaneous equations: 2x + 3y = 13 and 3x - y = 3.",
            marks: 4,
            markScheme: [
                "From 3x - y = 3, y = 3x - 3.",
                "Substitute: 2x + 3(3x - 3) = 13.",
                "11x = 22, so x = 2.",
                "y = 3(2) - 3 = 3. Therefore x = 2, y = 3."
            ]
        },
        {
            question: "A quadratic function is given by y = x² - 4x - 5. Find its roots and the coordinates of its turning point.",
            marks: 4,
            markScheme: [
                "Factorise: y = (x - 5)(x + 1).",
                "Roots are x = 5 and x = -1.",
                "The turning point x-coordinate is -b/2a = 4/2 = 2.",
                "When x = 2, y = 4 - 8 - 5 = -9. Turning point = (2, -9)."
            ]
        }
    ],

    "Coordinate Geometry": [
        {
            question: "Find the equation of the straight line passing through A(2, 3) and B(6, 11).",
            marks: 3,
            markScheme: [
                "Gradient = (11 - 3) / (6 - 2) = 2.",
                "Use y = mx + c: 3 = 2(2) + c.",
                "c = -1. Equation: y = 2x - 1."
            ]
        },
        {
            question: "Find the midpoint and length of the line segment joining P(-2, 4) and Q(4, 12).",
            marks: 4,
            markScheme: [
                "Midpoint = ((-2 + 4)/2, (4 + 12)/2).",
                "Midpoint = (1, 8).",
                "Distance = √[(4 - (-2))² + (12 - 4)²].",
                "Distance = √(36 + 64) = √100 = 10 units."
            ]
        }
    ],

    "Geometry": [
        {
            question: "The interior angle of a regular polygon is 156°. Calculate the number of sides of the polygon.",
            marks: 3,
            markScheme: [
                "Exterior angle = 180° - 156° = 24°.",
                "Sum of exterior angles = 360°.",
                "Number of sides = 360 / 24 = 15."
            ]
        },
        {
            question: "Two triangles are similar. Their corresponding sides are in the ratio 3:5. If the area of the smaller triangle is 54 cm², calculate the area of the larger triangle.",
            marks: 3,
            markScheme: [
                "Area scale factor = 5² / 3² = 25/9.",
                "Larger area = 54 × 25/9.",
                "Larger area = 150 cm²."
            ]
        }
    ],

    "Mensuration": [
        {
            question: "A cylinder has radius 4 cm and height 10 cm. Calculate its volume and total surface area. Give your answers in terms of π.",
            marks: 4,
            markScheme: [
                "Volume = πr²h = π × 4² × 10.",
                "Volume = 160π cm³.",
                "Total surface area = 2πr² + 2πrh.",
                "Total surface area = 32π + 80π = 112π cm²."
            ]
        },
        {
            question: "A cone has radius 3 cm and perpendicular height 4 cm. Calculate its volume and slant height.",
            marks: 4,
            markScheme: [
                "Volume = ⅓πr²h.",
                "Volume = ⅓ × π × 9 × 4 = 12π cm³.",
                "Slant height = √(3² + 4²).",
                "Slant height = 5 cm."
            ]
        }
    ],

    "Trigonometry": [
        {
            question: "A ladder 8 m long rests against a vertical wall. It makes an angle of 65° with the horizontal ground. Calculate the height reached by the ladder.",
            marks: 3,
            markScheme: [
                "Height is opposite the 65° angle.",
                "sin 65° = height / 8.",
                "Height = 8 × sin 65° ≈ 7.25 m."
            ]
        },
        {
            question: "In triangle ABC, AB = 7 cm, AC = 9 cm and angle BAC = 60°. Calculate the length of BC.",
            marks: 3,
            markScheme: [
                "Use the cosine rule: BC² = AB² + AC² - 2(AB)(AC)cos 60°.",
                "BC² = 49 + 81 - 126 × 0.5 = 67.",
                "BC = √67 ≈ 8.19 cm."
            ]
        }
    ],

    "Transformations and Vectors": [
        {
            question: "A point P(3, -2) is translated by the vector (4, 5) and then reflected in the x-axis. Find its final coordinates.",
            marks: 3,
            markScheme: [
                "After translation: (3 + 4, -2 + 5) = (7, 3).",
                "Reflection in the x-axis changes the sign of the y-coordinate.",
                "Final coordinates = (7, -3)."
            ]
        },
        {
            question: "Given vector a = (3, 2) and vector b = (-1, 4), find 2a + 3b.",
            marks: 3,
            markScheme: [
                "2a = (6, 4).",
                "3b = (-3, 12).",
                "2a + 3b = (3, 16)."
            ]
        }
    ],

    "Probability": [
        {
            question: "A bag contains 5 red, 3 blue and 2 green balls. Two balls are selected at random without replacement. Calculate the probability that both balls are red.",
            marks: 3,
            markScheme: [
                "Probability of first red = 5/10.",
                "Probability of second red = 4/9.",
                "Probability = 5/10 × 4/9 = 2/9."
            ]
        },
        {
            question: "Events A and B are independent. P(A) = 0.4 and P(B) = 0.7. Calculate P(A and B) and P(A or B).",
            marks: 3,
            markScheme: [
                "P(A and B) = 0.4 × 0.7 = 0.28.",
                "P(A or B) = P(A) + P(B) - P(A and B).",
                "P(A or B) = 0.4 + 0.7 - 0.28 = 0.82."
            ]
        }
    ],

    "Statistics": [
        {
            question: "The values 4, 6, 8, 10 and 12 have frequencies 2, 3, 4, 3 and 2 respectively. Calculate the mean.",
            marks: 3,
            markScheme: [
                "Total frequency = 2 + 3 + 4 + 3 + 2 = 14.",
                "Sum of fx = (4×2) + (6×3) + (8×4) + (10×3) + (12×2) = 108.",
                "Mean = 108 / 14 ≈ 7.71."
            ]
        },
        {
            question: "Explain the difference between positive correlation and negative correlation. Give one example of each.",
            marks: 3,
            markScheme: [
                "Positive correlation means both variables tend to increase together.",
                "Negative correlation means one variable tends to decrease as the other increases.",
                "Examples: height and shoe size (positive); speed and journey time for a fixed distance (negative)."
            ]
        }
    ]
}
};

// CLASSBRIDGE ANNOUNCEMENT CAROUSEL
const announcements = [
    "Welcome to ClassBridge! Keep learning and growing.",
    "New IGCSE Extended topical questions are now available!",
    "Practise chapter-wise questions and check with the ms.",
    "Stay consistent. Small steps lead to big achievements.",
    "Explore your subjects and make the most of your study space.",
    "Your next achievement starts with today's revision!"
];

let announcementIndex = 0;

const announcementText = document.getElementById("announcement-text");
const previousAnnouncement = document.getElementById("announcement-prev");
const nextAnnouncement = document.getElementById("announcement-next");

if (announcementText && previousAnnouncement && nextAnnouncement) {

    function showAnnouncement() {
        announcementText.textContent =
            announcements[announcementIndex];
    }

    previousAnnouncement.addEventListener("click", function () {
        announcementIndex =
            (announcementIndex - 1 + announcements.length) % announcements.length;

        showAnnouncement();
    });

    nextAnnouncement.addEventListener("click", function () {
        announcementIndex =
            (announcementIndex + 1) % announcements.length;

        showAnnouncement();
    });

    showAnnouncement();

    setInterval(function () {
        announcementIndex =
            (announcementIndex + 1) % announcements.length;

        showAnnouncement();
    }, 7000);
}


// ==========================================
// NEW IGCSE TOPICAL QUESTIONS
// ==========================================

const newIGCSETopicalQuestions = {
    "Psychology": {
        "Memory and Forgetting": [{
            question: "Explain the difference between short-term memory and long-term memory. [4]",
            marks: 4,
            markScheme: [
                "Short-term memory stores information for a brief period.",
                "Short-term memory has limited capacity.",
                "Long-term memory stores information over a longer period.",
                "Long-term memory has a much greater capacity."
            ]
        }],
        "Sleep and Dreams": [{
            question: "Describe two functions of sleep. [4]",
            marks: 4,
            markScheme: [
                "Sleep allows the body to rest and recover.",
                "Sleep supports memory consolidation and learning.",
                "Sleep contributes to physical restoration.",
                "Any two functions explained."
            ]
        }],
        "Prosocial Behaviour": [{
            question: "Explain two factors that may influence prosocial behaviour. [4]",
            marks: 4,
            markScheme: [
                "Empathy can increase the likelihood of helping.",
                "Situational factors can influence whether someone offers help.",
                "Social norms can encourage helping behaviour.",
                "Any two factors explained."
            ]
        }],
        "Visual Perception": [{
            question: "Explain the difference between bottom-up and top-down processing. [4]",
            marks: 4,
            markScheme: [
                "Bottom-up processing begins with sensory information.",
                "Information is processed from basic features.",
                "Top-down processing uses prior knowledge and expectations.",
                "Expectations influence interpretation of visual information."
            ]
        }],
        "Motivation and Needs": [{
            question: "Explain how intrinsic and extrinsic motivation differ. [4]",
            marks: 4,
            markScheme: [
                "Intrinsic motivation comes from personal interest or enjoyment.",
                "The activity itself provides satisfaction.",
                "Extrinsic motivation comes from external rewards or consequences.",
                "Examples of rewards include grades or prizes."
            ]
        }],
        "Language Development": [{
            question: "Describe two factors that influence language development in children. [4]",
            marks: 4,
            markScheme: [
                "Interaction with caregivers provides language exposure.",
                "Social interaction supports communication development.",
                "Cognitive development supports language learning.",
                "Any two factors explained."
            ]
        }],
        "Research Methods": [{
            question: "Explain the difference between an experiment and an observation. [4]",
            marks: 4,
            markScheme: [
                "An experiment involves manipulating an independent variable.",
                "An experiment measures its effect on a dependent variable.",
                "An observation involves systematically watching behaviour.",
                "An observation does not necessarily involve manipulating variables."
            ]
        }]
    },

    "Hindi as a Second Language": {
        "Reading Comprehension": [{
            question: "Read a Hindi passage about school life. Identify its main idea and explain two supporting details from the passage. [4]",
            marks: 4,
            markScheme: [
                "Correctly identifies the main idea.",
                "Identifies a relevant supporting detail.",
                "Identifies a second relevant supporting detail.",
                "Explanations are accurate and based on the passage."
            ]
        }],
        "Writing Skills": [{
            question: "Write a Hindi email to a friend describing your recent school trip. Include where you went, what you did and your opinion. [6]",
            marks: 6,
            markScheme: [
                "Appropriate email format and greeting.",
                "Relevant description of the destination.",
                "Description of activities.",
                "Personal opinions and feelings.",
                "Appropriate vocabulary and grammar.",
                "Clear organisation and accurate Hindi."
            ]
        }],
        "Listening Skills": [{
            question: "After listening to a Hindi conversation about daily routines, identify four details about the speakers' activities. [4]",
            marks: 4,
            markScheme: [
                "One correct detail about a daily activity.",
                "Second correct detail.",
                "Third correct detail.",
                "Fourth correct detail."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Correct the grammatical errors in four Hindi sentences involving verb agreement, tense and postpositions. [4]",
            marks: 4,
            markScheme: [
                "Correct verb agreement.",
                "Correct tense.",
                "Correct postposition.",
                "Correct sentence construction."
            ]
        }],
        "Everyday Communication": [{
            question: "Write a short Hindi dialogue between a customer and a shopkeeper buying school supplies. [6]",
            marks: 6,
            markScheme: [
                "Appropriate greeting.",
                "Clear request for items.",
                "Relevant questions about prices.",
                "Appropriate responses.",
                "Suitable everyday vocabulary.",
                "Grammatically clear dialogue."
            ]
        }]
    },

    "French – Foreign Language": {
        "Everyday Activities": [{
            question: "Write a paragraph in French describing your typical weekday and weekend activities. [6]",
            marks: 6,
            markScheme: [
                "Describes weekday activities.",
                "Describes weekend activities.",
                "Uses appropriate present-tense verbs.",
                "Uses time expressions.",
                "Uses relevant vocabulary.",
                "Writing is clear and grammatically accurate."
            ]
        }],
        "Personal and Social Life": [{
            question: "Describe your family and explain what you enjoy doing with your friends in French. [6]",
            marks: 6,
            markScheme: [
                "Relevant description of family.",
                "Information about friends.",
                "Activities described.",
                "Appropriate adjectives.",
                "Suitable vocabulary.",
                "Accurate sentence construction."
            ]
        }],
        "The World Around Us": [{
            question: "Describe an environmental problem in your local area and suggest two solutions in French. [6]",
            marks: 6,
            markScheme: [
                "Identifies an environmental problem.",
                "Describes its effects.",
                "Suggests a relevant solution.",
                "Suggests a second solution.",
                "Uses appropriate environmental vocabulary.",
                "Communicates ideas clearly in French."
            ]
        }],
        "The World of Work": [{
            question: "Write about a job you would like to do in the future and explain why. [6]",
            marks: 6,
            markScheme: [
                "Identifies a future career.",
                "Describes the job.",
                "Explains personal reasons.",
                "Mentions relevant qualifications or skills.",
                "Uses appropriate future-tense structures.",
                "Writing is clear."
            ]
        }],
        "The International World": [{
            question: "Describe a country you would like to visit and explain what you would do there. [6]",
            marks: 6,
            markScheme: [
                "Identifies a country.",
                "Describes its attractions.",
                "Mentions activities.",
                "Explains reasons for visiting.",
                "Uses appropriate travel vocabulary.",
                "Communicates clearly."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Rewrite four French sentences using the correct articles, adjective agreements, verb conjugations and prepositions. [4]",
            marks: 4,
            markScheme: [
                "Correct article usage.",
                "Correct adjective agreement.",
                "Correct verb conjugation.",
                "Correct preposition usage."
            ]
        }]
    },

    "First Language English (FLE)": {
        "Reading Comprehension": [{
            question: "Read an unseen passage and explain four details that reveal the writer's attitude towards the main subject. [8]",
            marks: 8,
            markScheme: [
                "Identifies a relevant detail.",
                "Explains its meaning.",
                "Identifies a second relevant detail.",
                "Explains its significance.",
                "Identifies a third relevant detail.",
                "Explains its significance.",
                "Identifies a fourth relevant detail.",
                "Supports interpretations with evidence."
            ]
        }],
        "Understanding Writer's Effects": [{
            question: "Explain how a writer uses imagery and language to create an atmosphere of suspense in an unseen passage. [6]",
            marks: 6,
            markScheme: [
                "Identifies relevant language choices.",
                "Uses appropriate textual evidence.",
                "Explains the meaning of selected words.",
                "Analyses imagery or figurative language.",
                "Explains the effect on the reader.",
                "Develops a clear interpretation."
            ]
        }],
        "Directed Writing": [{
            question: "Write a formal letter responding to a proposal to introduce longer school hours. Present your views and support them with evidence. [12]",
            marks: 12,
            markScheme: [
                "Appropriate formal format.",
                "Clear introduction.",
                "Relevant argument supporting a position.",
                "Developed explanation of an argument.",
                "Relevant counterargument.",
                "Logical organisation.",
                "Appropriate register.",
                "Persuasive language.",
                "Relevant supporting examples.",
                "Clear conclusion.",
                "Accurate vocabulary.",
                "Accurate grammar and punctuation."
            ]
        }],
        "Composition": [{
            question: "Write a descriptive composition entitled 'The Unexpected Arrival'. [15]",
            marks: 15,
            markScheme: [
                "Engaging opening.",
                "Clear descriptive focus.",
                "Effective sensory details.",
                "Appropriate imagery.",
                "Varied vocabulary.",
                "Effective sentence structures.",
                "Coherent organisation.",
                "Consistent tone.",
                "Effective paragraphing.",
                "Controlled pacing.",
                "Strong development of ideas.",
                "Accurate grammar.",
                "Accurate punctuation.",
                "Appropriate ending.",
                "Overall effectiveness."
            ]
        }],
        "Vocabulary and Language Skills": [{
            question: "Rewrite four sentences to improve precision, vary sentence structures and correct grammatical errors. [4]",
            marks: 4,
            markScheme: [
                "Improves vocabulary precision.",
                "Uses an effective sentence variation.",
                "Corrects grammatical errors.",
                "Maintains the original meaning."
            ]
        }]
    },

    "English as a Second Language (ESL)": {
        "Reading": [{
            question: "Read an unseen passage and identify four facts about the topic using information from the text. [4]",
            marks: 4,
            markScheme: [
                "First accurate fact.",
                "Second accurate fact.",
                "Third accurate fact.",
                "Fourth accurate fact."
            ]
        }],
        "Writing": [{
            question: "Write an article for your school magazine about the benefits of learning a new language. [8]",
            marks: 8,
            markScheme: [
                "Appropriate article format.",
                "Clear introduction.",
                "First relevant benefit.",
                "Explanation of the benefit.",
                "Second relevant benefit.",
                "Supporting examples.",
                "Appropriate vocabulary and organisation.",
                "Accurate grammar."
            ]
        }],
        "Listening": [{
            question: "After listening to a conversation about a school event, identify four relevant details. [4]",
            marks: 4,
            markScheme: [
                "First correct detail.",
                "Second correct detail.",
                "Third correct detail.",
                "Fourth correct detail."
            ]
        }],
        "Speaking": [{
            question: "Describe a memorable event and explain why it was important to you. [6]",
            marks: 6,
            markScheme: [
                "Identifies the event.",
                "Provides relevant background.",
                "Describes what happened.",
                "Explains personal feelings.",
                "Gives reasons for its importance.",
                "Communicates ideas clearly."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Correct four sentences containing errors in tense, subject-verb agreement, articles and prepositions. [4]",
            marks: 4,
            markScheme: [
                "Correct tense.",
                "Correct subject-verb agreement.",
                "Correct article.",
                "Correct preposition."
            ]
        }],
        "Everyday Communication": [{
            question: "Write a dialogue between two students arranging a study session. Include the time, location and subjects they will study. [6]",
            marks: 6,
            markScheme: [
                "Appropriate opening.",
                "Suggests a time.",
                "Suggests a location.",
                "Discusses subjects.",
                "Responds appropriately.",
                "Uses clear everyday English."
            ]
        }]
    }
};

// Add new IGCSE subjects to both existing databases.
// Existing subjects and questions are preserved.
Object.assign(igcseTopicalQuestions, newIGCSETopicalQuestions);
Object.assign(igcseExtendedTopicalQuestions, newIGCSETopicalQuestions);










// ==========================================
// NEW AS LEVEL TOPICAL QUESTIONS
// ==========================================

const newASLevelTopicalQuestions = {

    "Hindi Language": {
        "Reading Comprehension": [{
            question: "Read an unseen Hindi passage and explain its main argument using four relevant details. [8]",
            marks: 8,
            markScheme: [
                "Identifies the main argument.",
                "Identifies a relevant detail.",
                "Explains the detail.",
                "Identifies a second detail.",
                "Explains the second detail.",
                "Identifies a third detail.",
                "Identifies a fourth detail.",
                "Uses accurate evidence from the passage."
            ]
        }],
        "Directed Writing": [{
            question: "विद्यालय में खेलकूद के महत्व पर प्रधानाचार्य को एक औपचारिक पत्र लिखिए। [10]",
            marks: 10,
            markScheme: [
                "Uses an appropriate formal format.",
                "Introduces the subject clearly.",
                "Explains the importance of sports.",
                "Discusses physical benefits.",
                "Discusses mental and social benefits.",
                "Provides relevant examples.",
                "Presents arguments logically.",
                "Uses appropriate formal vocabulary.",
                "Uses accurate Hindi grammar.",
                "Provides a suitable conclusion."
            ]
        }],
        "Essay Writing": [{
            question: "क्या आधुनिक तकनीक ने विद्यार्थियों की शिक्षा को बेहतर बनाया है? अपने विचारों सहित निबंध लिखिए। [10]",
            marks: 10,
            markScheme: [
                "Clear introduction.",
                "Establishes a relevant viewpoint.",
                "Develops a supporting argument.",
                "Provides relevant examples.",
                "Discusses possible disadvantages.",
                "Considers an alternative viewpoint.",
                "Uses logical paragraphing.",
                "Uses varied vocabulary.",
                "Uses accurate grammar.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Translation": [{
            question: "Translate a short English passage about education, technology and daily life into accurate, natural Hindi. [6]",
            marks: 6,
            markScheme: [
                "Accurate transfer of meaning.",
                "Correct vocabulary.",
                "Correct tense usage.",
                "Correct grammatical structures.",
                "Natural Hindi expressions.",
                "Maintains the original meaning."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Correct six Hindi sentences containing errors in verb forms, sentence structure, agreement and vocabulary. [6]",
            marks: 6,
            markScheme: [
                "Correct verb form.",
                "Correct agreement.",
                "Correct sentence structure.",
                "Appropriate vocabulary.",
                "Correct grammatical construction.",
                "Maintains intended meaning."
            ]
        }],
        "Language Analysis": [{
            question: "Analyse how a Hindi writer uses vocabulary, tone and sentence structure to communicate an argument. [8]",
            marks: 8,
            markScheme: [
                "Identifies the writer's purpose.",
                "Identifies relevant vocabulary.",
                "Explains vocabulary choices.",
                "Identifies the tone.",
                "Explains how tone influences meaning.",
                "Analyses sentence structure.",
                "Uses relevant textual evidence.",
                "Provides a developed interpretation."
            ]
        }]
    },

    "Hindi Literature": {
        "Prose": [{
            question: "Analyse how a prose writer develops the central conflict in a literary extract. [10]",
            marks: 10,
            markScheme: [
                "Identifies the central conflict.",
                "Explains the situation.",
                "Analyses character behaviour.",
                "Uses textual evidence.",
                "Discusses narrative techniques.",
                "Analyses language choices.",
                "Explains the development of tension.",
                "Considers the reader's response.",
                "Provides a developed interpretation.",
                "Uses clear analytical writing."
            ]
        }],
        "Poetry": [{
            question: "Analyse how imagery, rhythm and language contribute to the meaning of a Hindi poem. [10]",
            marks: 10,
            markScheme: [
                "Identifies the central theme.",
                "Identifies relevant imagery.",
                "Explains imagery.",
                "Analyses vocabulary.",
                "Discusses rhythm or sound.",
                "Explains the poet's tone.",
                "Uses textual evidence.",
                "Explains emotional impact.",
                "Develops an interpretation.",
                "Uses appropriate literary terminology."
            ]
        }],
        "Literary Analysis": [{
            question: "Analyse how a writer uses literary techniques to communicate the main ideas of a text. [10]",
            marks: 10,
            markScheme: [
                "Identifies the main ideas.",
                "Identifies literary techniques.",
                "Explains a relevant technique.",
                "Analyses language choices.",
                "Uses textual evidence.",
                "Discusses structure.",
                "Explains the writer's purpose.",
                "Discusses the reader's response.",
                "Develops a coherent argument.",
                "Uses appropriate terminology."
            ]
        }],
        "Themes and Characters": [{
            question: "Discuss how a central character represents one of the major themes in a literary work. [10]",
            marks: 10,
            markScheme: [
                "Identifies the character.",
                "Identifies a major theme.",
                "Explains the character's role.",
                "Discusses relevant events.",
                "Analyses character development.",
                "Uses textual evidence.",
                "Explains the relationship between character and theme.",
                "Considers the writer's message.",
                "Develops a clear argument.",
                "Uses relevant literary terminology."
            ]
        }],
        "Language and Style": [{
            question: "Explain how a writer's choice of language and style creates a particular atmosphere in a literary extract. [8]",
            marks: 8,
            markScheme: [
                "Identifies the atmosphere.",
                "Identifies relevant vocabulary.",
                "Explains word choices.",
                "Analyses imagery.",
                "Discusses sentence structure.",
                "Uses textual evidence.",
                "Explains the reader's response.",
                "Provides a developed analysis."
            ]
        }],
        "Critical Appreciation": [{
            question: "Evaluate the effectiveness of a literary work in communicating its central message. Support your answer with textual references. [10]",
            marks: 10,
            markScheme: [
                "Identifies the central message.",
                "Demonstrates understanding of the work.",
                "Discusses relevant literary techniques.",
                "Uses textual evidence.",
                "Analyses language.",
                "Discusses structure.",
                "Evaluates effectiveness.",
                "Considers alternative interpretations.",
                "Develops a supported judgement.",
                "Presents a coherent conclusion."
            ]
        }]
    },

    "French Language": {
        "Reading Comprehension": [{
            question: "Read an unseen French passage and explain its main argument using four relevant details. [8]",
            marks: 8,
            markScheme: [
                "Identifies the main argument.",
                "Identifies a relevant detail.",
                "Explains its meaning.",
                "Identifies another detail.",
                "Explains the second detail.",
                "Identifies further supporting information.",
                "Uses appropriate textual evidence.",
                "Provides a clear interpretation."
            ]
        }],
        "Essay Writing": [{
            question: "Rédigez un essai sur les avantages et les inconvénients des réseaux sociaux chez les jeunes. [10]",
            marks: 10,
            markScheme: [
                "Clear introduction.",
                "Presents advantages.",
                "Explains advantages.",
                "Presents disadvantages.",
                "Explains disadvantages.",
                "Uses relevant examples.",
                "Develops a personal viewpoint.",
                "Uses logical organisation.",
                "Uses accurate French.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Translation": [{
            question: "Translate a passage about education, technology and social life from English into natural French. [6]",
            marks: 6,
            markScheme: [
                "Accurate meaning.",
                "Correct vocabulary.",
                "Correct verb forms.",
                "Correct grammatical structures.",
                "Natural French expressions.",
                "Maintains the original message."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Correct six French sentences containing errors in tense, agreement, articles and pronouns. [6]",
            marks: 6,
            markScheme: [
                "Correct tense.",
                "Correct adjective agreement.",
                "Correct article.",
                "Correct pronoun.",
                "Correct sentence structure.",
                "Maintains intended meaning."
            ]
        }],
        "Listening and Speaking Skills": [{
            question: "Prepare a spoken response in French describing an important social issue and suggesting possible solutions. [8]",
            marks: 8,
            markScheme: [
                "Introduces the issue.",
                "Explains its importance.",
                "Provides relevant examples.",
                "Discusses its effects.",
                "Suggests a solution.",
                "Suggests another solution.",
                "Uses appropriate French vocabulary.",
                "Communicates ideas coherently."
            ]
        }],
        "Language Analysis": [{
            question: "Analyse how a French writer uses tone, vocabulary and sentence structures to influence readers. [8]",
            marks: 8,
            markScheme: [
                "Identifies the writer's purpose.",
                "Identifies relevant vocabulary.",
                "Explains vocabulary choices.",
                "Identifies tone.",
                "Explains the effect of tone.",
                "Analyses sentence structures.",
                "Uses textual evidence.",
                "Develops an interpretation."
            ]
        }]
    },

    "Psychology": {
        "Research Methods": [{
            question: "Explain the difference between independent measures and repeated measures experimental designs. [6]",
            marks: 6,
            markScheme: [
                "Independent measures use different participants in each condition.",
                "Repeated measures use the same participants in each condition.",
                "Independent measures avoid order effects.",
                "Repeated measures control participant variables.",
                "Independent measures may have participant differences.",
                "Repeated measures may have order effects."
            ]
        }],
        "Core Studies": [{
            question: "Explain how a psychological core study can be evaluated in terms of validity, reliability and generalisability. [8]",
            marks: 8,
            markScheme: [
                "Identifies the study's aim or procedure.",
                "Explains validity.",
                "Applies validity to the study.",
                "Explains reliability.",
                "Applies reliability to the study.",
                "Explains generalisability.",
                "Discusses a relevant limitation or strength.",
                "Provides a supported evaluation."
            ]
        }],
        "Approaches and Perspectives": [{
            question: "Compare the behaviourist and cognitive approaches to explaining human behaviour. [8]",
            marks: 8,
            markScheme: [
                "Explains the behaviourist approach.",
                "Discusses learning through conditioning.",
                "Explains the cognitive approach.",
                "Discusses internal mental processes.",
                "Identifies a difference.",
                "Identifies a similarity or further difference.",
                "Uses relevant psychological terminology.",
                "Provides a clear comparison."
            ]
        }],
        "Psychological Concepts": [{
            question: "Explain the relationship between stress and performance using a psychological theory. [6]",
            marks: 6,
            markScheme: [
                "Defines stress or arousal.",
                "Explains the relationship with performance.",
                "Identifies an appropriate theory.",
                "Explains the theory.",
                "Provides a relevant example.",
                "Applies the theory to performance."
            ]
        }],
        "Applications of Psychology": [{
            question: "Discuss how psychological research can be applied to improve learning in schools. [8]",
            marks: 8,
            markScheme: [
                "Identifies a relevant psychological concept.",
                "Explains its relevance to learning.",
                "Provides a classroom application.",
                "Discusses a possible benefit.",
                "Provides another application.",
                "Discusses possible limitations.",
                "Uses psychological terminology.",
                "Provides a reasoned conclusion."
            ]
        }]
    },

    "English General Paper": {
        "The Environment": [{
            question: "To what extent should governments prioritise environmental protection over economic development? [20]",
            marks: 20,
            markScheme: [
                "Clear understanding of the issue.",
                "Developed argument for environmental protection.",
                "Relevant examples.",
                "Developed discussion of economic development.",
                "Considers competing priorities.",
                "Evaluates government responsibilities.",
                "Considers different perspectives.",
                "Logical organisation.",
                "Clear and relevant conclusion.",
                "Accurate expression and vocabulary."
            ]
        }],
        "Science and Technology": [{
            question: "Does technological progress always improve the quality of human life? [20]",
            marks: 20,
            markScheme: [
                "Clear position.",
                "Explains technological benefits.",
                "Uses relevant examples.",
                "Discusses possible disadvantages.",
                "Considers social consequences.",
                "Considers ethical concerns.",
                "Evaluates different perspectives.",
                "Develops a balanced argument.",
                "Logical structure.",
                "Supported conclusion."
            ]
        }],
        "Education": [{
            question: "Should examinations be replaced by continuous assessment in schools? [20]",
            marks: 20,
            markScheme: [
                "Understands the assessment debate.",
                "Explains benefits of examinations.",
                "Explains limitations of examinations.",
                "Discusses continuous assessment.",
                "Provides relevant examples.",
                "Considers fairness.",
                "Considers academic standards.",
                "Evaluates alternative viewpoints.",
                "Develops a clear argument.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Society and Culture": [{
            question: "How far does globalisation threaten local cultures and traditions? [20]",
            marks: 20,
            markScheme: [
                "Defines the relevant issue.",
                "Explains cultural globalisation.",
                "Discusses possible threats.",
                "Provides relevant examples.",
                "Discusses cultural exchange.",
                "Considers cultural preservation.",
                "Evaluates different perspectives.",
                "Develops a balanced argument.",
                "Logical organisation.",
                "Supported conclusion."
            ]
        }],
        "Politics and Governance": [{
            question: "How important is public participation in ensuring effective government? [20]",
            marks: 20,
            markScheme: [
                "Explains public participation.",
                "Discusses democratic accountability.",
                "Explains the importance of elections or civic engagement.",
                "Provides relevant examples.",
                "Discusses government transparency.",
                "Considers limitations.",
                "Evaluates different viewpoints.",
                "Develops a coherent argument.",
                "Uses relevant examples.",
                "Provides a supported conclusion."
            ]
        }],
        "Economics": [{
            question: "Should governments intervene more actively to reduce income inequality? [20]",
            marks: 20,
            markScheme: [
                "Explains income inequality.",
                "Discusses causes.",
                "Explains possible government interventions.",
                "Discusses benefits.",
                "Discusses possible disadvantages.",
                "Uses relevant examples.",
                "Considers economic consequences.",
                "Evaluates alternative viewpoints.",
                "Develops a balanced argument.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Media": [{
            question: "To what extent does social media influence public opinion? [20]",
            marks: 20,
            markScheme: [
                "Explains the role of social media.",
                "Discusses influence on public opinion.",
                "Provides relevant examples.",
                "Discusses misinformation.",
                "Considers positive uses.",
                "Considers negative effects.",
                "Evaluates different perspectives.",
                "Develops a balanced argument.",
                "Logical organisation.",
                "Supported conclusion."
            ]
        }],
        "Global Issues": [{
            question: "Is international cooperation essential for solving global problems? [20]",
            marks: 20,
            markScheme: [
                "Identifies relevant global problems.",
                "Explains the need for cooperation.",
                "Discusses international organisations.",
                "Uses relevant examples.",
                "Explains possible benefits.",
                "Discusses limitations.",
                "Considers national interests.",
                "Evaluates alternative perspectives.",
                "Develops a clear argument.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Essay Writing and Argumentation": [{
            question: "Write an argumentative essay on the statement: 'Individual actions are more important than government policies in solving social problems.' [20]",
            marks: 20,
            markScheme: [
                "Clear interpretation of the statement.",
                "Establishes a position.",
                "Develops a first argument.",
                "Provides supporting evidence.",
                "Develops a contrasting argument.",
                "Considers government responsibility.",
                "Considers individual responsibility.",
                "Evaluates competing arguments.",
                "Uses logical structure.",
                "Provides a supported conclusion."
            ]
        }]
    },

    "English Language": {
        "Text Analysis": [{
            question: "Analyse how an unseen text uses language and structure to influence its audience. [10]",
            marks: 10,
            markScheme: [
                "Identifies the writer's purpose.",
                "Identifies the intended audience.",
                "Uses relevant textual evidence.",
                "Analyses vocabulary.",
                "Explains tone.",
                "Analyses sentence structures.",
                "Discusses structural choices.",
                "Explains the intended effect.",
                "Develops interpretations.",
                "Uses appropriate terminology."
            ]
        }],
        "Directed Writing": [{
            question: "Write a formal article arguing whether schools should introduce a four-day school week. [12]",
            marks: 12,
            markScheme: [
                "Appropriate format.",
                "Clear introduction.",
                "Establishes a viewpoint.",
                "Develops relevant arguments.",
                "Uses supporting examples.",
                "Considers opposing views.",
                "Uses persuasive language.",
                "Maintains appropriate register.",
                "Logical organisation.",
                "Effective conclusion.",
                "Accurate vocabulary.",
                "Accurate grammar."
            ]
        }],
        "Writing for Different Audiences": [{
            question: "Write two short accounts of the same school event: one for a school newsletter and one for a personal blog. [10]",
            marks: 10,
            markScheme: [
                "Appropriate newsletter style.",
                "Suitable newsletter audience awareness.",
                "Appropriate formal or neutral register.",
                "Relevant information.",
                "Appropriate blog style.",
                "Personal voice.",
                "Suitable informal language.",
                "Clear contrast between audiences.",
                "Effective organisation.",
                "Accurate expression."
            ]
        }],
        "Language and Context": [{
            question: "Explain how context, audience and purpose influence language choices in two different texts. [8]",
            marks: 8,
            markScheme: [
                "Identifies the context of the first text.",
                "Explains its audience.",
                "Explains its purpose.",
                "Identifies relevant language choices.",
                "Identifies the context of the second text.",
                "Compares language choices.",
                "Uses textual evidence.",
                "Develops a clear comparison."
            ]
        }],
        "Linguistic Frameworks": [{
            question: "Analyse an unseen text using relevant linguistic frameworks, including lexis, grammar and discourse. [10]",
            marks: 10,
            markScheme: [
                "Identifies relevant lexical features.",
                "Analyses word choices.",
                "Identifies grammatical features.",
                "Explains sentence structures.",
                "Identifies discourse features.",
                "Discusses cohesion.",
                "Uses appropriate terminology.",
                "Provides textual evidence.",
                "Explains effects.",
                "Develops a coherent analysis."
            ]
        }],
        "Language Change": [{
            question: "Explain two major factors that have contributed to changes in the English language over time. [8]",
            marks: 8,
            markScheme: [
                "Identifies a factor influencing language change.",
                "Explains its influence.",
                "Provides a relevant example.",
                "Identifies a second factor.",
                "Explains its influence.",
                "Provides another example.",
                "Uses relevant linguistic terminology.",
                "Provides a clear explanation."
            ]
        }],
        "Child Language Acquisition": [{
            question: "Discuss how children develop vocabulary and grammatical structures during early language acquisition. [10]",
            marks: 10,
            markScheme: [
                "Explains early language development.",
                "Discusses vocabulary development.",
                "Explains grammatical development.",
                "Discusses the role of caregivers.",
                "Discusses social interaction.",
                "Uses relevant examples.",
                "Explains a relevant theory.",
                "Considers individual variation.",
                "Uses appropriate terminology.",
                "Develops a coherent discussion."
            ]
        }]
    }
};

Object.assign(asLevelTopicalQuestions, newASLevelTopicalQuestions);



// ==========================================
// NEW A LEVEL TOPICAL QUESTIONS
// ==========================================

const newALevelTopicalQuestions = {

    "Hindi": {
        "Reading Comprehension": [{
            question: "एक अपठित गद्यांश का विश्लेषण करते हुए लेखक के मुख्य तर्क और उसके समर्थन में दिए गए उदाहरणों की व्याख्या कीजिए। [10]",
            marks: 10,
            markScheme: [
                "Identifies the main argument.",
                "Explains the writer's viewpoint.",
                "Identifies relevant supporting details.",
                "Explains the significance of examples.",
                "Analyses the writer's language.",
                "Identifies tone and purpose.",
                "Uses relevant textual evidence.",
                "Develops an interpretation.",
                "Uses accurate Hindi.",
                "Presents a coherent response."
            ]
        }],
        "Essay Writing": [{
            question: "क्या वैश्वीकरण भारतीय संस्कृति के लिए अवसर और चुनौती दोनों प्रस्तुत करता है? तर्क सहित निबंध लिखिए। [12]",
            marks: 12,
            markScheme: [
                "Clear introduction.",
                "Establishes a viewpoint.",
                "Explains cultural opportunities.",
                "Provides relevant examples.",
                "Discusses cultural challenges.",
                "Explains possible consequences.",
                "Considers alternative viewpoints.",
                "Develops logical arguments.",
                "Uses appropriate vocabulary.",
                "Uses accurate grammar.",
                "Maintains coherent structure.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Translation": [{
            question: "Translate an extended English passage discussing education, social change and cultural identity into accurate and natural Hindi. [8]",
            marks: 8,
            markScheme: [
                "Accurate transfer of meaning.",
                "Appropriate vocabulary.",
                "Correct verb forms.",
                "Accurate tense usage.",
                "Correct grammatical structures.",
                "Natural Hindi expressions.",
                "Maintains the original tone.",
                "Produces a coherent translation."
            ]
        }],
        "Language Analysis": [{
            question: "Analyse how a Hindi writer uses linguistic choices, tone and structure to communicate a particular viewpoint. [10]",
            marks: 10,
            markScheme: [
                "Identifies the writer's purpose.",
                "Identifies the main viewpoint.",
                "Analyses vocabulary choices.",
                "Explains tone.",
                "Analyses sentence structures.",
                "Discusses rhetorical techniques.",
                "Uses relevant textual evidence.",
                "Explains the effects on readers.",
                "Develops a critical interpretation.",
                "Uses appropriate terminology."
            ]
        }],
        "Literary and Cultural Contexts": [{
            question: "Discuss how historical and cultural contexts influence the themes and characters of a Hindi literary work. [12]",
            marks: 12,
            markScheme: [
                "Identifies the literary work.",
                "Explains its historical context.",
                "Explains relevant cultural influences.",
                "Identifies major themes.",
                "Discusses character representation.",
                "Uses textual evidence.",
                "Analyses the writer's intentions.",
                "Explains relevant social values.",
                "Considers alternative interpretations.",
                "Develops a critical argument.",
                "Uses appropriate literary terminology.",
                "Provides a reasoned conclusion."
            ]
        }]
    },

    "French Language": {
        "Reading Comprehension": [{
            question: "Lisez un texte inédit en français et analysez les arguments principaux de l'auteur en vous appuyant sur des exemples précis. [10]",
            marks: 10,
            markScheme: [
                "Identifies the main argument.",
                "Explains the writer's viewpoint.",
                "Identifies supporting details.",
                "Explains relevant examples.",
                "Analyses vocabulary.",
                "Identifies tone.",
                "Uses textual evidence.",
                "Develops an interpretation.",
                "Uses accurate French.",
                "Presents a coherent response."
            ]
        }],
        "Essay Writing": [{
            question: "La mondialisation améliore-t-elle toujours la qualité de vie ? Discutez cette affirmation dans un essai argumentatif. [12]",
            marks: 12,
            markScheme: [
                "Clear introduction.",
                "Establishes a viewpoint.",
                "Explains advantages of globalisation.",
                "Provides relevant examples.",
                "Discusses disadvantages.",
                "Explains social or cultural effects.",
                "Considers alternative viewpoints.",
                "Develops balanced arguments.",
                "Uses appropriate vocabulary.",
                "Uses accurate French grammar.",
                "Maintains logical organisation.",
                "Provides a supported conclusion."
            ]
        }],
        "Translation": [{
            question: "Translate an extended English passage about modern society, education and environmental challenges into natural French. [8]",
            marks: 8,
            markScheme: [
                "Accurate transfer of meaning.",
                "Appropriate vocabulary.",
                "Correct verb conjugations.",
                "Accurate tense usage.",
                "Correct adjective agreements.",
                "Correct grammatical structures.",
                "Natural French expressions.",
                "Maintains the original message."
            ]
        }],
        "Grammar and Vocabulary": [{
            question: "Rewrite eight French sentences correcting errors in complex tenses, pronouns, agreement and sentence structure. [8]",
            marks: 8,
            markScheme: [
                "Correct tense usage.",
                "Correct verb conjugation.",
                "Correct pronoun usage.",
                "Correct adjective agreement.",
                "Correct article usage.",
                "Correct prepositions.",
                "Correct sentence construction.",
                "Maintains intended meaning."
            ]
        }],
        "French Society": [{
            question: "Dans quelle mesure les changements sociaux ont-ils transformé la vie des jeunes en France ? Discutez avec des exemples. [10]",
            marks: 10,
            markScheme: [
                "Identifies relevant social changes.",
                "Discusses education or employment.",
                "Discusses family or relationships.",
                "Explains changes in lifestyles.",
                "Provides relevant examples.",
                "Considers different perspectives.",
                "Explains positive effects.",
                "Discusses possible challenges.",
                "Uses accurate French.",
                "Provides a developed conclusion."
            ]
        }],
        "French Culture": [{
            question: "Analysez l'importance de la culture française dans la société contemporaine, en faisant référence à des exemples précis. [10]",
            marks: 10,
            markScheme: [
                "Identifies relevant aspects of French culture.",
                "Discusses cultural traditions.",
                "Explains the importance of language.",
                "Discusses arts or literature.",
                "Provides relevant examples.",
                "Explains cultural identity.",
                "Considers contemporary influences.",
                "Develops a balanced argument.",
                "Uses appropriate French vocabulary.",
                "Provides a coherent conclusion."
            ]
        }],
        "Literary and Cultural Topics": [{
            question: "Discuss how a literary or cultural work reflects important values and social issues in the French-speaking world. [12]",
            marks: 12,
            markScheme: [
                "Identifies the chosen work or topic.",
                "Explains its context.",
                "Identifies relevant themes.",
                "Discusses social values.",
                "Analyses cultural references.",
                "Uses specific examples.",
                "Explains the creator's viewpoint.",
                "Considers alternative interpretations.",
                "Develops critical analysis.",
                "Uses appropriate terminology.",
                "Maintains logical organisation.",
                "Provides a supported conclusion."
            ]
        }]
    },

    "Psychology": {
        "Research Methods": [{
            question: "Evaluate the strengths and limitations of using experiments to investigate human behaviour. [10]",
            marks: 10,
            markScheme: [
                "Explains the experimental method.",
                "Identifies control of variables.",
                "Discusses cause-and-effect conclusions.",
                "Explains replicability.",
                "Discusses ecological validity.",
                "Discusses demand characteristics.",
                "Considers ethical issues.",
                "Uses relevant examples.",
                "Develops a balanced evaluation.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Psychological Approaches": [{
            question: "Compare and evaluate the biological, cognitive and behavioural approaches to explaining human behaviour. [12]",
            marks: 12,
            markScheme: [
                "Explains the biological approach.",
                "Discusses the role of the brain or genetics.",
                "Explains the cognitive approach.",
                "Discusses mental processes.",
                "Explains the behavioural approach.",
                "Discusses conditioning and learning.",
                "Identifies similarities.",
                "Identifies differences.",
                "Evaluates strengths.",
                "Evaluates limitations.",
                "Uses psychological terminology.",
                "Provides a balanced conclusion."
            ]
        }],
        "Biological Psychology": [{
            question: "Explain how the structure and functioning of the nervous system influence human behaviour. [10]",
            marks: 10,
            markScheme: [
                "Identifies the central nervous system.",
                "Explains the role of the brain.",
                "Identifies the peripheral nervous system.",
                "Explains communication between neurons.",
                "Discusses neurotransmitters.",
                "Explains neural communication.",
                "Links biological processes to behaviour.",
                "Provides relevant examples.",
                "Uses accurate terminology.",
                "Develops a coherent explanation."
            ]
        }],
        "Cognitive Psychology": [{
            question: "Evaluate the role of attention and memory in human information processing. [10]",
            marks: 10,
            markScheme: [
                "Explains attention.",
                "Discusses selective attention.",
                "Explains memory processes.",
                "Discusses encoding.",
                "Discusses storage.",
                "Discusses retrieval.",
                "Explains the relationship between attention and memory.",
                "Uses relevant research or examples.",
                "Evaluates a relevant theory.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Learning Psychology": [{
            question: "Compare classical conditioning and operant conditioning as explanations of learning. [10]",
            marks: 10,
            markScheme: [
                "Defines classical conditioning.",
                "Explains association between stimuli.",
                "Defines operant conditioning.",
                "Explains reinforcement.",
                "Explains punishment.",
                "Identifies differences.",
                "Uses relevant examples.",
                "Discusses applications.",
                "Evaluates the approaches.",
                "Provides a clear comparison."
            ]
        }],
        "Social Psychology": [{
            question: "Discuss the factors that influence conformity and obedience in social situations. [10]",
            marks: 10,
            markScheme: [
                "Defines conformity.",
                "Explains informational influence.",
                "Explains normative influence.",
                "Defines obedience.",
                "Discusses authority.",
                "Discusses situational influences.",
                "Uses relevant psychological research.",
                "Explains individual differences.",
                "Evaluates research evidence.",
                "Provides a reasoned conclusion."
            ]
        }],
        "Psychological Issues and Debates": [{
            question: "Discuss the nature versus nurture debate and explain its importance in understanding human behaviour. [12]",
            marks: 12,
            markScheme: [
                "Explains the nature perspective.",
                "Discusses genetic influences.",
                "Explains the nurture perspective.",
                "Discusses environmental influences.",
                "Provides relevant examples.",
                "Explains interaction between nature and nurture.",
                "Discusses reductionism or holism.",
                "Considers determinism or free will.",
                "Uses relevant research.",
                "Evaluates different perspectives.",
                "Develops a balanced argument.",
                "Provides a reasoned conclusion."
            ]
        }]
    },

    "English Language": {
        "Text Analysis": [{
            question: "Analyse how a writer uses language, form and structure to create meaning and influence a specific audience in an unseen text. [12]",
            marks: 12,
            markScheme: [
                "Identifies purpose.",
                "Identifies audience.",
                "Analyses vocabulary.",
                "Analyses tone.",
                "Discusses sentence structures.",
                "Analyses form.",
                "Discusses structural organisation.",
                "Uses relevant textual evidence.",
                "Explains language effects.",
                "Uses linguistic terminology.",
                "Develops interpretations.",
                "Presents a coherent analysis."
            ]
        }],
        "Directed Writing": [{
            question: "Write a persuasive speech arguing whether social media companies should take greater responsibility for the content published on their platforms. [15]",
            marks: 15,
            markScheme: [
                "Appropriate speech format.",
                "Engaging opening.",
                "Clear central argument.",
                "Developed supporting points.",
                "Relevant examples.",
                "Considers opposing arguments.",
                "Uses persuasive techniques.",
                "Uses rhetorical devices.",
                "Maintains audience awareness.",
                "Appropriate register.",
                "Logical organisation.",
                "Effective transitions.",
                "Strong conclusion.",
                "Accurate vocabulary.",
                "Accurate grammar."
            ]
        }],
        "Writing for Different Audiences": [{
            question: "Write two versions of a report about a school environmental campaign: one for the school management and one for a student magazine. [12]",
            marks: 12,
            markScheme: [
                "Appropriate management report format.",
                "Formal register for management.",
                "Relevant factual information.",
                "Clear recommendations.",
                "Appropriate student magazine format.",
                "Audience-appropriate language.",
                "Engaging presentation.",
                "Clear difference in tone.",
                "Effective organisation.",
                "Accurate expression.",
                "Relevant detail.",
                "Maintains purpose in both versions."
            ]
        }],
        "Language and Context": [{
            question: "Evaluate how social context, audience and purpose influence language variation in spoken and written English. [10]",
            marks: 10,
            markScheme: [
                "Explains social context.",
                "Explains audience.",
                "Explains purpose.",
                "Discusses spoken language.",
                "Discusses written language.",
                "Explains language variation.",
                "Uses relevant examples.",
                "Applies linguistic terminology.",
                "Develops an argument.",
                "Provides a supported conclusion."
            ]
        }],
        "Linguistic Frameworks": [{
            question: "Analyse an unseen text using lexical, grammatical, phonological and discourse frameworks where relevant. [12]",
            marks: 12,
            markScheme: [
                "Identifies lexical features.",
                "Analyses vocabulary.",
                "Identifies grammatical features.",
                "Analyses sentence structures.",
                "Identifies relevant phonological features where applicable.",
                "Discusses discourse organisation.",
                "Explains cohesion.",
                "Uses appropriate terminology.",
                "Provides textual evidence.",
                "Explains language effects.",
                "Develops an interpretation.",
                "Presents a coherent analysis."
            ]
        }],
        "Language Change": [{
            question: "Evaluate the influence of technology, globalisation and social change on the development of the English language. [12]",
            marks: 12,
            markScheme: [
                "Explains language change.",
                "Discusses technological influence.",
                "Uses digital communication examples.",
                "Discusses globalisation.",
                "Explains language contact.",
                "Discusses social change.",
                "Uses relevant linguistic examples.",
                "Explains changes in vocabulary.",
                "Discusses changes in usage.",
                "Evaluates different influences.",
                "Uses appropriate terminology.",
                "Provides a supported conclusion."
            ]
        }],
        "Child Language Acquisition": [{
            question: "Evaluate different theories of child language acquisition, referring to the role of interaction, imitation and cognitive development. [12]",
            marks: 12,
            markScheme: [
                "Explains a behaviourist perspective.",
                "Discusses imitation.",
                "Discusses reinforcement.",
                "Explains an innatist perspective.",
                "Discusses language acquisition mechanisms.",
                "Explains an interactionist perspective.",
                "Discusses caregiver interaction.",
                "Explains cognitive development.",
                "Uses relevant examples or research.",
                "Evaluates theoretical perspectives.",
                "Uses appropriate terminology.",
                "Provides a balanced conclusion."
            ]
        }]
    }
};

Object.assign(aLevelTopicalQuestions, newALevelTopicalQuestions);

// ======================================
// NEW SUBJECT QUIZ QUESTIONS
// ======================================

function createBridgeQuizQuestion(question, a, b, c, d, answer) {
    return {
        question: question,
        options: [a, b, c, d],
        answer: answer
    };
}
Object.assign(quizDatabase["IGCSE"], {

    "Hindi as a Second Language": [
        createBridgeQuizQuestion("Which word is a synonym of 'खुशी'?", "दुःख", "आनंद", "क्रोध", "भय", "आनंद"),
        createBridgeQuizQuestion("What is the plural of 'लड़का'?", "लड़की", "लड़के", "लड़कपन", "लड़कों का", "लड़के"),
        createBridgeQuizQuestion("Which is the correct past-tense sentence?", "मैं स्कूल जाता हूँ।", "मैं स्कूल जाऊँगा।", "मैं स्कूल गया था।", "मैं स्कूल जा रहा हूँ।", "मैं स्कूल गया था।"),
        createBridgeQuizQuestion("What is the opposite of 'ऊँचा'?", "लंबा", "नीचा", "बड़ा", "चौड़ा", "नीचा"),
        createBridgeQuizQuestion("Which word is a pronoun?", "किताब", "सुंदर", "वह", "दौड़ना", "वह"),
        createBridgeQuizQuestion("Complete the sentence: राम और श्याम ___ खेल रहे हैं।", "है", "हूँ", "हैं", "था", "हैं"),
        createBridgeQuizQuestion("Which word means 'environment'?", "पर्यावरण", "परिवार", "विद्यालय", "समाचार", "पर्यावरण"),
        createBridgeQuizQuestion("Which sentence is a question?", "आज मौसम अच्छा है।", "तुम कहाँ जा रहे हो?", "मुझे किताब पसंद है।", "वह घर पर है।", "तुम कहाँ जा रहे हो?"),
        createBridgeQuizQuestion("What is the feminine form of 'अध्यापक'?", "अध्यापन", "अध्यापिका", "अध्यापकता", "अध्याय", "अध्यापिका"),
        createBridgeQuizQuestion("Which connector expresses contrast?", "क्योंकि", "इसलिए", "लेकिन", "और", "लेकिन")
    ],

    "French – Foreign Language": [
        createBridgeQuizQuestion("What does 'Bonjour' mean?", "Good night", "Hello / Good morning", "Goodbye", "Thank you", "Hello / Good morning"),
        createBridgeQuizQuestion("Choose the correct article: ___ école.", "Le", "La", "L'", "Les", "L'"),
        createBridgeQuizQuestion("What is the plural of 'un livre'?", "Des livres", "Une livre", "Du livre", "Le livres", "Des livres"),
        createBridgeQuizQuestion("Choose the correct form: Nous ___ français.", "parle", "parles", "parlons", "parlez", "parlons"),
        createBridgeQuizQuestion("What does 'Je voudrais' mean?", "I would like", "I have", "I must", "I know", "I would like"),
        createBridgeQuizQuestion("Which word means 'yesterday'?", "Demain", "Aujourd'hui", "Hier", "Maintenant", "Hier"),
        createBridgeQuizQuestion("Complete: Elle ___ quinze ans.", "ai", "as", "a", "avons", "a"),
        createBridgeQuizQuestion("What is the opposite of 'facile'?", "Rapide", "Difficile", "Petit", "Heureux", "Difficile"),
        createBridgeQuizQuestion("Which phrase is used to ask someone's name?", "Quel âge as-tu ?", "Comment tu t'appelles ?", "Où habites-tu ?", "Ça va ?", "Comment tu t'appelles ?"),
        createBridgeQuizQuestion("Choose the correct preposition: Je vais ___ France.", "au", "aux", "en", "à", "en")
    ],

    "First Language English (FLE)": [
        createBridgeQuizQuestion("Which technique gives human qualities to an object?", "Simile", "Personification", "Alliteration", "Irony", "Personification"),
        createBridgeQuizQuestion("What is the main purpose of a thesis statement?", "To introduce the writer's main argument", "To list every source", "To end the essay", "To describe the setting", "To introduce the writer's main argument"),
        createBridgeQuizQuestion("Which sentence uses a metaphor?", "The room was as cold as ice.", "The wind whispered through the trees.", "Time is a thief.", "The bell rang loudly.", "Time is a thief."),
        createBridgeQuizQuestion("What is an inference?", "A directly quoted fact", "A conclusion based on evidence and reasoning", "A list of events", "A grammatical error", "A conclusion based on evidence and reasoning"),
        createBridgeQuizQuestion("Which word is closest in meaning to 'reluctant'?", "Eager", "Unwilling", "Certain", "Cheerful", "Unwilling"),
        createBridgeQuizQuestion("What is the purpose of a rhetorical question?", "To request factual information only", "To make the reader think or emphasise a point", "To provide a definition", "To introduce dialogue", "To make the reader think or emphasise a point"),
        createBridgeQuizQuestion("Which is an example of alliteration?", "The stars shone brightly.", "Wild winds whipped the water.", "The sky was dark.", "She ran quickly.", "Wild winds whipped the water."),
        createBridgeQuizQuestion("What does a writer's tone refer to?", "The length of the text", "The writer's attitude towards the subject", "The number of paragraphs", "The text's publication date", "The writer's attitude towards the subject"),
        createBridgeQuizQuestion("Which punctuation mark can indicate omitted words in a quotation?", "Colon", "Ellipsis", "Semicolon", "Hyphen", "Ellipsis"),
        createBridgeQuizQuestion("What is the function of a topic sentence?", "To introduce the main idea of a paragraph", "To provide the bibliography", "To repeat the conclusion", "To change the tense", "To introduce the main idea of a paragraph")
    ],

    "English as a Second Language (ESL)": [
        createBridgeQuizQuestion("Choose the correct sentence.", "She go to school every day.", "She goes to school every day.", "She going to school every day.", "She gone to school every day.", "She goes to school every day."),
        createBridgeQuizQuestion("Choose the correct article: I saw ___ elephant.", "a", "an", "the a", "no article", "an"),
        createBridgeQuizQuestion("Which word is closest in meaning to 'rapid'?", "Slow", "Quick", "Quiet", "Weak", "Quick"),
        createBridgeQuizQuestion("Complete: If it rains, we ___ indoors.", "stay", "stayed", "will stay", "staying", "will stay"),
        createBridgeQuizQuestion("Which sentence is in the past tense?", "They play football.", "They are playing football.", "They played football.", "They will play football.", "They played football."),
        createBridgeQuizQuestion("Choose the correct preposition: She is interested ___ music.", "on", "at", "in", "for", "in"),
        createBridgeQuizQuestion("What is the opposite of 'generous'?", "Kind", "Selfish", "Helpful", "Polite", "Selfish"),
        createBridgeQuizQuestion("Which phrase is most suitable for a formal email?", "Hey there!", "What's up?", "Dear Sir or Madam,", "See ya!", "Dear Sir or Madam,"),
        createBridgeQuizQuestion("Choose the correct comparative form of 'good'.", "Gooder", "More good", "Better", "Best", "Better"),
        createBridgeQuizQuestion("What is the purpose of a summary?", "To copy every sentence", "To present the main points briefly", "To add unrelated opinions", "To introduce new characters", "To present the main points briefly")
    ],

    "Psychology": [
        createBridgeQuizQuestion("What is psychology primarily the study of?", "The human body only", "The mind and behaviour", "Chemical reactions", "The history of countries", "The mind and behaviour"),
        createBridgeQuizQuestion("Which method involves observing behaviour in a controlled setting?", "Laboratory experiment", "Case study only", "Questionnaire only", "Naturalistic observation", "Laboratory experiment"),
        createBridgeQuizQuestion("What is a hypothesis?", "A proven fact", "A testable prediction", "A personal opinion that cannot be tested", "A research conclusion", "A testable prediction"),
        createBridgeQuizQuestion("Which is an example of an independent variable?", "The result being measured", "The variable deliberately changed by the researcher", "A participant's final score", "The research conclusion", "The variable deliberately changed by the researcher"),
        createBridgeQuizQuestion("What is memory?", "The ability to store and retrieve information", "The ability to digest food", "A type of reflex", "A physical measurement", "The ability to store and retrieve information"),
        createBridgeQuizQuestion("What is a questionnaire?", "A set of written questions used to collect data", "A medical treatment", "A type of brain scan", "A controlled environment", "A set of written questions used to collect data"),
        createBridgeQuizQuestion("What does reliability mean in research?", "The study is expensive", "The findings are consistent when repeated", "The sample is always large", "The researcher agrees with the result", "The findings are consistent when repeated"),
        createBridgeQuizQuestion("Which is an example of social influence?", "A person changing an opinion due to group pressure", "A person digesting food", "A person growing taller", "A reflex action", "A person changing an opinion due to group pressure"),
        createBridgeQuizQuestion("What is a sample in psychological research?", "The entire population", "The group of participants selected for a study", "The researcher's hypothesis", "The final conclusion", "The group of participants selected for a study"),
        createBridgeQuizQuestion("Why is informed consent important?", "It guarantees a particular result", "It ensures participants agree after receiving relevant information", "It removes the need for privacy", "It makes experiments shorter", "It ensures participants agree after receiving relevant information")
    ]

});
Object.assign(quizDatabase["AS Level"], {

    "Hindi Language": [
        createBridgeQuizQuestion("Which is the correct meaning of 'स्वतंत्रता'?", "Equality", "Freedom", "Justice", "Peace", "Freedom"),
        createBridgeQuizQuestion("Which word is an antonym of 'सफलता'?", "उन्नति", "विजय", "असफलता", "प्रगति", "असफलता"),
        createBridgeQuizQuestion("What is the main purpose of an editorial?", "To entertain with fiction", "To express and discuss an opinion on an issue", "To list vocabulary", "To describe a character", "To express and discuss an opinion on an issue"),
        createBridgeQuizQuestion("Which feature is most important in a formal letter?", "Slang expressions", "A suitable greeting and formal tone", "Unrelated personal stories", "Emojis", "A suitable greeting and formal tone"),
        createBridgeQuizQuestion("Which word is a conjunction?", "सुंदर", "लेकिन", "विद्यालय", "चलना", "लेकिन"),
        createBridgeQuizQuestion("What does 'समाचार' mean?", "Story", "News", "Poem", "Debate", "News"),
        createBridgeQuizQuestion("Which is an example of a persuasive technique?", "Presenting reasons and evidence", "Repeating unrelated words", "Avoiding a clear argument", "Using random details", "Presenting reasons and evidence"),
        createBridgeQuizQuestion("What is the purpose of a conclusion in an essay?", "To introduce a new unrelated topic", "To summarise the main argument", "To list the title again", "To begin the introduction", "To summarise the main argument"),
        createBridgeQuizQuestion("Which register is most appropriate for a speech at a formal event?", "Informal slang", "Formal and respectful language", "Text-message abbreviations", "Unclear expressions", "Formal and respectful language"),
        createBridgeQuizQuestion("What does 'पर्यायवाची' refer to?", "Antonym", "Synonym", "Verb", "Pronoun", "Synonym")
    ],

    "Hindi Literature": [
        createBridgeQuizQuestion("What is the central idea of a literary text called?", "Theme", "Rhyme", "Dialogue", "Setting", "Theme"),
        createBridgeQuizQuestion("Which literary device compares two things using 'जैसे' or 'मानो'?", "रूपक", "उपमा", "अनुप्रास", "मानवीकरण", "उपमा"),
        createBridgeQuizQuestion("Who is the narrator?", "The person or voice telling the story", "The publisher", "The reader", "The illustrator", "The person or voice telling the story"),
        createBridgeQuizQuestion("What is संवाद in literature?", "Description", "Dialogue", "Setting", "Conflict", "Dialogue"),
        createBridgeQuizQuestion("What is the setting of a story?", "Its main message", "The time and place of events", "The writer's biography", "The final sentence", "The time and place of events"),
        createBridgeQuizQuestion("What is मानवीकरण?", "Giving human qualities to non-human things", "Repeating vowel sounds", "Comparing using 'जैसे'", "Exaggerating an event", "Giving human qualities to non-human things"),
        createBridgeQuizQuestion("What is the climax of a story?", "The opening description", "The point of greatest tension", "The list of characters", "The author's introduction", "The point of greatest tension"),
        createBridgeQuizQuestion("What does चरित्र-चित्रण mean?", "Characterisation", "Translation", "Rhythm", "Plot summary", "Characterisation"),
        createBridgeQuizQuestion("What is the purpose of imagery in poetry?", "To create vivid mental pictures or sensory impressions", "To provide a bibliography", "To remove emotion", "To list historical dates", "To create vivid mental pictures or sensory impressions"),
        createBridgeQuizQuestion("What is व्यंग्य?", "Satire", "Dialogue", "Setting", "Biography", "Satire")
    ],

    "French Language": [
        createBridgeQuizQuestion("Choose the correct form: Si j'avais le temps, je ___ voyager.", "vais", "voyagerai", "voyagerais", "voyagé", "voyagerais"),
        createBridgeQuizQuestion("Which tense is used in 'J'ai fini mes devoirs'?", "Présent", "Passé composé", "Imparfait", "Futur simple", "Passé composé"),
        createBridgeQuizQuestion("What does 'bien que' usually introduce?", "A cause", "A concession", "A time expression", "A question", "A concession"),
        createBridgeQuizQuestion("Choose the correct agreement: Elles sont ___.", "parti", "partis", "partie", "parties", "parties"),
        createBridgeQuizQuestion("What does 'pourtant' mean?", "Therefore", "However", "Because", "Soon", "However"),
        createBridgeQuizQuestion("Which phrase expresses an opinion?", "Il est midi.", "À mon avis,", "Je m'appelle", "Il pleut.", "À mon avis,"),
        createBridgeQuizQuestion("Choose the correct relative pronoun: Le livre ___ j'ai lu est intéressant.", "qui", "que", "où", "dont", "que"),
        createBridgeQuizQuestion("What is the French word for 'environment'?", "L'environnement", "Le gouvernement", "L'événement", "L'enseignement", "L'environnement"),
        createBridgeQuizQuestion("Which tense is commonly used to describe habitual past actions?", "Futur simple", "Imparfait", "Conditionnel", "Passé récent", "Imparfait"),
        createBridgeQuizQuestion("What does 'il faut que' require in standard French grammar?", "Infinitive only", "Subjunctive", "Past participle only", "Future perfect", "Subjunctive")
    ],

    "English Language": [
        createBridgeQuizQuestion("What is a discourse marker?", "A word or phrase that organises ideas and connects parts of a text", "A spelling mistake", "A type of metaphor", "A character description", "A word or phrase that organises ideas and connects parts of a text"),
        createBridgeQuizQuestion("What does register refer to?", "The level of formality used in language", "The number of pages", "The writer's handwriting", "The font size", "The level of formality used in language"),
        createBridgeQuizQuestion("Which is an example of a neologism?", "A newly created word", "An old-fashioned word", "A punctuation mark", "A standard abbreviation only", "A newly created word"),
        createBridgeQuizQuestion("What is the purpose of code-switching?", "To change between languages or language varieties", "To remove all verbs", "To make every sentence formal", "To correct punctuation", "To change between languages or language varieties"),
        createBridgeQuizQuestion("What is pragmatics concerned with?", "Meaning in context and language use", "Spelling rules only", "The history of printing", "Sentence length only", "Meaning in context and language use"),
        createBridgeQuizQuestion("What is an idiolect?", "An individual's distinctive way of using language", "A national language", "A formal speech", "A type of punctuation", "An individual's distinctive way of using language"),
        createBridgeQuizQuestion("Which feature is typical of spontaneous spoken language?", "Carefully edited paragraphs", "Fillers and repetitions", "A bibliography", "Footnotes", "Fillers and repetitions"),
        createBridgeQuizQuestion("What is a semantic field?", "A group of words related by meaning", "A list of punctuation marks", "A set of unrelated sounds", "A type of sentence structure", "A group of words related by meaning"),
        createBridgeQuizQuestion("What does audience mean in language analysis?", "The intended readers or listeners", "The writer's birthplace", "The text's word count", "The publication price", "The intended readers or listeners"),
        createBridgeQuizQuestion("What is the purpose of an imperative?", "To give a command or instruction", "To ask a question", "To describe a past event", "To express uncertainty only", "To give a command or instruction")
    ],

    "English General Paper": [
        createBridgeQuizQuestion("What is a thesis statement?", "The central argument of an essay", "A list of references", "A concluding quotation only", "The essay title", "The central argument of an essay"),
        createBridgeQuizQuestion("What does evaluating an argument involve?", "Repeating it", "Judging its strengths and weaknesses", "Ignoring its evidence", "Changing its topic", "Judging its strengths and weaknesses"),
        createBridgeQuizQuestion("Which source is generally most suitable for supporting a factual claim?", "An anonymous social media comment", "A relevant, credible research report", "An unsourced rumour", "A fictional story", "A relevant, credible research report"),
        createBridgeQuizQuestion("What is a counterargument?", "An opposing viewpoint", "A repeated introduction", "A list of examples", "A summary of the title", "An opposing viewpoint"),
        createBridgeQuizQuestion("What is the purpose of a balanced essay?", "To consider different perspectives fairly", "To support only one side without evidence", "To avoid reaching any conclusion", "To include unrelated facts", "To consider different perspectives fairly"),
        createBridgeQuizQuestion("Which is an example of a global issue?", "One person's daily timetable", "Climate change", "A classroom seating plan", "A single household shopping list", "Climate change"),
        createBridgeQuizQuestion("What does 'bias' mean?", "A completely neutral viewpoint", "A tendency to favour one perspective", "A verified statistic", "A research method", "A tendency to favour one perspective"),
        createBridgeQuizQuestion("What is the role of evidence in an argument?", "To support claims", "To replace the introduction", "To make the essay longer without purpose", "To introduce unrelated topics", "To support claims"),
        createBridgeQuizQuestion("Which approach best strengthens a conclusion?", "Introducing several new arguments", "Returning to the question and drawing together key points", "Repeating the first sentence word for word", "Adding unsupported statistics", "Returning to the question and drawing together key points"),
        createBridgeQuizQuestion("What is a stakeholder?", "A person or group affected by an issue or decision", "A type of essay structure", "A research instrument", "A literary character", "A person or group affected by an issue or decision")
    ],

    "Psychology": [
        createBridgeQuizQuestion("What is the aim of random allocation?", "To place participants into groups by chance", "To select only the highest-scoring participants", "To remove the control group", "To guarantee a significant result", "To place participants into groups by chance"),
        createBridgeQuizQuestion("What is an operationalised variable?", "A variable defined in a measurable way", "A variable that cannot be studied", "A researcher's personal opinion", "A participant's background", "A variable defined in a measurable way"),
        createBridgeQuizQuestion("What is the placebo effect?", "A response caused by expectations rather than an active treatment", "A type of sampling", "A form of observational learning", "A memory failure", "A response caused by expectations rather than an active treatment"),
        createBridgeQuizQuestion("What is a longitudinal study?", "A study conducted at one moment only", "A study following participants over time", "A study with no participants", "A study using fictional data", "A study following participants over time"),
        createBridgeQuizQuestion("What does validity refer to?", "Whether a study measures what it intends to measure", "Whether a study is inexpensive", "Whether every participant agrees", "Whether results are always identical", "Whether a study measures what it intends to measure"),
        createBridgeQuizQuestion("What is a confounding variable?", "An unwanted variable that may affect the results", "The variable deliberately manipulated", "The final research report", "A type of consent form", "An unwanted variable that may affect the results"),
        createBridgeQuizQuestion("What is conformity?", "Changing behaviour or beliefs to align with a group", "Remembering a list of words", "Solving a mathematical problem", "Avoiding all social contact", "Changing behaviour or beliefs to align with a group"),
        createBridgeQuizQuestion("What is the working memory model concerned with?", "How information is temporarily processed and held", "How bones grow", "How hormones are produced", "How language changes over centuries", "How information is temporarily processed and held"),
        createBridgeQuizQuestion("What is a meta-analysis?", "A statistical combination of findings from multiple studies", "An interview with one participant", "A single case study", "A method of random allocation", "A statistical combination of findings from multiple studies"),
        createBridgeQuizQuestion("Why is a debrief important?", "To explain the study and address participants' questions afterwards", "To hide the study's purpose permanently", "To select the control group", "To change the hypothesis", "To explain the study and address participants' questions afterwards")
    ]

});
Object.assign(quizDatabase["A Level"], {

    "Hindi": [
        createBridgeQuizQuestion("What is the primary purpose of आलोचनात्मक लेखन?", "To describe without analysis", "To analyse and evaluate ideas", "To copy information", "To list vocabulary", "To analyse and evaluate ideas"),
        createBridgeQuizQuestion("Which figure of speech involves deliberate exaggeration?", "उपमा", "अतिशयोक्ति", "अनुप्रास", "मानवीकरण", "अतिशयोक्ति"),
        createBridgeQuizQuestion("What is the meaning of 'लोकतंत्र'?", "Monarchy", "Democracy", "Dictatorship", "Colonialism", "Democracy"),
        createBridgeQuizQuestion("Which feature is essential in a persuasive article?", "A clear argument supported by evidence", "Unrelated descriptions", "Only rhetorical questions", "No conclusion", "A clear argument supported by evidence"),
        createBridgeQuizQuestion("What is 'अलंकार' in literary studies?", "A literary figure or ornament of expression", "A chapter heading", "A type of biography", "A prose paragraph", "A literary figure or ornament of expression"),
        createBridgeQuizQuestion("Which word means 'contradiction'?", "सहमति", "विरोधाभास", "सहयोग", "समर्थन", "विरोधाभास"),
        createBridgeQuizQuestion("What is the purpose of a literary criticism?", "To evaluate a literary work using analysis", "To rewrite the entire story", "To list the author's dates only", "To translate every word", "To evaluate a literary work using analysis"),
        createBridgeQuizQuestion("What does 'संदर्भ' mean?", "Context", "Character", "Conflict", "Conclusion", "Context"),
        createBridgeQuizQuestion("Which approach is most suitable for comparing two texts?", "Discussing only their titles", "Examining similarities and differences with evidence", "Summarising one text only", "Ignoring their themes", "Examining similarities and differences with evidence"),
        createBridgeQuizQuestion("What is the role of a उपसंहार in a written argument?", "To introduce an unrelated issue", "To bring the discussion to a conclusion", "To provide the title", "To list vocabulary", "To bring the discussion to a conclusion")
    ],

    "French Language": [
        createBridgeQuizQuestion("Choose the correct form: Il est essentiel que vous ___ à l'heure.", "êtes", "soyez", "étiez", "serez", "soyez"),
        createBridgeQuizQuestion("Which tense is used in 'Elle venait souvent nous voir'?", "Passé composé", "Imparfait", "Futur simple", "Plus-que-parfait", "Imparfait"),
        createBridgeQuizQuestion("What does 'quoique' mean?", "Although", "Therefore", "Because", "Meanwhile", "Although"),
        createBridgeQuizQuestion("Choose the correct pronoun: C'est un sujet ___ je m'intéresse.", "qui", "que", "auquel", "où", "auquel"),
        createBridgeQuizQuestion("Which phrase expresses a hypothetical situation?", "Il est certain que", "Si j'étais riche,", "Je sais que", "Il faut que", "Si j'étais riche,"),
        createBridgeQuizQuestion("What does 'néanmoins' mean?", "Nevertheless", "Immediately", "Usually", "Especially", "Nevertheless"),
        createBridgeQuizQuestion("Which form is the correct passive construction?", "Le livre lit par Marie.", "Le livre est lu par Marie.", "Le livre a lire Marie.", "Le livre lisant Marie.", "Le livre est lu par Marie."),
        createBridgeQuizQuestion("Choose the correct agreement: Les lettres que j'ai ___ sont longues.", "écrit", "écrite", "écrits", "écrites", "écrites"),
        createBridgeQuizQuestion("What is the purpose of the conditional mood?", "To express possibility, politeness or hypothetical situations", "To describe only completed past actions", "To give direct commands only", "To name objects", "To express possibility, politeness or hypothetical situations"),
        createBridgeQuizQuestion("Which phrase introduces a contrasting argument?", "De plus", "En revanche", "Par conséquent", "Par exemple", "En revanche")
    ],

    "English Language": [
        createBridgeQuizQuestion("What is sociolect?", "Language associated with a particular social group", "Language used only in poetry", "An individual's handwriting", "A type of punctuation", "Language associated with a particular social group"),
        createBridgeQuizQuestion("What is the purpose of a corpus in language study?", "To provide a collection of real language data", "To list fictional characters", "To teach spelling only", "To replace all interviews", "To provide a collection of real language data"),
        createBridgeQuizQuestion("What is accommodation in communication?", "Adjusting language towards or away from another speaker's style", "Avoiding communication", "Using only written language", "Repeating every sentence", "Adjusting language towards or away from another speaker's style"),
        createBridgeQuizQuestion("What does diachronic language study examine?", "Language change over time", "Language in one conversation only", "The physical structure of the mouth", "A speaker's handwriting", "Language change over time"),
        createBridgeQuizQuestion("What is an adjacency pair?", "A linked pair of conversational turns, such as question and answer", "Two unrelated paragraphs", "Two rhyming words", "A pair of synonyms", "A linked pair of conversational turns, such as question and answer"),
        createBridgeQuizQuestion("What is a presupposition?", "An assumption treated as already accepted in an utterance", "A spelling rule", "A type of rhyme", "A sentence without a verb", "An assumption treated as already accepted in an utterance"),
        createBridgeQuizQuestion("What does lexical choice refer to?", "The selection of vocabulary", "The arrangement of pages", "The use of punctuation only", "The speed of speech", "The selection of vocabulary"),
        createBridgeQuizQuestion("What is a morpheme?", "The smallest unit of language carrying meaning or grammatical function", "A complete paragraph", "A type of accent", "A speech error", "The smallest unit of language carrying meaning or grammatical function"),
        createBridgeQuizQuestion("What is the purpose of turn-taking in conversation?", "To organise who speaks and when", "To remove all pauses", "To make every speaker agree", "To avoid responding", "To organise who speaks and when"),
        createBridgeQuizQuestion("What is semantic change?", "A change in the meaning of a word over time", "A change in spelling only", "A change in font", "A change in sentence length", "A change in the meaning of a word over time")
    ],

    "Psychology": [
        createBridgeQuizQuestion("What is a Type I error in statistical testing?", "Rejecting a true null hypothesis", "Failing to reject a false null hypothesis", "Using an incorrect sample size", "Repeating an experiment", "Rejecting a true null hypothesis"),
        createBridgeQuizQuestion("What is a Type II error?", "Rejecting a true null hypothesis", "Failing to reject a false null hypothesis", "Proving the alternative hypothesis", "Using random allocation", "Failing to reject a false null hypothesis"),
        createBridgeQuizQuestion("What is the purpose of a double-blind procedure?", "To prevent both participants and relevant researchers from knowing group allocation", "To increase participant numbers", "To remove the need for consent", "To guarantee significant findings", "To prevent both participants and relevant researchers from knowing group allocation"),
        createBridgeQuizQuestion("What is a standard deviation?", "A measure of how spread out data values are", "The middle score in a dataset", "The most frequent score", "The total number of participants", "A measure of how spread out data values are"),
        createBridgeQuizQuestion("What is neuroplasticity?", "The brain's ability to change and adapt", "The inability to form memories", "A type of sampling", "The process of digestion", "The brain's ability to change and adapt"),
        createBridgeQuizQuestion("What is cognitive dissonance?", "Discomfort arising from conflicting beliefs or behaviour", "A type of long-term memory", "A physical reflex", "A research sampling method", "Discomfort arising from conflicting beliefs or behaviour"),
        createBridgeQuizQuestion("What is a longitudinal design particularly useful for studying?", "Changes in the same participants over time", "Differences between unrelated groups at one moment only", "A single reaction in a laboratory", "The accuracy of a questionnaire only", "Changes in the same participants over time"),
        createBridgeQuizQuestion("What does ecological validity refer to?", "How well findings reflect real-life settings and behaviour", "Whether a study uses expensive equipment", "Whether results are statistically significant", "Whether participants know the researcher", "How well findings reflect real-life settings and behaviour"),
        createBridgeQuizQuestion("What is a meta-cognitive process?", "Thinking about and monitoring one's own thinking", "An involuntary reflex", "A type of social conformity", "A physical growth process", "Thinking about and monitoring one's own thinking"),
        createBridgeQuizQuestion("Why is replication important in psychology?", "It helps assess whether findings can be reproduced", "It guarantees every hypothesis is correct", "It removes the need for analysis", "It ensures all participants behave identically", "It helps assess whether findings can be reproduced")
    ]

});