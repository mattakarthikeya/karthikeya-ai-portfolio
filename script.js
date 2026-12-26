
// ==========================================
// MATTA KARTHIKEYA - PORTFOLIO JAVASCRIPT
// ==========================================


// 1. CHATBOT ELEMENTS

const chatToggle = document.getElementById("chatToggle");
const chatBox = document.getElementById("chatBox");
const closeChat = document.getElementById("closeChat");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");


// 2. OPEN CHATBOT

if (chatToggle && chatBox) {
    chatToggle.addEventListener("click", () => {
        chatBox.classList.toggle("active");

        if (chatBox.classList.contains("active")) {
            chatInput.focus();
        }
    });
}


// 3. CLOSE CHATBOT

if (closeChat && chatBox) {
    closeChat.addEventListener("click", () => {
        chatBox.classList.remove("active");
    });
}


// 4. GET LIVE PORTFOLIO INFORMATION

function getPortfolioData() {

    return {
        about: document.querySelector("#about")?.innerText || "",
        skills: document.querySelector("#skills")?.innerText || "",
        certifications: document.querySelector("#certifications")?.innerText || "",
        projects: document.querySelector("#projects")?.innerText || "",
        education: document.querySelector("#education")?.innerText || "",
        contact: document.querySelector("#contact")?.innerText || "",
        experience: document.querySelector("#education")?.innerText || ""
    };

}

const portfolioSections = [
    {
        match: /\b(home|homepage|start page)\b/,
        explanation: "The home section introduces me, Matta Karthikeya, and gives visitors links to explore my work, contact me and view my profiles."
    },
    {
        match: /\b(about me|my background|background)\b/,
        explanation: "I am a Computer Science and Engineering student at Aditya University. I enjoy learning software development, exploring new technologies and building practical projects."
    },
    {
        match: /\b(skills?|technical toolkit|technology stack|tech stack)\b/,
        explanation: "My skills section covers programming with Java and Python; frontend technologies including HTML, CSS, JavaScript and React; backend development with Spring Boot; and tools such as Oracle SQL, Excel, Git and GitHub. These are technologies I use and continue to learn."
    },
    {
        match: /\b(certifications?|credentials?|hackathons?|google hack2skill|power bi certification|excel certification)\b/,
        explanation: "I have completed certifications in Excel and Power BI. I have also participated in Google Hack2Skill activities and Google Cloud hackathons."
    },
    {
        match: /\b(projects?|featured work)\b/,
        explanation: "My featured projects are a real-time chat application, a heart disease prediction system using a Support Vector Machine, and a text summarization system using natural language processing."
    },
    {
        match: /\b(education|experience|college|university|internship|academic)\b/,
        explanation: "I am pursuing a B.Tech in Computer Science Engineering at Aditya University. My portfolio also lists my previous studies and my completed Software Engineer internship at Ible Software."
    },
    {
        match: /\b(contact|email|reach out)\b/,
        explanation: "The Contact section has an email link and an invitation to get in touch about ideas, collaboration or opportunities."
    }
];

function findPortfolioSection(message) {
    return portfolioSections.find(section => section.match.test(message.toLowerCase()));
}


// 5. CHATBOT PERSONALITY - FIRST PERSON

