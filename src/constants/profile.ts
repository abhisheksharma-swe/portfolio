/**
 * Public profile content. Edit this file to update the public pages.
 * Everything here is visible to anyone who visits the site.
 */

/** Where contact form messages are sent */
export const CONTACT_EMAIL = "abhisheksharma.byte@gmail.com";

export const PROFILE = {
  location: "Mumbai, India",
  availability: "Open to Android Developer roles",
  headline:
    "I ship production Android apps with Kotlin and Jetpack Compose, and back them with Spring Boot APIs and on-device AI.",
  summary:
    "Final-year Computer Engineering student (Honours in AI & ML) already working in production: I build features for Funtapp, an app serving 1,000+ users, at InfaYou Digital.",
  links: {
    github: "https://github.com/abhisheksharma-swe",
    linkedin: "https://www.linkedin.com/in/abhisheksharma-dev",
    // Add a resume URL (for example "/resume.pdf") to show the Resume button.
    resume: "/resume.pdf",
  },
};

export const STATS = [
  { value: "1,000+", label: "Users on the app I build" },
  { value: "10+", label: "REST APIs integrated" },
  { value: "~25%", label: "Performance improvement" },
  { value: "2+", label: "Play Store builds released" },
];

export const CAPABILITIES = [
  {
    title: "Android apps, end to end",
    desc: "Compose or XML interfaces, MVVM and Clean Architecture, local storage, payments, notifications and Play Store releases.",
    proof: "InfaYou Digital, MediWise, NeoPark",
  },
  {
    title: "Backends and real-time features",
    desc: "REST and WebSocket APIs, authentication with roles, and databases, using Spring Boot or FastAPI.",
    proof: "MediWise, E-Library",
  },
  {
    title: "AI inside the product",
    desc: "On-device vision with ML Kit and TensorFlow Lite, server-side models behind an API, and Gemini features.",
    proof: "FaceStory, SkyGrid, BlogPulse",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Android",
    skills: ["Kotlin", "Java", "Android SDK", "Jetpack Compose", "XML", "Material Design 3", "Navigation Compose", "Room", "SQLite"],
  },
  {
    title: "Architecture & State",
    skills: ["MVVM", "Clean Architecture", "Repository Pattern", "Coroutines", "StateFlow", "ViewModel & Lifecycle"],
  },
  {
    title: "Backend & Integration",
    skills: ["Retrofit", "REST APIs", "WebSocket", "Spring Boot", "Firebase", "PostgreSQL", "Payment gateways", "Third-party SDKs"],
  },
  { title: "AI / ML", skills: ["TensorFlow Lite", "ML Kit", "On-device AI", "Gemini API"] },
  {
    title: "Testing & Tools",
    skills: ["JUnit", "AndroidX Test", "Espresso", "Android Profiler", "Git", "GitHub", "Docker", "Postman"],
  },
  {
    title: "CS Fundamentals",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

const REPO = "https://github.com/abhisheksharma-swe/";

export const CASE_STUDIES = [
  {
    title: "Funtapp",
    highlights: [
      "Short-video and entertainment app, live on Google Play",
      "I build features in Kotlin and Jetpack Compose at InfaYou Digital",
      "REST and Firebase integration, performance work and releases",
    ],
    tagline: "My first production project: India's short video sharing app",
    problem: "A social video app has to feel instant while loading feeds, stories and reels over the network.",
    built: [
      "Features built with Kotlin, Jetpack Compose, MVVM and Clean Architecture",
      "10+ REST APIs integrated with Retrofit and Coroutines",
      "Reusable Compose components and faster screen rendering",
      "Crash and log analysis, unit and UI tests",
      "Google Play testing and production releases",
    ],
    architecture: [
      { layer: "Android", detail: "Kotlin · Jetpack Compose · MVVM · Coroutines and Flow · Retrofit · Room" },
      { layer: "Services", detail: "REST APIs · Firebase" },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Retrofit", "Firebase"],
    github: "",
    store: "https://play.google.com/store/apps/details?id=com.infayou.funtapp",
    imageNote: "Play Store promotional screens. Names and figures are sample data.",
    demo: "",
    images: [
      { src: "/projects/funtapp-profile.jpg", alt: "Funtapp profile screen with sample data", width: 720, height: 1518 },
      { src: "/projects/funtapp-chat.jpg", alt: "Funtapp messages screen with sample data", width: 720, height: 1518 },
    ],
  },
  {
    title: "MediWise",
    highlights: [
      "Book doctors, chat and call in real time",
      "AI symptom analysis that suggests the right doctor",
      "Android app, Spring Boot backend and admin panel",
    ],
    tagline: "A healthcare platform: Android app, Spring Boot backend and admin dashboard",
    problem: "Patients need to find a doctor, book, consult and keep their records without juggling separate tools.",
    built: [
      "Separate patient and doctor accounts with role-based authentication",
      "Doctor search, availability slots and appointment booking",
      "Real-time chat and calls over WebSockets",
      "AI symptom analysis that recommends a suitable doctor",
      "Medical records and file uploads, push notifications and Razorpay payments",
      "React admin panel for verification, appointments, analytics and audit logs",
    ],
    architecture: [
      { layer: "Android", detail: "Compose · MVVM · use cases and repositories · Hilt · Coroutines and Flow · Retrofit · Room · DataStore" },
      { layer: "Backend", detail: "Spring Boot · PostgreSQL · MongoDB · Redis · AWS S3 · Docker" },
      { layer: "Admin", detail: "React (Vite) on the same APIs" },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Spring Boot", "WebSocket", "Razorpay", "Firebase Auth"],
    github: `${REPO}MediWise-Clinical-Decision-and-Real-Time-Consultation-Platform`,
    demo: "",
    images: [
      { src: "/projects/mediwise-home.png", alt: "MediWise home screen with appointments and doctors", width: 720, height: 1600 },
      { src: "/projects/mediwise-settings.png", alt: "MediWise notification and security settings", width: 720, height: 1600 },
    ],
  },
  {
    title: "FaceStory",
    highlights: [] as string[],
    tagline: "Turns a group video into a 9:16 story collage, entirely on the phone",
    problem: "Picking the best shot of every person in a group video by hand is slow, and uploading faces to a server raises privacy concerns.",
    built: [
      "Face detection across video frames with ML Kit",
      "Appearance tracking using Hungarian matching with time and position gating",
      "Identity clustering from 128-dimension MobileFaceNet embeddings",
      "Best-portrait scoring on sharpness, head pose and open eyes",
      "Adaptive collage layouts for 1 to 20+ people, with save and share",
    ],
    architecture: [
      { layer: "Pipeline", detail: "Video → frames → detect → track → embed → cluster → score → render" },
      { layer: "App", detail: "Compose · MVVM and Clean Architecture · Coroutines and Flow · TensorFlow Lite" },
    ],
    tags: ["Kotlin", "ML Kit", "TensorFlow Lite", "Jetpack Compose"],
    github: `${REPO}FaceStory-iykyk`,
    demo: "",
    images: [],
  },
  {
    title: "SkyGrid",
    highlights: [] as string[],
    tagline: "Flood, object and land analysis of aerial imagery from an Android app",
    problem: "Inspecting aerial and satellite images by hand is too slow when flood damage needs assessing.",
    built: [
      "Flood detection with a fine-tuned segmentation model",
      "Object recognition and land-cover classification",
      "Image upload with asynchronous processing, history, and clear loading and error states",
    ],
    architecture: [
      { layer: "Android", detail: "Kotlin · MVVM · repositories · Retrofit · Coroutines · Firebase" },
      { layer: "Inference", detail: "FastAPI serving Hugging Face and Prithvi geospatial models" },
    ],
    tags: ["Kotlin", "MVVM", "FastAPI", "Computer Vision"],
    github: `${REPO}SkyGrid-Android-Geospatial-Analysis-Platform`,
    demo: "https://www.linkedin.com/posts/abhisheksharma-dev_androiddevelopment-kotlin-ai-ugcPost-7409207566867599362-1FvP/",
    images: [
      { src: "/projects/skygrid-flood.png", alt: "Original aerial image, true flood mask and predicted flood overlay", width: 1687, height: 566 },
    ],
  },
];

export const OTHER_PROJECTS = [
  {
    title: "NeoPark",
    description: "Smart parking with user and admin apps, Google Maps, real-time slot booking and offline support.",
    tags: ["Java", "Firebase", "Room", "Google Maps"],
    github: `${REPO}NeoPark-Intelligent-Smart-Parking-App`,
    demo: "https://www.linkedin.com/feed/update/urn:li:activity:7325425918942855169/",
  },
  {
    title: "BlogPulse",
    description: "Blogging app where Gemini drafts content and suggests titles and summaries.",
    tags: ["Kotlin", "Firestore", "Gemini API"],
    github: `${REPO}BlogPulse-Smart-Blogging-App`,
    demo: "",
  },
  {
    title: "AI Analysis API",
    description: "FastAPI service for object detection, pothole detection and land-cover classification.",
    tags: ["Python", "FastAPI", "MobileNet"],
    github: `${REPO}AI_Analysis_API`,
    demo: "",
  },
  {
    title: "E-Library Backend",
    description: "JWT authentication, reader, author and admin roles, and an approval flow for uploaded books.",
    tags: ["Python", "FastAPI", "PostgreSQL"],
    github: `${REPO}Library_Management_Backend_System`,
    demo: "",
  },
];

export const EXPERIENCES = [
  {
    type: "work",
    company: "InfaYou Digital",
    role: "Android Developer",
    location: "Jaipur (Remote)",
    period: "Feb 2026 – Present",
    description: "Building Funtapp, an Android app serving 1,000+ users.",
    achievements: [
      "Built features with Kotlin, Jetpack Compose, MVVM and Clean Architecture.",
      "Integrated 10+ REST APIs with Retrofit and Coroutines, cutting network latency by about 20%.",
      "Improved app performance by about 25% through better state management and network handling.",
      "Released 2+ builds through Google Play testing and production.",
      "Analysed crash reports and logs to fix production issues.",
      "Wrote unit and UI tests with JUnit and AndroidX Test.",
    ],
  },
  {
    type: "community",
    company: "Microsoft Learn Student Club, VCET",
    role: "Senior Associate App Lead",
    location: "Mumbai",
    period: "Jun 2026 – Present",
    description: "Guiding technical execution of the club's applications and connecting developers with requirements.",
    achievements: [],
  },
  {
    type: "community",
    company: "Android Development Club, VCET",
    role: "Android Developer",
    location: "Mumbai",
    period: "Jul 2025 – May 2026",
    description: "Learned and built Android apps with peers using Kotlin and Android Studio.",
    achievements: [],
  },
];

export const EDUCATION = [
  {
    degree: "B.E. Computer Engineering",
    institution: "Vidyavardhini's College of Engineering and Technology",
    board: "University of Mumbai",
    period: "2023 – 2027",
  },
  {
    degree: "Honours, Artificial Intelligence & Machine Learning",
    institution: "Vidyavardhini's College of Engineering and Technology",
    board: "University of Mumbai",
    period: "2025 – 2027",
  },
  {
    degree: "Higher Secondary Certificate (12th)",
    institution: "VIVA College, Mumbai",
    board: "Maharashtra State Board of Secondary and Higher Secondary Education",
    period: "2019 – 2021",
  },
  {
    degree: "Secondary School Certificate (10th)",
    institution: "",
    board: "Maharashtra State Board of Secondary and Higher Secondary Education",
    period: "2017 – 2019",
  },
];

export const CERTIFICATIONS = [
  {
    title: "Master Android by Building 3 Applications in Kotlin",
    issuer: "Udemy",
    date: "Dec 2025",
    url: "https://ude.my/UC-25ac1fa7-5983-46a5-beb5-17a6e6edf632",
  },
  {
    title: "Kotlin Mastering: Complete Kotlin Web Development Course",
    issuer: "Udemy",
    date: "Dec 2025",
    url: "https://ude.my/UC-625febd7-8351-4d1a-8df8-81da88987390",
  },
  {
    title: "SQL and Relational Databases 101",
    issuer: "IBM · Cognitive Class",
    date: "Dec 2024",
    url: "https://courses.cognitiveclass.ai/certificates/581139a9d9554a0b8e233969c70b1ced",
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM · Cognitive Class",
    date: "Dec 2024",
    url: "https://courses.cognitiveclass.ai/certificates/027fc4618a3c4bdd878fcfe4c144a62a",
  },
  { title: "Java Programming Fundamentals", issuer: "Infosys Springboard", date: "Oct 2024", url: "" },
];

export const HERO_SCREENS = [
  { src: "/projects/funtapp-feed.jpg", alt: "Funtapp home feed with stories" },
  { src: "/projects/funtapp-reels.jpg", alt: "Funtapp reels screen" },
];
