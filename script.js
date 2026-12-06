
// =====================================
// LOOK AT YOU - PERSONALITY TEST
// =====================================

// HOMEPAGE BUTTON

const startButton = document.getElementById("startButton");

if (startButton) {
    startButton.addEventListener("click", function () {
        window.location.href = "instructions.html";
    });
}


// =====================================
// PERSONALITY QUESTIONS
// =====================================

const questions = [

    // EXTRAVERSION / INTROVERSION

    {
        dimension: "EI",
        question: "When you are at a social gathering, you usually...",
        options: [
            { text: "Enjoy meeting many new people.", side: "E" },
            { text: "Feel excited when talking with different people.", side: "E" },
            { text: "Prefer spending time with a few close friends.", side: "I" },
            { text: "Feel more comfortable observing and listening.", side: "I" }
        ]
    },
    {
        dimension: "EI",
        question: "After a busy day, you prefer to...",
        options: [
            { text: "Go out and spend time with friends.", side: "E" },
            { text: "Join an activity with other people.", side: "E" },
            { text: "Spend some quiet time alone.", side: "I" },
            { text: "Relax in your own personal space.", side: "I" }
        ]
    },
    {
        dimension: "EI",
        question: "When sharing your ideas, you usually...",
        options: [
            { text: "Talk about them openly with others.", side: "E" },
            { text: "Enjoy discussing ideas in a group.", side: "E" },
            { text: "Think carefully before speaking.", side: "I" },
            { text: "Prefer writing or reflecting on your ideas first.", side: "I" }
        ]
    },
    {
        dimension: "EI",
        question: "In a group project, you tend to...",
        options: [
            { text: "Enjoy leading discussions.", side: "E" },
            { text: "Actively communicate with everyone.", side: "E" },
            { text: "Focus on your assigned tasks quietly.", side: "I" },
            { text: "Prefer working independently when possible.", side: "I" }
        ]
    },
    {
        dimension: "EI",
        question: "Which situation makes you feel more comfortable?",
        options: [
            { text: "Being surrounded by many people.", side: "E" },
            { text: "Joining lively conversations.", side: "E" },
            { text: "Having meaningful one-on-one conversations.", side: "I" },
            { text: "Enjoying peaceful time by yourself.", side: "I" }
        ]
    },

    // SENSING / INTUITION

    {
        dimension: "SN",
        question: "When learning something new, you prefer...",
        options: [
            { text: "Clear examples and practical demonstrations.", side: "S" },
            { text: "Step-by-step explanations.", side: "S" },
            { text: "Exploring ideas and possibilities.", side: "N" },
            { text: "Understanding the bigger picture first.", side: "N" }
        ]
    },
    {
        dimension: "SN",
        question: "When describing an experience, you usually focus on...",
        options: [
            { text: "Specific details and actual events.", side: "S" },
            { text: "Facts and things you directly observed.", side: "S" },
            { text: "The meaning behind the experience.", side: "N" },
            { text: "Ideas and possible interpretations.", side: "N" }
        ]
    },
    {
        dimension: "SN",
        question: "When solving a problem, you tend to...",
        options: [
            { text: "Use methods that have worked before.", side: "S" },
            { text: "Focus on practical and realistic solutions.", side: "S" },
            { text: "Think of new and creative possibilities.", side: "N" },
            { text: "Imagine different ways things could happen.", side: "N" }
        ]
    },
    {
        dimension: "SN",
        question: "Which type of information interests you more?",
        options: [
            { text: "Facts, details, and real experiences.", side: "S" },
            { text: "Practical information that can be applied.", side: "S" },
            { text: "Theories, concepts, and possibilities.", side: "N" },
            { text: "Patterns and connections between ideas.", side: "N" }
        ]
    },
    {
        dimension: "SN",
        question: "When planning your future, you usually...",
        options: [
            { text: "Focus on realistic goals and clear steps.", side: "S" },
            { text: "Consider what is practical right now.", side: "S" },
            { text: "Imagine different possibilities for your life.", side: "N" },
            { text: "Think about long-term dreams and opportunities.", side: "N" }
        ]
    },

    // THINKING / FEELING

    {
        dimension: "TF",
        question: "When making an important decision, you usually...",
        options: [
            { text: "Focus on logic and objective facts.", side: "T" },
            { text: "Compare the advantages and disadvantages.", side: "T" },
            { text: "Consider how the decision affects others.", side: "F" },
            { text: "Think about your personal values.", side: "F" }
        ]
    },
    {
        dimension: "TF",
        question: "When a friend has a problem, you tend to...",
        options: [
            { text: "Help them find a practical solution.", side: "T" },
            { text: "Analyze the situation logically.", side: "T" },
            { text: "Listen and understand their feelings.", side: "F" },
            { text: "Offer emotional support and encouragement.", side: "F" }
        ]
    },
    {
        dimension: "TF",
        question: "During a disagreement, you usually...",
        options: [
            { text: "Focus on facts and logical arguments.", side: "T" },
            { text: "Try to identify the most reasonable answer.", side: "T" },
            { text: "Try to understand everyone's feelings.", side: "F" },
            { text: "Look for a solution that maintains harmony.", side: "F" }
        ]
    },
    {
        dimension: "TF",
        question: "What matters most when giving feedback?",
        options: [
            { text: "Being direct and honest.", side: "T" },
            { text: "Pointing out what needs improvement.", side: "T" },
            { text: "Being kind and considerate.", side: "F" },
            { text: "Making sure the other person feels respected.", side: "F" }
        ]
    },
    {
        dimension: "TF",
        question: "Which quality do you value more?",
        options: [
            { text: "Fairness and logical consistency.", side: "T" },
            { text: "Clear reasoning and honesty.", side: "T" },
            { text: "Empathy and understanding.", side: "F" },
            { text: "Kindness and consideration.", side: "F" }
        ]
    },

    // JUDGING / PERCEIVING

    {
        dimension: "JP",
        question: "How do you usually manage your daily activities?",
        options: [
            { text: "I make a schedule and follow it.", side: "J" },
            { text: "I prefer knowing what to do in advance.", side: "J" },
            { text: "I decide what to do as the day goes on.", side: "P" },
            { text: "I prefer keeping my plans flexible.", side: "P" }
        ]
    },
    {
        dimension: "JP",
        question: "When working on an assignment, you prefer...",
        options: [
            { text: "Finishing it well before the deadline.", side: "J" },
            { text: "Following a clear working plan.", side: "J" },
            { text: "Working whenever you feel ready.", side: "P" },
            { text: "Keeping your approach flexible.", side: "P" }
        ]
    },
    {
        dimension: "JP",
        question: "When making plans with friends, you usually...",
        options: [
            { text: "Arrange the details beforehand.", side: "J" },
            { text: "Prefer having a clear time and place.", side: "J" },
            { text: "Decide things spontaneously.", side: "P" },
            { text: "Enjoy seeing how the day develops.", side: "P" }
        ]
    },
    {
        dimension: "JP",
        question: "How do you feel about unexpected changes?",
        options: [
            { text: "I prefer sticking to my original plan.", side: "J" },
            { text: "I feel comfortable when things are organized.", side: "J" },
            { text: "I can adapt and explore new options.", side: "P" },
            { text: "I enjoy having different possibilities.", side: "P" }
        ]
    },
    {
        dimension: "JP",
        question: "When completing a task, you usually...",
        options: [
            { text: "Like to finish one task before starting another.", side: "J" },
            { text: "Feel satisfied when everything is organized.", side: "J" },
            { text: "Move between different tasks when needed.", side: "P" },
            { text: "Prefer exploring different ways to complete it.", side: "P" }
        ]
    }

];


