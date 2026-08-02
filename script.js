const jobData = {

    frontend: {

        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "Git",
            "Responsive Design",
            "React"
        ],

        roadmap: [
            "Learn HTML and semantic web structure",
            "Master CSS and responsive design",
            "Learn JavaScript fundamentals",
            "Practice DOM manipulation",
            "Learn Git and GitHub",
            "Learn React",
            "Build and deploy real-world projects"
        ],

        projects: [
            "Personal Portfolio Website",
            "Weather Application",
            "E-commerce Frontend",
            "AI-powered Study Dashboard"
        ],

        questions: [
            "What is the difference between HTML, CSS and JavaScript?",
            "What is the DOM?",
            "What is responsive web design?",
            "What are JavaScript promises?",
            "What is React and why is it used?"
        ]
    },


    backend: {

        skills: [
            "Programming Fundamentals",
            "Python",
            "SQL",
            "REST API",
            "Git",
            "Database",
            "Backend Framework"
        ],

        roadmap: [
            "Learn programming fundamentals",
            "Learn Python",
            "Learn SQL and databases",
            "Understand REST APIs",
            "Learn Flask or FastAPI",
            "Build backend projects",
            "Deploy your application"
        ],

        projects: [
            "Task Management API",
            "Student Management System",
            "Blog REST API",
            "AI-powered Resume API"
        ],

        questions: [
            "What is a REST API?",
            "What is the difference between SQL and NoSQL?",
            "What is HTTP?",
            "What is authentication?",
            "How does a backend server work?"
        ]
    },


    fullstack: {

        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Node.js",
            "Express",
            "Database",
            "Git"
        ],

        roadmap: [
            "Learn HTML and CSS",
            "Master JavaScript",
            "Learn React",
            "Learn Node.js",
            "Learn Express.js",
            "Learn databases",
            "Build and deploy full-stack applications"
        ],

        projects: [
            "Full Stack Job Portal",
            "E-commerce Application",
            "Student Management Platform",
            "AI Career Guidance Platform"
        ],

        questions: [
            "What is the difference between frontend and backend?",
            "How does an API work?",
            "What is React?",
            "What is Node.js?",
            "How do you connect a frontend to a backend?"
        ]
    },


    data: {

        skills: [
            "Python",
            "SQL",
            "Statistics",
            "NumPy",
            "Pandas",
            "Data Visualization",
            "Machine Learning"
        ],

        roadmap: [
            "Learn Python",
            "Learn SQL",
            "Study statistics fundamentals",
            "Learn NumPy and Pandas",
            "Learn data visualization",
            "Learn machine learning",
            "Build data science projects"
        ],

        projects: [
            "Sales Prediction System",
            "Customer Churn Prediction",
            "Student Performance Analysis",
            "Movie Recommendation System"
        ],

        questions: [
            "What is the difference between supervised and unsupervised learning?",
            "What is overfitting?",
            "What is a confusion matrix?",
            "What is Pandas used for?",
            "What is the difference between classification and regression?"
        ]
    },


    aiml: {

        skills: [
            "Python",
            "NumPy",
            "Pandas",
            "Statistics",
            "Machine Learning",
            "Deep Learning",
            "Git"
        ],

        roadmap: [
            "Learn Python programming",
            "Learn NumPy and Pandas",
            "Study statistics and probability",
            "Learn machine learning algorithms",
            "Learn neural networks",
            "Explore deep learning",
            "Build and deploy AI applications"
        ],

        projects: [
            "AI Resume Analyzer",
            "Image Classification System",
            "AI Chatbot",
            "SkillGap AI Career Assistant"
        ],

        questions: [
            "What is machine learning?",
            "What is deep learning?",
            "What is a neural network?",
            "What is overfitting?",
            "What is the difference between AI, ML and deep learning?"
        ]
    }
};


function analyzeSkills() {

    const role = document.getElementById("jobRole").value;

    const input = document
        .getElementById("skills")
        .value
        .toLowerCase();

    if (!role || !input) {

        alert(
            "Please select a job role and enter your skills."
        );

        return;
    }


    const userSkills = input
        .split(",")
        .map(skill => skill.trim());


    const data = jobData[role];


    const missingSkills = data.skills.filter(skill => {

        return !userSkills.some(userSkill =>
            userSkill.includes(skill.toLowerCase()) ||
            skill.toLowerCase().includes(userSkill)
        );

    });


    displayCurrentSkills(userSkills);

    displayMissingSkills(missingSkills);

    displayRoadmap(data.roadmap);

    displayProjects(data.projects);

    displayQuestions(data.questions);


    document
        .getElementById("results")
        .classList
        .remove("hidden");
}


function displayCurrentSkills(skills) {

    const element =
        document.getElementById("currentSkills");

    element.innerHTML = "";

    skills.forEach(skill => {

        const li = document.createElement("li");

        li.textContent =
            skill.charAt(0).toUpperCase() +
            skill.slice(1);

        element.appendChild(li);

    });
}


function displayMissingSkills(skills) {

    const element =
        document.getElementById("missingSkills");

    element.innerHTML = "";

    if (skills.length === 0) {

        element.innerHTML =
            "<li>🎉 Great! You have all the required skills.</li>";

        return;
    }


    skills.forEach(skill => {

        const li =
            document.createElement("li");

        li.textContent = skill;

        element.appendChild(li);

    });
}


function displayRoadmap(roadmap) {

    const element =
        document.getElementById("roadmap");

    element.innerHTML = "";

    roadmap.forEach((step, index) => {

        const div =
            document.createElement("div");

        div.className =
            "roadmap-step";

        div.innerHTML =
            `<strong>Step ${index + 1}</strong><br>${step}`;

        element.appendChild(div);

    });
}


function displayProjects(projects) {

    const element =
        document.getElementById("projects");

    element.innerHTML = "";

    projects.forEach(project => {

        const li =
            document.createElement("li");

        li.textContent = project;

        element.appendChild(li);

    });
}


function displayQuestions(questions) {

    const element =
        document.getElementById("interviewQuestions");

    element.innerHTML = "";

    questions.forEach(question => {

        const li =
            document.createElement("li");

        li.textContent = question;

        element.appendChild(li);

    });
}