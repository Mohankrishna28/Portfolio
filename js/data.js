/**
 * Portfolio Content Data Store - Mohan Krishna Murikipudi
 * Real data populated from official resume: Internships, Projects, Skills, Certifications, and Academic Records.
 */

const PORTFOLIO_DATA = {
    experience: [
        {
            role: "Data Analytics Intern",
            company: "ElevanceSkills Technology Private Limited",
            period: "Internship Project",
            projectTitle: "Google Play Store Data Analytics & Intelligence Dashboard",
            techStack: ["Python", "Pandas", "NumPy", "Streamlit", "Scikit-learn", "Plotly", "Matplotlib", "Seaborn", "NLP"],
            bulletPoints: [
                "Cleaned and preprocessed a large Google Play Store dataset using Pandas and NumPy, resolving missing values, duplicates, and category inconsistencies to produce analysis-ready data.",
                "Conducted exploratory data analysis (EDA) across app categories, ratings, installs, and pricing to surface key market trends.",
                "Built an interactive Streamlit dashboard with Plotly and Matplotlib visualizations for real-time filtering by category, rating, and geography.",
                "Implemented an NLP-based sentiment analysis pipeline on user reviews to classify feedback polarity and support app-improvement insights.",
                "Trained a Scikit-learn machine learning model to predict app ratings from store metadata, evaluated on held-out test data.",
                "Performed time-series analysis of install trends to identify seasonal and category-level growth patterns.",
                "Delivered a documented, version-controlled GitHub repository and a final technical report summarizing business insights and recommendations."
            ]
        }
    ],

    projects: [
        {
            id: "jarvis-ai",
            name: "JARVIS AI Operating System",
            category: "ai-web",
            categoryLabel: "AI + LLM + Desktop OS Automation",
            tagline: "Voice-Controlled Desktop AI Assistant powered by Ollama LLM & SQLite",
            description: "A modular voice-controlled desktop AI assistant engineered across 8 object-oriented modules, executing 30+ automated OS actions via fuzzy matching and featuring a real-time multithreaded hardware monitoring dashboard.",
            pipeline: ["Voice Command Input", "Fuzzy Action Matcher", "Ollama LLM Engine", "ThreadPoolExecutor", "Thread-Safe SQLite Logging"],
            technologies: ["Python", "Ollama LLM", "CustomTkinter", "SQLite", "ThreadPoolExecutor", "Fuzzy Matching", "OOP", "Multithreading"],
            architecture: {
                flow: "Voice Input / GUI Event ➔ Fuzzy Matching Engine ➔ Ollama Local LLM Inference ➔ ThreadPoolExecutor Multithreaded Execution ➔ SQLite Thread-Safe Log Store & CustomTkinter HMI",
                components: [
                    { name: "Voice & Speech Engine", detail: "Real-time speech recognition and fuzzy matching parser for 30+ system automation directives." },
                    { name: "Local LLM Inference Engine", detail: "Integrated Ollama LLM execution engine for offline context-aware natural language processing." },
                    { name: "Multithreaded Hardware HMI", detail: "CustomTkinter dashboard displaying live CPU, RAM, and GPU telemetry refreshing every 2 seconds via ThreadPoolExecutor." },
                    { name: "Thread-Safe Storage", detail: "SQLite logging layer guaranteeing thread-safe transaction records for all user commands and AI chat history." }
                ]
            },
            problem: "Desktop users require an offline, privacy-focused, voice-enabled assistant capable of executing complex OS tasks and hardware telemetry monitoring without cloud latency.",
            challenges: [
                { problem: "Preventing GUI freezes during heavy LLM inference and hardware polling.", solution: "Isolated background tasks using Python's ThreadPoolExecutor and thread-safe queue channels." },
                { problem: "Ensuring database stability across multi-threaded writes.", solution: "Implemented connection pooling and isolated SQLite write transactions per worker thread." }
            ],
            keyFeatures: [
                "Modular architecture structured across 8 object-oriented design patterns",
                "30+ automated OS actions executed via fuzzy matching and voice command triggers",
                "Real-time CPU/RAM/GPU hardware telemetry dashboard refreshing every 2 seconds",
                "Thread-safe SQLite logging for complete command tracking and chat history"
            ],
            results: "Built a production-grade desktop AI operating system combining local LLM capabilities, real-time hardware telemetry, and thread-safe database logging.",
            githubUrl: "https://github.com/Mohankrishna28",
            liveDemoUrl: null,
            badge: "Top AI Project"
        },
        {
            id: "cropwise-ai",
            name: "CropWise AI — Crop Disease Detection",
            category: "ai-web",
            categoryLabel: "AI + Vision API + Full Stack",
            tagline: "Intelligent Agricultural Leaf Disease Diagnostic Platform with 87% Accuracy",
            description: "An AI-powered agricultural diagnosis platform providing instant leaf disease detection, symptom breakdown, and treatment guidance using Flask REST APIs and Google Gemini Vision API.",
            pipeline: ["Leaf Image Upload", "Flask REST API", "Gemini Vision API", "87% Accuracy Model", "Actionable Diagnostic HMI"],
            technologies: ["Python", "Flask", "Google Gemini Vision API", "JavaScript", "HTML5", "CSS3", "Chart.js"],
            architecture: {
                flow: "User Leaf Image Upload ➔ Flask REST API Endpoint ➔ Gemini Vision API Processing ➔ 15+ Category Disease Scoring ➔ Actionable Treatment Dashboard",
                components: [
                    { name: "Web HMI Interface", detail: "Responsive diagnostic portal featuring real-time image upload preview and severity scoring charts." },
                    { name: "Flask REST Backend", detail: "Python Flask server handling secure image payload validation, multipart routing, and Gemini API orchestration." },
                    { name: "Gemini Vision AI Engine", detail: "Google Gemini Vision API evaluating 15+ crop disease categories with 87% benchmark accuracy." },
                    { name: "Treatment Synthesis", detail: "Structured diagnostic response generator mapping identified plant pathologies to chemical and organic remediation protocols." }
                ]
            },
            problem: "Farmers lose critical yield due to delayed crop disease diagnosis and lack of immediate access to agricultural experts.",
            challenges: [
                { problem: "High latency in image processing.", solution: "Optimized image resolution scaling and streamlined JSON serialization to achieve a 65% reduction in diagnosis time." },
                { problem: "Diverse disease category classification.", solution: "Structured multi-shot prompt templates to evaluate over 15 distinct crop disease categories." }
            ],
            keyFeatures: [
                "87% benchmark diagnostic accuracy powered by Google Gemini Vision API",
                "Real-time disease classification covering 15+ distinct agricultural pathologies",
                "Reduced farmer diagnosis time by 65% across 50+ prototype user evaluations",
                "Instant step-by-step organic and chemical treatment recommendation output"
            ],
            results: "Successfully validated with 50+ prototype users, reducing diagnosis time by 65% with stable end-to-end performance.",
            githubUrl: "https://github.com/Mohankrishna28",
            liveDemoUrl: null,
            badge: "Validated Impact"
        },
        {
            id: "person-detector-ai",
            name: "Person Detector AI — Surveillance System",
            category: "ai-web",
            categoryLabel: "Computer Vision + Real-Time Video AI",
            tagline: "Real-Time Multi-Target Surveillance Tracker (30 FPS, 92% Confidence)",
            description: "A high-performance computer vision surveillance system tracking up to 12 targets simultaneously at 30 FPS with 92% confidence and under 50ms alert latency using OpenCV, YOLOv8, and WebSockets.",
            pipeline: ["Video Stream Capture", "OpenCV Frame Preprocessing", "YOLOv8 Object Detection", "WebSocket Event Broadcast", "<50ms Alert Latency"],
            technologies: ["Python", "OpenCV", "YOLOv8", "WebSockets", "Computer Vision", "Real-Time Tracking"],
            architecture: {
                flow: "RTSP/Camera Stream ➔ OpenCV Frame Capture & Preprocessing ➔ YOLOv8 Neural Network Inference ➔ Multi-Target Tracking Engine ➔ WebSocket Low-Latency Alert Dispatch",
                components: [
                    { name: "Video Ingestion Pipeline", detail: "OpenCV stream reader decoding live video frames under varied lighting and high occlusion conditions." },
                    { name: "YOLOv8 Neural Detection", detail: "YOLOv8 deep neural network executing real-time object classification and bounding box estimation." },
                    { name: "Multi-Target Tracker", detail: "Inertial bounding box correlation engine tracking up to 12 distinct human targets simultaneously." },
                    { name: "WebSocket Alert Engine", detail: "Asynchronous WebSocket broadcast server pushing detection alerts in under 50 milliseconds." }
                ]
            },
            problem: "Security surveillance systems require low-latency, high-accuracy target tracking that functions reliably across complex, varied lighting and occluded frame environments.",
            challenges: [
                { problem: "Maintaining 30 FPS throughput under heavy frame occlusion.", solution: "Optimized frame buffer sizing and GPU acceleration bindings for YOLOv8 model inference." },
                { problem: "Ensuring sub-50ms alert latency.", solution: "Replaced HTTP polling with non-blocking WebSocket event emitters for real-time telemetry." }
            ],
            keyFeatures: [
                "Tracks 12 targets simultaneously at 30 FPS with 92% detection confidence",
                "Ultra-low alert latency (<50ms) via real-time WebSocket communication",
                "Processed over 10,000+ frame datasets under varied lighting and heavy occlusion",
                "Built on OpenCV and YOLOv8 deep learning vision architectures"
            ],
            results: "Processed 10,000+ video frames under rigorous lighting variations, maintaining 92% detection confidence and sub-50ms alert latency.",
            githubUrl: "https://github.com/Mohankrishna28",
            liveDemoUrl: null,
            badge: "Computer Vision"
        },
        {
            id: "google-play-analytics",
            name: "Google Play Store Analytics & Intelligence Dashboard",
            category: "data-analytics",
            categoryLabel: "Data Science + ML Rating Prediction",
            tagline: "End-to-End Market Intelligence & ML Rating Prediction Platform",
            description: "Full-scale data analytics and machine learning project based on Google Play Store app data, featuring automated data cleaning, EDA, NLP sentiment analysis on user reviews, and Scikit-learn ML rating prediction.",
            pipeline: ["Raw PlayStore Dataset", "Pandas Cleaning & Imputation", "NLP Review Sentiment Pipeline", "Scikit-Learn Rating Model", "Streamlit Interactive HMI"],
            technologies: ["Python", "Pandas", "NumPy", "Streamlit", "Scikit-learn", "Plotly", "Matplotlib", "Seaborn", "NLP"],
            architecture: {
                flow: "Raw App Store Dataset ➔ Pandas Data Cleaning & Missing Value Imputation ➔ NLP Review Polarity Analysis ➔ Scikit-learn Rating Model Training ➔ Streamlit Interactive Analytics Portal",
                components: [
                    { name: "Preprocessing Engine", detail: "Pandas pipeline converting price string formats, imputing median values, and removing duplicate app metadata." },
                    { name: "NLP Sentiment Analyzer", detail: "TextBlob/NLTK pipeline categorizing user reviews into positive, neutral, and negative polarity scores." },
                    { name: "Scikit-Learn ML Model", detail: "Supervised machine learning regressor predicting app store ratings evaluated on held-out test datasets." },
                    { name: "Interactive Streamlit Portal", detail: "Multi-tab visual dashboard with category dropdowns, pricing model comparison, and time-series install trends." }
                ]
            },
            problem: "App publishers need data-driven market intelligence, sentiment feedback classification, and predictive rating insights to optimize app store positioning.",
            challenges: [
                { problem: "Handling irregular, missing, and corrupted app store data fields.", solution: "Built regex cleaning utilities and median imputation transformers in Pandas." },
                { problem: "Extracting meaningful sentiment signals from noisy user text reviews.", solution: "Engineered text cleaning pipelines (stop-word removal, lemmatization) before polarity scoring." }
            ],
            keyFeatures: [
                "Cleaned and preprocessed large Google Play Store dataset resolving duplicates & missing values",
                "NLP-based sentiment analysis pipeline analyzing user review feedback polarity",
                "Trained Scikit-learn machine learning model to predict app ratings from store metadata",
                "Interactive Streamlit dashboard featuring Plotly, Matplotlib, and time-series growth analysis"
            ],
            results: "Delivered a production-ready analytics repository & technical report, demonstrating complete mastery of Pandas, EDA, Scikit-learn, and Streamlit dashboard design.",
            githubUrl: "https://github.com/Mohankrishna28",
            liveDemoUrl: null,
            badge: "Internship Project"
        }
    ],

    skills: [
        {
            category: "programming",
            categoryName: "Programming Languages",
            icon: "code",
            description: "Core languages used for software development, data science, and system design.",
            items: [
                { name: "Python", level: "Primary / Advanced", detail: "Flask, Streamlit, Pandas, OpenCV, Gemini Vision API, Scikit-learn, Ollama LLM" },
                { name: "Java", level: "Solid Core", detail: "Object-oriented programming, classes, collections, standard algorithms" },
                { name: "C", level: "Engineering Base", detail: "Pointer arithmetic, memory management, micro-controller logic" },
                { name: "SQL", level: "Proficient", detail: "SQLite, relational queries, schema design, thread-safe database transactions" }
            ]
        },
        {
            category: "ai-ml",
            categoryName: "AI / ML & Computer Vision",
            icon: "brain",
            description: "Generative AI, LLMs, Computer Vision, and Machine Learning algorithms.",
            items: [
                { name: "Generative AI & LLMs", level: "Applied Focus", detail: "Google Gemini Vision API, Ollama LLM, Prompt Engineering, Multimodal AI" },
                { name: "Computer Vision & YOLOv8", level: "Applied Focus", detail: "OpenCV, YOLOv8 target tracking (30 FPS, 92% confidence), frame processing" },
                { name: "Machine Learning & Scikit-Learn", level: "Proficient", detail: "Regression models, rating prediction, evaluation metrics, feature engineering" },
                { name: "Natural Language Processing (NLP)", level: "Applied", detail: "Text preprocessing, sentiment analysis pipelines, user review polarity scoring" }
            ]
        },
        {
            category: "data-analytics",
            categoryName: "Data Science & Analytics",
            icon: "bar-chart-2",
            description: "Data processing, exploratory analysis, and statistical visualization tools.",
            items: [
                { name: "Pandas & NumPy", level: "Proficient", detail: "Data cleaning, imputation, deduplication, series transformations, aggregation" },
                { name: "Data Visualization", level: "Proficient", detail: "Plotly, Matplotlib, Seaborn interactive charts, trend curves, heatmaps" },
                { name: "Exploratory Data Analysis (EDA)", level: "Applied", detail: "Statistical modelling, distribution analysis, time-series install trend analysis" },
                { name: "Data Structures & Algorithms", level: "Core Foundation", detail: "Arrays, HashMaps, Trees, Graphs, Sorting, Searching, Complexity Analysis" }
            ]
        },
        {
            category: "web-backend",
            categoryName: "Frameworks & Backend Tools",
            icon: "globe",
            description: "Web APIs, desktop GUIs, asynchronous tools, and database systems.",
            items: [
                { name: "Flask & REST APIs", level: "Hands-on Projects", detail: "Micro-framework routing, API endpoint design, image payload handling" },
                { name: "Streamlit & CustomTkinter", level: "Hands-on Projects", detail: "Interactive data analytics web dashboards & multithreaded desktop GUIs" },
                { name: "Multithreading & WebSockets", level: "Applied", detail: "ThreadPoolExecutor async tasks, sub-50ms low latency WebSocket alert servers" },
                { name: "SQLite & Relational DBMS", level: "Applied", detail: "Thread-safe logging, connection pooling, relational schema design" }
            ]
        },
        {
            category: "cs-fundamentals",
            categoryName: "CS Fundamentals & Tools",
            icon: "cpu",
            description: "Core engineering principles, version control, and development environments.",
            items: [
                { name: "Object-Oriented Programming (OOP)", level: "Core Concept", detail: "Encapsulation, Polymorphism, Modular 8-module software architectures" },
                { name: "DBMS & REST Architecture", level: "Core Concept", detail: "ACID properties, HTTP verbs, JSON data payloads, database normalization" },
                { name: "Git & GitHub", level: "Daily Use", detail: "Version control, repository management, commit hygiene, open source" },
                { name: "VS Code & Jupyter", level: "Primary IDEs", detail: "Python virtual environments, debugging, notebook data workflows" }
            ]
        }
    ],

    education: [
        {
            institution: "Vignan Institute of Technology & Science",
            degree: "Bachelor of Technology — Electronics & Communication Engineering",
            period: "2023 – 2027",
            score: "7.60 CGPA",
            type: "Undergraduate Engineering"
        },
        {
            institution: "Sri Gayathri Junior College",
            degree: "Intermediate (MPC — Maths, Physics, Chemistry)",
            period: "2021 – 2023",
            score: "93%",
            type: "Higher Secondary"
        },
        {
            institution: "Sri Chaitanya Techno School",
            degree: "Secondary School Certificate (SSC)",
            period: "2020 – 2021",
            score: "10.0 GPA",
            type: "High School"
        }
    ],

    whyHireMe: [
        {
            title: "Strong Engineering & Academic Foundation",
            icon: "award",
            description: "Consistently strong academic track record (10.0 GPA SSC, 93% Intermediate, 7.60 B.Tech CGPA at Vignan Institute of Technology & Science) demonstrating high learning capability."
        },
        {
            title: "Proven Data Analytics Internship Experience",
            icon: "briefcase",
            description: "Completed data analytics internship at ElevanceSkills Technology, building end-to-end Pandas data cleaning, NLP sentiment analysis, and Streamlit dashboards."
        },
        {
            title: "Hands-On Generative AI & Computer Vision Builder",
            icon: "brain",
            description: "Built production-grade AI systems including JARVIS AI OS (Ollama LLM), CropWise AI (Gemini Vision API), and Person Detector AI (YOLOv8 + OpenCV 30 FPS tracking)."
        },
        {
            title: "Python + Java + SQL + DSA Core",
            icon: "code-2",
            description: "Solid technical grounding across Python, Java, SQL querying, Data Structures & Algorithms, OOP principles, and thread-safe SQLite database design."
        },
        {
            title: "Multithreaded & Low-Latency API Engineering",
            icon: "zap",
            description: "Experience engineering asynchronous, multithreaded software pipelines using ThreadPoolExecutor and WebSockets delivering sub-50ms latency."
        },
        {
            title: "System-Level Problem Solving Mindset",
            icon: "target",
            description: "Combines ECE hardware-software understanding with software design discipline to build scalable, fault-tolerant applications."
        }
    ],

    howIThink: [
        {
            step: "01",
            title: "Understand",
            subtitle: "Problem & Dataset Analysis",
            description: "I break down complex requirements, inspect input datasets, define API contracts, and map key technical performance targets (e.g. FPS, accuracy, latency).",
            icon: "search"
        },
        {
            step: "02",
            title: "Design",
            subtitle: "System & Pipeline Architecture",
            description: "I select appropriate frameworks (Flask, Streamlit, OpenCV, YOLOv8), design thread-safe database schemas, and map out modular OOP components.",
            icon: "compass"
        },
        {
            step: "03",
            title: "Build",
            subtitle: "Clean Code & AI/ML Integration",
            description: "I write clean, modular Python/Java code, integrate AI models (Gemini Vision, Ollama, YOLOv8, Scikit-learn), and construct interactive visual HMIs.",
            icon: "box"
        },
        {
            step: "04",
            title: "Improve",
            subtitle: "Evaluation & Performance Optimization",
            description: "I benchmark accuracy (87% CropWise AI), optimize latency (<50ms WebSockets), benchmark frame rates (30 FPS YOLOv8), and refine user experience.",
            icon: "trending-up"
        }
    ],

    certifications: [
        {
            title: "Google Data Analytics Professional Certificate",
            issuer: "Coursera / Google",
            category: "Data Science",
            description: "Professional certification covering data cleaning, EDA, SQL querying, data visualization, and statistical analytical decision making.",
            badge: "Professional Certificate"
        },
        {
            title: "Python & AI Fundamentals",
            issuer: "Coursera",
            category: "Artificial Intelligence",
            description: "Mastery of core Python programming, object-oriented software design, AI application fundamentals, and algorithm implementation.",
            badge: "Specialization"
        },
        {
            title: "Getting Started with Generative AI",
            issuer: "IBM",
            category: "Generative AI",
            description: "Comprehensive instruction in Generative AI architectures, Large Language Models (LLMs), prompt engineering, and AI tool integration.",
            badge: "IBM Verified"
        },
        {
            title: "NPTEL: Internet of Things (IoT)",
            issuer: "NPTEL / IIT",
            category: "IoT & Systems",
            description: "Academic certification covering IoT protocol stacks, microcontrollers, sensor data telemetry, and edge system integration.",
            badge: "Academic Certification"
        },
        {
            title: "NPTEL: Fundamentals of Electronics",
            issuer: "NPTEL / IIT",
            category: "Engineering Core",
            description: "Rigorous academic training in electronic circuit analysis, digital logic design, and system-level hardware fundamentals.",
            badge: "Engineering Core"
        }
    ],

    recruiterSummary: {
        headline: "Mohan Krishna Murikipudi — Recruiter 30-Second Summary",
        degree: "B.Tech in ECE (2023–2027) | 7.60 CGPA | Vignan Institute of Technology & Science",
        academics: "SSC: 10.0 GPA | Intermediate (MPC): 93%",
        targetRoles: "Software Engineer | Digital Specialist Engineer | Python Developer | AI/ML Engineer | Data Analyst",
        keySkills: ["Python", "Java", "SQL", "Flask", "Streamlit", "Ollama LLM", "Gemini Vision API", "YOLOv8", "OpenCV", "Pandas", "Scikit-Learn", "DSA"],
        topProjects: [
            "JARVIS AI Operating System (Ollama LLM + CustomTkinter + ThreadPoolExecutor + SQLite)",
            "CropWise AI (Flask + Gemini Vision API — 87% Accuracy, 65% faster diagnosis)",
            "Person Detector AI Surveillance (YOLOv8 + OpenCV — 30 FPS, 92% confidence, <50ms alert latency)",
            "Google Play Store Analytics Dashboard (ElevanceSkills Internship — Pandas + NLP + Scikit-Learn)"
        ],
        strengths: "Proven Data Analytics Internship + 10.0/93% Academic Excellence + Hands-On Generative AI & Computer Vision Projects + Core Software Fundamentals."
    }
};

if (typeof module !== 'undefined') {
    module.exports = PORTFOLIO_DATA;
}