function getBotResponse(message) {

    const msg = message.toLowerCase().trim();

    const data = getPortfolioData();
    const section = findPortfolioSection(msg);

    if (section && /\b(explain|describe|tell me about|what is|what are|overview)\b/.test(msg)) {
        return section.explanation;
    }

    // GREETINGS

    if (/\b(hi|hello|hey|hii|hai)\b/.test(msg)) {
        return "Hey! 👋 Welcome to my portfolio. I'm Matta Karthikeya. Thanks for visiting! Feel free to ask me anything about myself, my skills or my projects.";
    }

    // NAME

    if (
        msg.includes("your name") ||
        msg.includes("who are you")
    ) {
        return "I'm Matta Karthikeya, a third-year B.Tech Computer Science Engineering student. I'm passionate about technology, software development and exploring new opportunities.";
    }

    // ABOUT ME

    if (
        msg.includes("about yourself") ||
        msg.includes("tell me about yourself") ||
        msg.includes("introduce yourself") ||
        msg.includes("about you")
    ) {
        return "Sure! Let me introduce myself.\n\n" + data.about;
    }

    // PROJECTS

    if (
        msg.includes("project") ||
        msg.includes("work") ||
        msg.includes("application") ||
        msg.includes("built")
    ) {
        return "Of course! Let me share my project experience with you.\n\n" + data.projects;
    }

    // SKILLS

    if (
        msg.includes("skill") ||
        msg.includes("technology") ||
        msg.includes("tech stack") ||
        msg.includes("programming") ||
        msg.includes("tools")
    ) {
        return "Coming to my technical skills, these are the technologies and tools I work with and continuously learn:\n\n" + data.skills;
    }

    // EDUCATION

    if (
        msg.includes("education") ||
        msg.includes("college") ||
        msg.includes("university") ||
        msg.includes("cgpa") ||
        msg.includes("percentage") ||
        msg.includes("academic")
    ) {
        return "Coming to my educational background:\n\n" + data.education;
    }

    // EXPERIENCE

    if (
        msg.includes("experience") ||
        msg.includes("internship") ||
        msg.includes("company") ||
        msg.includes("professional")
    ) {
        return "Talking about my professional experience, I have worked as a Software Engineer Intern at Ible Software.\n\n" + data.experience;
    }

    // CAREER GOALS

    if (
        msg.includes("goal") ||
        msg.includes("career") ||
        msg.includes("future") ||
        msg.includes("ambition")
    ) {
        return "My goal is to become a skilled software developer. I want to strengthen my technical knowledge, gain practical experience and build applications that solve real-world problems.";
    }

    // HOBBIES AND INTERESTS

    if (
        msg.includes("hobby") ||
        msg.includes("interest") ||
        msg.includes("passion")
    ) {
        return "I enjoy exploring new technologies, learning new concepts, developing projects, solving programming problems and collaborating with people.";
    }

    // STRENGTHS

    if (
        msg.includes("strength") ||
        msg.includes("positive")
    ) {
        return "I believe my strengths are my willingness to learn, adaptability, teamwork and curiosity to explore new technologies. I always try to improve myself through practical experience.";
    }

    // CONTACT

    if (
        msg.includes("contact") ||
        msg.includes("email") ||
        msg.includes("reach") ||
        msg.includes("connect")
    ) {
        return "I'd be happy to connect with you! Here are my contact details:\n\n" + data.contact;
    }

    // GITHUB

    if (msg.includes("github")) {
        return "You can explore my GitHub profile here: https://github.com/mattakarthikeya";
    }

    // LINKEDIN

    if (msg.includes("linkedin")) {
        return "You can connect with me on LinkedIn through my profile. I'm always happy to connect with developers and technology enthusiasts!";
    }

    // LEETCODE

    if (msg.includes("leetcode") || msg.includes("coding practice")) {
        return "I also practice problem-solving on LeetCode. You can find my profile here: https://leetcode.com/u/mattakarthik/";
    }

    // ACHIEVEMENTS

    if (
        msg.includes("achievement") ||
        msg.includes("hackathon") ||
        msg.includes("award") ||
        msg.includes("certification")
    ) {
        return "I have completed certifications in Excel and Power BI. I have also participated in Google Hack2Skill activities and Google Cloud hackathons.\n\n" + data.certifications;
    }

    // THANK YOU

    if (
        msg.includes("thank") ||
        msg.includes("thanks")
    ) {
        return "You're most welcome! 😊 It was nice interacting with you. Thanks for taking the time to explore my portfolio!";
    }

    // GOODBYE

    if (
        msg.includes("bye") ||
        msg.includes("goodbye")
    ) {
        return "See you! Thanks for visiting my portfolio. Have a great day!";
    }

    // DEFAULT RESPONSE

    return "That's an interesting question! I may not have that information available in my portfolio right now. You can ask me about my education, technical skills, projects, internship experience or career goals. I'd be happy to share!";
}


// 6. DISPLAY MESSAGE

