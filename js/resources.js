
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

// CHAPTER CONTENT

const chapterData = {

    // PHYSICS

    "Circular Motion": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>An object moving in a circle has changing velocity because its direction changes.</li>
                <li>Centripetal acceleration acts towards the centre of the circle.</li>
                <li>Centripetal force is the resultant force towards the centre.</li>
                <li>Angular speed is the angle travelled per unit time.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>Angular speed: ω = 2π / T</p>
            <p>Linear speed: v = rω</p>
            <p>Centripetal acceleration: a = v² / r = rω²</p>
            <p>Centripetal force: F = mv² / r</p>
        `,
        questions: [
            "Define angular speed.",
            "Explain why an object moving in a circle has acceleration even when its speed is constant.",
            "A 2 kg object moves at 4 m/s in a circle of radius 2 m. Calculate its centripetal force."
        ]
    },

    "Gravitational Fields": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>A gravitational field is a region where a mass experiences a force.</li>
                <li>Gravitational field strength is force per unit mass.</li>
                <li>Gravitational potential is work done per unit mass in bringing a small test mass from infinity.</li>
                <li>Gravitational force is always attractive.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>Field strength: g = F / m</p>
            <p>Gravitational force: F = GMm / r²</p>
            <p>Field strength: g = GM / r²</p>
            <p>Potential: φ = -GM / r</p>
        `,
        questions: [
            "Define gravitational field strength.",
            "Explain the difference between gravitational potential and gravitational field strength.",
            "State how gravitational field strength changes with distance from a point mass."
        ]
    },

    "Thermal Physics": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Temperature measures the average kinetic energy of particles.</li>
                <li>Internal energy is the total random kinetic and potential energy of particles.</li>
                <li>Specific heat capacity is the energy needed to raise the temperature of 1 kg by 1 K.</li>
                <li>Specific latent heat is energy needed for a change of state without temperature change.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>Thermal energy: Q = mcΔT</p>
            <p>Latent heat: Q = mL</p>
        `,
        questions: [
            "Define specific heat capacity.",
            "Explain why temperature remains constant during melting.",
            "Calculate the energy needed to heat 2 kg of a substance with specific heat capacity 500 J kg⁻¹ K⁻¹ by 10 K."
        ]
    },

    // CHEMISTRY

    "Energetics": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Exothermic reactions release heat to the surroundings.</li>
                <li>Endothermic reactions absorb heat from the surroundings.</li>
                <li>Enthalpy change is the heat energy change at constant pressure.</li>
                <li>Bond breaking is endothermic; bond making is exothermic.</li>
                <li>Hess's Law states that enthalpy change is independent of the route taken.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>ΔH = energy absorbed - energy released</p>
            <p>q = mcΔT</p>
            <p>ΔH = -mcΔT / n</p>
        `,
        questions: [
            "Define enthalpy change.",
            "Explain the difference between exothermic and endothermic reactions.",
            "Explain why bond breaking requires energy."
        ]
    },

    "Electrochemistry": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Oxidation is loss of electrons.</li>
                <li>Reduction is gain of electrons.</li>
                <li>Oxidation occurs at the anode.</li>
                <li>Reduction occurs at the cathode.</li>
                <li>In an electrochemical cell, chemical energy is converted into electrical energy.</li>
                <li>Electrons flow from the negative electrode to the positive electrode in a simple galvanic cell.</li>
            </ul>
            <h4>Remember</h4>
            <p>OIL RIG: Oxidation Is Loss, Reduction Is Gain.</p>
            <p>Cell voltage = E°(positive electrode) - E°(negative electrode)</p>
        `,
        questions: [
            "Define oxidation and reduction in terms of electrons.",
            "State what happens at the anode and cathode.",
            "Explain the purpose of the salt bridge in an electrochemical cell."
        ]
    },

    "Equilibria": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Dynamic equilibrium occurs in a closed system.</li>
                <li>Forward and reverse reaction rates are equal at equilibrium.</li>
                <li>Concentrations remain constant, but reactions continue.</li>
                <li>Le Chatelier's principle predicts how equilibrium responds to changes.</li>
                <li>A catalyst increases both reaction rates equally and does not change the equilibrium position.</li>
            </ul>
            <h4>Equilibrium Expression</h4>
            <p>For aA + bB ⇌ cC + dD:</p>
            <p>Kc = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ</p>
        `,
        questions: [
            "Define dynamic equilibrium.",
            "Explain the effect of increasing pressure on an equilibrium with fewer gas molecules on the right.",
            "Explain why a catalyst does not change the equilibrium position."
        ]
    },

    // BIOLOGY

    "Energy and Respiration": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>ATP is the immediate energy source for cellular processes.</li>
                <li>Glycolysis occurs in the cytoplasm and produces pyruvate.</li>
                <li>The link reaction converts pyruvate into acetyl coenzyme A.</li>
                <li>The Krebs cycle occurs in the mitochondrial matrix.</li>
                <li>Oxidative phosphorylation occurs on the inner mitochondrial membrane.</li>
                <li>Oxygen acts as the final electron acceptor.</li>
            </ul>
            <h4>Stages of Aerobic Respiration</h4>
            <p>1. Glycolysis</p>
            <p>2. Link reaction</p>
            <p>3. Krebs cycle</p>
            <p>4. Oxidative phosphorylation</p>
        `,
        questions: [
            "State where glycolysis takes place.",
            "Explain the role of oxygen in oxidative phosphorylation.",
            "Describe the events of the link reaction."
        ]
    },

    "Photosynthesis": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Photosynthesis converts light energy into chemical energy.</li>
                <li>The light-dependent stage takes place in the thylakoid membranes.</li>
                <li>Photolysis splits water into electrons, protons and oxygen.</li>
                <li>ATP and reduced NADP are produced in the light-dependent stage.</li>
                <li>The Calvin cycle occurs in the stroma.</li>
                <li>Carbon dioxide combines with RuBP using rubisco.</li>
            </ul>
            <h4>Calvin Cycle</h4>
            <p>1. Carbon fixation: CO₂ combines with RuBP.</p>
            <p>2. Reduction: GP is reduced to triose phosphate using ATP and reduced NADP.</p>
            <p>3. Regeneration: RuBP is regenerated using ATP.</p>
        `,
        questions: [
            "State where the Calvin cycle takes place.",
            "Explain the role of photolysis in photosynthesis.",
            "Describe the three stages of the Calvin cycle."
        ]
    },

    "Inheritance": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>A gene is a length of DNA that codes for a polypeptide or functional RNA.</li>
                <li>Alleles are different versions of the same gene.</li>
                <li>A dominant allele is expressed in a heterozygote.</li>
                <li>A recessive allele is expressed only when no dominant allele is present.</li>
                <li>Genotype is the alleles an organism possesses.</li>
                <li>Phenotype is the observable characteristics.</li>
            </ul>
            <h4>Crosses</h4>
            <p>Monohybrid cross: inheritance of one gene.</p>
            <p>Dihybrid cross: inheritance of two genes.</p>
            <p>Test cross: crossing an individual with a homozygous recessive individual.</p>
        `,
        questions: [
            "Define genotype and phenotype.",
            "Explain the difference between homozygous and heterozygous.",
            "Describe how a test cross can identify an unknown genotype."
        ]
    },

    // ACCOUNTANCY

    "Accounting Principles": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Business entity: business records are separate from the owner's personal records.</li>
                <li>Going concern: the business is expected to continue operating.</li>
                <li>Consistency: accounting methods should be applied consistently.</li>
                <li>Prudence: avoid overstating assets or income and understating liabilities or expenses.</li>
                <li>Accruals: income and expenses are recorded when earned or incurred.</li>
            </ul>
            <h4>Accounting Equation</h4>
            <p>Assets = Capital + Liabilities</p>
            <p>Every transaction has a debit and a credit of equal value.</p>
        `,
        questions: [
            "State the accounting equation.",
            "Explain the business entity principle.",
            "Give one example of the going concern principle."
        ]
    },

    "Income Statements": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>An income statement calculates profit or loss for a period.</li>
                <li>Revenue is income from normal business activities.</li>
                <li>Cost of sales is the cost of goods sold.</li>
                <li>Gross profit is revenue less cost of sales.</li>
                <li>Net profit is calculated after deducting expenses.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>Gross profit = Revenue - Cost of sales</p>
            <p>Profit for the year = Gross profit + Other income - Expenses</p>
        `,
        questions: [
            "What is the purpose of an income statement?",
            "Calculate gross profit if revenue is ₹80,000 and cost of sales is ₹30,000.",
            "Explain the difference between gross profit and net profit."
        ]
    },

    "Balance Sheets": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>A statement of financial position shows assets, liabilities and capital at a particular date.</li>
                <li>Non-current assets are held for long-term use.</li>
                <li>Current assets are expected to be converted into cash or used within the operating cycle.</li>
                <li>Current liabilities are due within the short term.</li>
                <li>Working capital measures short-term financial resources.</li>
            </ul>
            <h4>Important Formulae</h4>
            <p>Net assets = Total assets - Total liabilities</p>
            <p>Working capital = Current assets - Current liabilities</p>
        `,
        questions: [
            "State the purpose of a statement of financial position.",
            "Give two examples of current assets.",
            "Calculate working capital if current assets are ₹50,000 and current liabilities are ₹20,000."
        ]
    },

    // ECONOMICS

    "Demand and Supply": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Demand is the quantity consumers are willing and able to buy at different prices.</li>
                <li>Supply is the quantity producers are willing and able to sell at different prices.</li>
                <li>Generally, higher prices cause a contraction in demand.</li>
                <li>Generally, higher prices cause an extension in supply.</li>
                <li>Market equilibrium occurs where demand equals supply.</li>
                <li>A change in non-price factors shifts the demand or supply curve.</li>
            </ul>
            <h4>Remember</h4>
            <p>Demand shifts: income, tastes, population and prices of related goods.</p>
            <p>Supply shifts: costs, technology, taxes and subsidies.</p>
        `,
        questions: [
            "Define demand.",
            "Explain the difference between a movement along a demand curve and a shift of the demand curve.",
            "Explain how an increase in production costs affects supply."
        ]
    },

    "Elasticity": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Price elasticity of demand measures responsiveness of quantity demanded to a price change.</li>
                <li>Elastic demand: PED is greater than 1.</li>
                <li>Inelastic demand: PED is less than 1.</li>
                <li>Unitary elastic demand: PED equals 1.</li>
                <li>Price elasticity of supply measures responsiveness of quantity supplied to a price change.</li>
            </ul>
            <h4>Formulae</h4>
            <p>PED = % change in quantity demanded / % change in price</p>
            <p>PES = % change in quantity supplied / % change in price</p>
        `,
        questions: [
            "Define price elasticity of demand.",
            "Calculate PED if quantity demanded falls by 10% when price rises by 5%.",
            "Explain two factors affecting price elasticity of demand."
        ]
    },

    "Market Failure": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Market failure occurs when the free market fails to allocate resources efficiently.</li>
                <li>Externalities are costs or benefits affecting third parties.</li>
                <li>Negative externalities create external costs.</li>
                <li>Positive externalities create external benefits.</li>
                <li>Public goods are non-rival and non-excludable.</li>
                <li>Governments may use taxes, subsidies, regulation and direct provision.</li>
            </ul>
        `,
        questions: [
            "Define market failure.",
            "Explain the difference between positive and negative externalities.",
            "Explain how a tax can reduce a negative externality."
        ]
    },

    // BUSINESS STUDIES

    "Business Structure": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>A sole trader is owned and controlled by one person.</li>
                <li>A partnership is owned by two or more people.</li>
                <li>A private limited company has separate legal identity and limited liability.</li>
                <li>A public limited company can offer shares to the public.</li>
                <li>Limited liability protects owners' personal assets from most business debts.</li>
            </ul>
            <h4>Remember</h4>
            <p>Consider ownership, control, liability, finance and continuity when comparing business structures.</p>
        `,
        questions: [
            "State two features of a sole trader.",
            "Explain one advantage of limited liability.",
            "Compare a private limited company with a public limited company."
        ]
    },

    "Human Resources": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Human resource management involves managing employees effectively.</li>
                <li>Recruitment attracts suitable candidates for a vacancy.</li>
                <li>Selection chooses the most suitable candidate.</li>
                <li>Training improves employee skills and knowledge.</li>
                <li>Motivation encourages employees to work towards objectives.</li>
                <li>Appraisal evaluates employee performance.</li>
            </ul>
        `,
        questions: [
            "Define recruitment.",
            "Explain two benefits of employee training.",
            "Explain how financial incentives may motivate workers."
        ]
    },

    "Marketing": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Marketing identifies and satisfies customer needs.</li>
                <li>Market research gathers information about customers and competitors.</li>
                <li>Market segmentation divides a market into groups with similar characteristics.</li>
                <li>The marketing mix includes product, price, place and promotion.</li>
                <li>Product life cycle stages are introduction, growth, maturity and decline.</li>
            </ul>
            <h4>The 4Ps</h4>
            <p>Product: what is sold.</p>
            <p>Price: how much customers pay.</p>
            <p>Place: where and how it is distributed.</p>
            <p>Promotion: how customers are informed and persuaded.</p>
        `,
        questions: [
            "State the four elements of the marketing mix.",
            "Explain two benefits of market research.",
            "Describe the maturity stage of the product life cycle."
        ]
    },

    // MATHEMATICS

    "Functions": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>A function maps each input to exactly one output.</li>
                <li>The domain is the set of permitted input values.</li>
                <li>The range is the set of possible output values.</li>
                <li>Composite functions involve applying one function after another.</li>
                <li>An inverse function reverses the action of the original function.</li>
            </ul>
            <h4>Notation</h4>
            <p>f(x) means the output of function f for input x.</p>
            <p>fg(x) = f(g(x))</p>
            <p>f⁻¹(x) represents the inverse function.</p>
        `,
        questions: [
            "State what is meant by the domain of a function.",
            "If f(x) = 2x + 3, find f(4).",
            "Explain what an inverse function does."
        ]
    },

    "Differentiation": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Differentiation finds the gradient of a curve.</li>
                <li>The derivative represents the rate of change.</li>
                <li>At a stationary point, the gradient is zero.</li>
                <li>A positive second derivative indicates a local minimum at a stationary point.</li>
                <li>A negative second derivative indicates a local maximum at a stationary point.</li>
            </ul>
            <h4>Power Rule</h4>
            <p>If y = axⁿ, then dy/dx = anxⁿ⁻¹.</p>
        `,
        questions: [
            "Differentiate y = 5x³.",
            "Find the gradient of y = 2x² + 3x at x = 2.",
            "State the condition for a stationary point."
        ]
    },

    "Statistics": {
        notes: `
            <h4>Key Concepts</h4>
            <ul>
                <li>Mean is the sum of values divided by the number of values.</li>
                <li>Median is the middle value when data is ordered.</li>
                <li>Mode is the most frequent value.</li>
                <li>Range is the difference between the highest and lowest values.</li>
                <li>Standard deviation measures the spread of data around the mean.</li>
                <li>Correlation describes the relationship between two variables.</li>
            </ul>
            <h4>Formula</h4>
            <p>Mean = Sum of values / Number of values</p>
        `,
        questions: [
            "Find the mean of 4, 6, 8, 10 and 12.",
            "Explain the difference between mean and median.",
            "What does a positive correlation indicate?"
        ]
    }
};