// =====================================
// TEST SYSTEM
// =====================================

const questionContainer = document.getElementById("questionContainer");

if (questionContainer) {

    let currentQuestion = 0;
    let answers = new Array(questions.length).fill(null);

    const questionNumber = document.getElementById("questionNumber");
    const progressPercent = document.getElementById("progressPercent");
    const progressFill = document.getElementById("progressFill");
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const previousButton = document.getElementById("previousButton");
    const nextButton = document.getElementById("nextButton");

    function displayQuestion() {

        const current = questions[currentQuestion];

        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        const progress = Math.round(
            ((currentQuestion + 1) / questions.length) * 100
        );

        progressPercent.textContent = `${progress}%`;
        progressFill.style.width = `${progress}%`;

        questionText.textContent = current.question;

        answerOptions.innerHTML = "";

        current.options.forEach((option, index) => {

            const label = document.createElement("label");

            label.className = "answer-option";

            if (answers[currentQuestion] === index) {
                label.classList.add("selected");
            }

            label.innerHTML = `
                <input
                    type="radio"
                    name="answer"
                    value="${index}"
                    ${answers[currentQuestion] === index ? "checked" : ""}
                >
                <span>${option.text}</span>
            `;

            label.addEventListener("click", function () {

                answers[currentQuestion] = index;

                document.querySelectorAll(".answer-option")
                    .forEach(item => item.classList.remove("selected"));

                label.classList.add("selected");

            });

            answerOptions.appendChild(label);

        });

        previousButton.disabled = currentQuestion === 0;

        nextButton.textContent =
            currentQuestion === questions.length - 1
                ? "See My Result →"
                : "Next →";

    }


    // NEXT BUTTON

    nextButton.addEventListener("click", function () {

        if (answers[currentQuestion] === null) {
            alert("Please choose an answer before continuing.");
            return;
        }

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;
            displayQuestion();

        } else {

            calculateResult();

        }

    });


    // PREVIOUS BUTTON

    previousButton.addEventListener("click", function () {

        if (currentQuestion > 0) {

            currentQuestion--;
            displayQuestion();

        }

    });


    // =====================================
    // PERSONALITY CALCULATION
    // =====================================

    function calculateResult() {

        const scores = {
            E: 0,
            I: 0,
            S: 0,
            N: 0,
            T: 0,
            F: 0,
            J: 0,
            P: 0
        };

        answers.forEach((answerIndex, questionIndex) => {

            const selectedOption =
                questions[questionIndex].options[answerIndex];

            scores[selectedOption.side]++;

        });

        const personalityType =
            (scores.E >= scores.I ? "E" : "I") +
            (scores.S >= scores.N ? "S" : "N") +
            (scores.T >= scores.F ? "T" : "F") +
            (scores.J >= scores.P ? "J" : "P");

        showResult(personalityType);

    }


    // =====================================
    // DISPLAY RESULT
    // =====================================



        