function addMessage(message, className) {

    const messageElement = document.createElement("div");

    messageElement.className = className;

    messageElement.textContent = message;

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// 7. CHAT FORM SUBMISSION

function submitAssistantMessage(message) {
    addMessage(message, "user-message");
    chatInput.value = "";

    const typing = document.createElement("div");
    typing.className = "bot-message";
    typing.textContent = "Thinking...";
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        typing.remove();
        const response = getBotResponse(message);
        addMessage(response, "bot-message");
    }, 600);
}

if (chatForm) {
    chatForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const message = chatInput.value.trim();
        if (!message) return;
        submitAssistantMessage(message);
    });
}

// 8. SMOOTH NAVIGATION

document.querySelectorAll(
    '.nav-links a, .hero-buttons a'
).forEach(link => {

    link.addEventListener("click", function(event) {

        const href = this.getAttribute("href");

        if (!href || !href.startsWith("#")) return;

        const target = document.querySelector(href);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 9. AI WELCOME VOICE

const aiWelcome = document.getElementById("aiWelcome");
const aiPerson = document.getElementById("aiPerson");
const welcomeVoice = document.getElementById("welcomeVoice");
const welcomeStatus = document.getElementById("welcomeStatus");
const enterPortfolio = document.getElementById("enterPortfolio");
const voiceTour = document.getElementById("voiceTour");
const tourStatus = document.getElementById("tourStatus");
const tourPause = document.getElementById("tourPause");
const tourNext = document.getElementById("tourNext");
const tourStop = document.getElementById("tourStop");
const welcomeText = "Hello! I am Karthikeya. Welcome to my portfolio. You can explore it now.";
const tourSteps = [
    {
        target: "#home",
        text: "This is the home section. It introduces me and my focus as a technology enthusiast. Use Explore Portfolio to jump to my projects, Contact Me to reach out, or the social links to visit my GitHub, LinkedIn and LeetCode."
    },
    {
        target: "#about",
        text: "The About section shares my background as a Computer Science student, my interest in software development, and how I enjoy learning, solving problems and building practical projects."
    },
    {
        target: "#skills",
        text: "The Technology Stack section lists the tools I work with and learn, including Java, Spring Boot, HTML, CSS, JavaScript, React, Oracle SQL, Excel, Python, Git and GitHub."
    },
    {
        target: "#certifications",
        text: "The Certifications and Hackathons section lists my completed Excel and Power BI certifications, along with my participation in Google Hack2Skill activities and Google Cloud hackathons."
    },
    {
        target: "#projects",
        text: "Featured Projects includes my real-time chat application, a heart disease prediction system using a Support Vector Machine, and a natural language processing text summarization system."
    },
    {
        target: "#education",
        text: "Education and Experience shows my Computer Science degree at Aditya University, my earlier studies, and my Software Engineer internship at Ible Software."
    },
    {
        target: "#contact",
        text: "The Contact section is where you can get in touch and find the email link."
    },
    {
        target: "#home",
        text: "There is also a chat button in the bottom-right corner. Open it to ask the MK AI Assistant about my skills, projects, education or experience. That completes the tour. Use the navigation links to explore any section again."
    }
];

let tourActive = false;
let tourPaused = false;
let tourStepIndex = 0;
let tourGeneration = 0;

function startGuidedTour() {
    aiWelcome.classList.add("hidden");
    voiceTour.hidden = false;
    tourActive = true;
    tourPaused = false;
    tourStepIndex = 0;
    tourGeneration += 1;
    tourPause.textContent = "Pause";
    tourPause.disabled = false;
    tourNext.disabled = false;
    tourStop.textContent = "Stop tour";
    speakTourStep();
}

function speakTourStep() {
    if (!tourActive || tourPaused) return;

    if (tourStepIndex >= tourSteps.length) {
        tourActive = false;
        tourStatus.textContent = "Tour complete. Explore the portfolio whenever you're ready.";
        tourPause.disabled = true;
        tourNext.disabled = true;
        tourStop.textContent = "Close";
        return;
    }

    const step = tourSteps[tourStepIndex];
    const target = document.querySelector(step.target);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });

    const speech = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(step.text);
    utterance.lang = "en-IN";
    utterance.rate = 0.94;
    utterance.pitch = 1;

    const voices = speech.getVoices();
    const preferredVoice =
        voices.find(voice => voice.lang && voice.lang.toLowerCase().startsWith("en-in")) ||
        voices.find(voice => voice.lang && voice.lang.toLowerCase().startsWith("en")) ||
        voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;

    const generation = tourGeneration;
    tourStatus.textContent = `Section ${tourStepIndex + 1} of ${tourSteps.length}: ${step.text}`;
    utterance.onend = () => {
        if (!tourActive || generation !== tourGeneration) return;
        tourStepIndex += 1;
        speakTourStep();
    };
    utterance.onerror = event => {
        if (!tourActive || generation !== tourGeneration) return;
        tourStatus.textContent = event.error === "not-allowed"
            ? "The browser blocked the tour voice. Try the Next button or check browser sound settings."
            : "Voice playback stopped. Use Next to continue the tour.";
    };

    speech.speak(utterance);
}

function speakWelcome() {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        welcomeVoice.textContent = "Voice unavailable";
        welcomeVoice.disabled = true;
        welcomeStatus.textContent = "This browser does not support speech. Try opening the page in Chrome or Edge.";
        return;
    }

    const speech = window.speechSynthesis;
    if (speech.speaking || speech.pending) speech.cancel();
    welcomeStatus.textContent = "Starting voice...";

    const utterance = new SpeechSynthesisUtterance(welcomeText);
    const voices = speech.getVoices();
    const preferredVoice =
        voices.find(voice => voice.lang && voice.lang.toLowerCase().startsWith("en-in")) ||
        voices.find(voice => voice.lang && voice.lang.toLowerCase().startsWith("en")) ||
        voices[0];

    utterance.lang = "en-IN";
    utterance.rate = 0.92;
    utterance.pitch = 1;
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onstart = () => {
        aiPerson.classList.add("is-speaking");
        welcomeVoice.textContent = "Playing...";
        welcomeStatus.textContent = "Speaking...";
    };
    utterance.onend = () => {
        aiPerson.classList.remove("is-speaking");
        welcomeVoice.textContent = "Hear welcome again";
        welcomeStatus.textContent = "Welcome! You can explore the portfolio now.";
        startGuidedTour();
    };
    utterance.onerror = event => {
        aiPerson.classList.remove("is-speaking");
        welcomeVoice.textContent = "Try voice again";
        welcomeStatus.textContent = event.error === "not-allowed"
            ? "Your browser blocked speech. Try clicking Hear welcome again, or check your browser's sound settings."
            : "Voice playback failed. Check your device audio and try again.";
    };

    speech.speak(utterance);
}

function closeWelcome() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    aiPerson.classList.remove("is-speaking");
    aiWelcome.classList.add("hidden");
    document.body.focus();
}