// COMPLETION STORAGE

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

// DISPLAY SUBJECTS

function displaySubjects() {
    if (!container || !subjects[stream]) return;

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

                const openButton = document.createElement("button");
                openButton.className = "chapter-open";
                openButton.textContent = `${chapterIndex + 1}. ${chapter}`;

                const content = document.createElement("div");
                content.className = "chapter-content";
                content.style.display = "none";

                const data = chapterData[chapter];

                if (type === "notes") {
                    content.innerHTML = data.notes;
                } else {
                    content.innerHTML = `
                        <h4>Practice Questions</h4>
                        <ol>
                            ${data.questions.map(q => `<li>${q}</li>`).join("")}
                        </ol>
                    `;
                }

                openButton.addEventListener("click", () => {
                    content.style.display =
                        content.style.display === "none" ? "block" : "none";
                });

                const completeButton = document.createElement("button");
                completeButton.className = "complete-button";

                function updateButton() {
                    const done = completed.includes(id);
                    completeButton.textContent = done
                        ? "✓ Completed"
                        : "Mark as Completed";

                    completeButton.classList.toggle("completed", done);
                }

                updateButton();

                completeButton.addEventListener("click", () => {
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

                item.appendChild(openButton);
                item.appendChild(completeButton);
                item.appendChild(content);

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