function showResult(type) {

    const personalityResults = {

        INTJ: {
            name: "The Architect",
            description: "You enjoy thinking strategically, analyzing information, and creating plans for the future. You may prefer working independently and finding logical solutions to complex problems.",
            strengths: [
                "Strategic and analytical thinking",
                "Independent and focused",
                "Good at planning and solving problems"
            ],
            growth: [
                "Be more open to other people's perspectives",
                "Allow room for unexpected changes",
                "Remember that emotions also matter in decisions"
            ]
        },

        INTP: {
            name: "The Thinker",
            description: "You are curious and enjoy exploring theories, asking questions, and understanding how things work. You may find satisfaction in discovering new ideas and examining different possibilities.",
            strengths: [
                "Curious and creative thinking",
                "Strong analytical abilities",
                "Open to exploring new ideas"
            ],
            growth: [
                "Turn ideas into practical actions",
                "Pay attention to deadlines",
                "Share your thoughts more clearly with others"
            ]
        },

        ENTJ: {
            name: "The Commander",
            description: "You may enjoy taking initiative, organizing activities, and working toward clear goals. You often appreciate challenges and finding effective ways to achieve results.",
            strengths: [
                "Confident in taking initiative",
                "Organized and goal-oriented",
                "Good at making strategic decisions"
            ],
            growth: [
                "Listen carefully to different opinions",
                "Be patient with other people's working styles",
                "Make time to consider others' feelings"
            ]
        },

        ENTP: {
            name: "The Debater",
            description: "You enjoy exploring possibilities, questioning ideas, and discussing different perspectives. You may feel especially interested in situations that allow you to think creatively.",
            strengths: [
                "Creative and innovative thinking",
                "Adaptable to new situations",
                "Enjoys exploring different perspectives"
            ],
            growth: [
                "Focus on completing one project at a time",
                "Consider the impact of your words",
                "Develop consistency in your plans"
            ]
        },

        INFJ: {
            name: "The Advocate",
            description: "You may value meaningful relationships and enjoy understanding people on a deeper level. You often reflect on ideas, personal values, and ways to make a positive difference.",
            strengths: [
                "Thoughtful and empathetic",
                "Good at understanding different perspectives",
                "Purposeful and reflective"
            ],
            growth: [
                "Set healthy personal boundaries",
                "Avoid putting too much pressure on yourself",
                "Express your own needs openly"
            ]
        },

        INFP: {
            name: "The Mediator",
            description: "You appreciate creativity, personal values, and meaningful experiences. You may enjoy expressing yourself through ideas and understanding what makes life meaningful to you.",
            strengths: [
                "Creative and imaginative",
                "Empathetic toward others",
                "Strong sense of personal values"
            ],
            growth: [
                "Build confidence when making decisions",
                "Balance idealism with practical steps",
                "Learn to handle constructive criticism"
            ]
        },

        ENFJ: {
            name: "The Protagonist",
            description: "You may enjoy supporting others, building connections, and encouraging people to work together. You often value cooperation and creating a positive environment.",
            strengths: [
                "Supportive and encouraging",
                "Good communication skills",
                "Able to bring people together"
            ],
            growth: [
                "Remember to make time for yourself",
                "Accept that not everyone has the same priorities",
                "Avoid taking responsibility for everything"
            ]
        },

        ENFP: {
            name: "The Campaigner",
            description: "You enjoy discovering new experiences, connecting with people, and exploring creative possibilities. You may bring enthusiasm and fresh ideas to different situations.",
            strengths: [
                "Enthusiastic and imaginative",
                "Friendly and expressive",
                "Open to new opportunities"
            ],
            growth: [
                "Develop consistency in your activities",
                "Pay attention to important details",
                "Practice finishing what you start"
            ]
        },

        ISTJ: {
            name: "The Logistician",
            description: "You appreciate responsibility, clear expectations, and organized activities. You may prefer practical approaches and feel comfortable when tasks have a clear structure.",
            strengths: [
                "Responsible and dependable",
                "Careful with details",
                "Organized and consistent"
            ],
            growth: [
                "Be more flexible when plans change",
                "Explore alternative ways to solve problems",
                "Express your feelings when necessary"
            ]
        },

        ISFJ: {
            name: "The Defender",
            description: "You may value kindness, reliability, and meaningful connections. You often appreciate helping others and creating a comfortable environment for the people around you.",
            strengths: [
                "Considerate and supportive",
                "Reliable and responsible",
                "Attentive to other people's needs"
            ],
            growth: [
                "Learn to say no when necessary",
                "Recognize your own needs and priorities",
                "Become more comfortable with change"
            ]
        },

        ESTJ: {
            name: "The Executive",
            description: "You may enjoy organizing tasks, making practical decisions, and creating clear plans. You often appreciate structure, responsibility, and working toward measurable goals.",
            strengths: [
                "Organized and practical",
                "Responsible in completing tasks",
                "Confident in coordinating activities"
            ],
            growth: [
                "Consider different approaches before deciding",
                "Be patient with unexpected situations",
                "Listen to others before taking action"
            ]
        },

        ESFJ: {
            name: "The Consul",
            description: "You appreciate cooperation, friendship, and a welcoming environment. You may enjoy connecting with others and contributing to activities that bring people together.",
            strengths: [
                "Friendly and considerate",
                "Cooperative and supportive",
                "Attentive to group needs"
            ],
            growth: [
                "Become comfortable with different opinions",
                "Avoid depending too much on approval",
                "Make decisions based on your own values too"
            ]
        },

        ISTP: {
            name: "The Virtuoso",
            description: "You enjoy understanding how things work and finding practical solutions. You may prefer learning through direct experience and handling challenges independently.",
            strengths: [
                "Practical problem-solving",
                "Adaptable and observant",
                "Calm when facing challenges"
            ],
            growth: [
                "Communicate your thoughts more openly",
                "Consider long-term plans",
                "Recognize the importance of teamwork"
            ]
        },

        ISFP: {
            name: "The Adventurer",
            description: "You appreciate creativity, personal freedom, and meaningful experiences. You may enjoy expressing yourself in your own way, noticing details around you, and exploring activities that reflect your personal values.",
            strengths: [
                "Creative and expressive",
                "Sensitive to details and experiences",
                "Respectful of individuality"
            ],
            growth: [
                "Build confidence when sharing your ideas",
                "Develop clear plans for important goals",
                "Practice making decisions under pressure"
            ]
        },

        ESTP: {
            name: "The Entrepreneur",
            description: "You may enjoy taking action, experiencing new things, and responding to situations as they happen. You often appreciate practical challenges and learning through direct experience.",
            strengths: [
                "Adaptable and action-oriented",
                "Practical in handling challenges",
                "Comfortable in active environments"
            ],
            growth: [
                "Consider long-term consequences",
                "Pause and think before making decisions",
                "Develop patience with detailed tasks"
            ]
        },

        ESFP: {
            name: "The Entertainer",
            description: "You enjoy connecting with people, sharing experiences, and bringing energy to different activities. You may appreciate lively environments and expressing yourself creatively.",
            strengths: [
                "Friendly and enthusiastic",
                "Expressive and sociable",
                "Adaptable to new experiences"
            ],
            growth: [
                "Practice planning ahead",
                "Stay focused on long-term goals",
                "Make time for quiet reflection"
            ]
        }

    };
// =====================================
// FLOWER PERSONALITY COLLECTION
// =====================================

const personalityFlowers = {

    INTJ: {
        name: "Calla Lily",
        meaning: "Elegance, independent thinking, and strategic vision."
    },

    INTP: {
        name: "Hydrangea",
        meaning: "Curiosity, deep thinking, and exploration of ideas."
    },

    ENTJ: {
        name: "Dahlia",
        meaning: "Strength, determination, and leadership."
    },

    ENTP: {
        name: "Bird of Paradise",
        meaning: "Creativity, originality, and a love of exploration."
    },

    INFJ: {
        name: "Jasmine",
        meaning: "Sincerity, compassion, and meaningful connections."
    },

    INFP: {
        name: "Cosmos",
        meaning: "Imagination, personal values, and individuality."
    },

    ENFJ: {
        name: "Peony",
        meaning: "Warmth, encouragement, and bringing people together."
    },

    ENFP: {
        name: "Tulip",
        meaning: "Enthusiasm, optimism, and openness to new experiences."
    },

    ISTJ: {
        name: "Chrysanthemum",
        meaning: "Diligence, responsibility, and dependability."
    },

    ISFJ: {
        name: "Lily of the Valley",
        meaning: "Kindness, loyalty, and thoughtful care."
    },

    ESTJ: {
        name: "Sunflower",
        meaning: "Clear direction, confidence, and determination."
    },

    ESFJ: {
        name: "Gerbera",
        meaning: "Friendship, warmth, and a welcoming spirit."
    },

    ISTP: {
        name: "Iris",
        meaning: "Practical skill, adaptability, and independence."
    },

    ISFP: {
        name: "Anemone",
        meaning: "Self-expression, creativity, and individuality."
    },

    ESTP: {
        name: "Poppy",
        meaning: "Courage, spontaneity, and a love of action."
    },

    ESFP: {
        name: "Hibiscus",
        meaning: "Joy, expressiveness, and lively energy."
    }

};
    const result = personalityResults[type];


    questionNumber.textContent = "Your personality result";
    progressPercent.textContent = "100%";
    progressFill.style.width = "100%";

    questionContainer.innerHTML = `
        <div class="result-content">

            <span class="tag">YOUR PERSONALITY TYPE</span>

            <h2 class="result-type">${type}</h2>

            <h3>${result.name}</h3>

            <p class="result-description">
                ${result.description}
            </p>

            <div class="result-section">
                <h4>✦ Personality Strengths</h4>
                <ul>
                    ${result.strengths.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <div class="result-section">
                <h4>✦ Areas for Growth</h4>
                <ul>
                    ${result.growth.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <p class="result-disclaimer">
                This result is a fun reflection of your answers,
                not a psychological diagnosis or fixed description
                of who you are. Every person is unique and can grow
                beyond a personality type.
            </p>

            <button onclick="location.reload()">
                Take the Test Again ↻
            </button>

            <p class="result-home">
                <a href="index.html">← Back to Home</a>
            </p>

        </div>
    `;

          document.querySelector(".test-navigation").style.display = "none";
    document.querySelector(".test-note").style.display = "none";

} // Menutup fungsi showResult


// =====================================
// SHOW FIRST QUESTION
// =====================================

displayQuestion();

} // Menutup if (questionContainer)