if (welcomeVoice) welcomeVoice.addEventListener("click", speakWelcome);
if (enterPortfolio) enterPortfolio.addEventListener("click", closeWelcome);
if (tourPause) {
    tourPause.addEventListener("click", () => {
        if (!tourActive) return;
        tourPaused = !tourPaused;
        if (tourPaused) {
            window.speechSynthesis.pause();
            tourPause.textContent = "Resume";
            tourStatus.textContent = "Tour paused.";
        } else {
            window.speechSynthesis.resume();
            tourPause.textContent = "Pause";
        }
    });
}
if (tourNext) {
    tourNext.addEventListener("click", () => {
        if (!tourActive) return;
        tourGeneration += 1;
        tourStepIndex += 1;
        window.speechSynthesis.cancel();
        if (tourPaused) {
            tourPaused = false;
            tourPause.textContent = "Pause";
        }
        speakTourStep();
    });
}
if (tourStop) {
    tourStop.addEventListener("click", () => {
        tourGeneration += 1;
        tourActive = false;
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        voiceTour.hidden = true;
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && aiWelcome && !aiWelcome.classList.contains("hidden")) {
        closeWelcome();
    }
});


// 10. CONSOLE MESSAGE

console.log(
    "Welcome to Matta Karthikeya's Portfolio!"
);

console.log(
    "Portfolio JavaScript Loaded Successfully!"
);
