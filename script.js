// --- DATA : WEBSITES ---
const websites = [
    {
        id: 1,
        title: 'Aether Tools',
        image: 'assets/images/mywebsite-Aether Tools.jpg.png',
        description: 'Check air condition, date, time, stopwatch/alarm with real-time API integration. A comprehensive dashboard for daily utilities.',
        tech: ['Full Stack', 'API', 'User Auth', 'Weather API'],
        url: 'https://rajpratham1.github.io/Aether-Tools/'
    },
    {
        id: 2,
        title: 'Auto Portfolio',
        image: 'assets/images/AutoPortfolio.png',
        description: 'An instant portfolio generator built with Next.js and Firebase. Create and deploy a professional portfolio in minutes with real-time updates.',
        tech: ['Next.js', 'Firebase', 'Full Stack', 'Databases'],
        url: 'https://auto-portfolio-ufmx.vercel.app/'
    },
    {
        id: 3,
        title: 'EduScheduler',
        image: 'assets/images/EduScheduler.png',
        description: 'EduScheduler is a web-based application that manages School digitally. Features include automated schedule generation, class management, and teacher assignments.',
        tech: ['Full Stack', 'Schedule Generator', 'JavaScript', 'Database'],
        url: 'https://edu-scheduler.onrender.com/'
    },
    {
        id: 4,
        title: 'Health Care',
        image: 'assets/images/mywebsite-healthcare.jpg.png',
        description: 'Web app providing health analysis, personalized routines, and connecting users with doctors. Includes health monitoring and consultation booking.',
        tech: ['Health Tech', 'APIs', 'JavaScript', 'Full Stack'],
        url: 'https://v0-new-project-j2bgprzpxzm.vercel.app/'
    },
    {
        id: 5,
        title: 'Campus Clash',
        image: 'assets/images/mywebsite-campusclash.jpg.png',
        description: 'Gaming site featuring interactive quizzes, a creative meme generator, and a competitive speed typing challenge. Built for college students.',
        tech: ['Gamification', 'JavaScript', 'HTML/CSS', 'Game Engine'],
        url: 'https://v0-campus-clash-game.vercel.app/'
    },
    {
        id: 6,
        title: 'AI Maze',
        image: 'assets/images/mywebsite-aimaze.jpg.png',
        description: 'Intelligent quiz platform powered by AI, covering multiple subjects. Features adaptive difficulty and personalized learning paths.',
        tech: ['AI Integration', 'JavaScript', 'APIs', 'Machine Learning'],
        url: 'https://v0-new-project-ypz7qhvhpwv.vercel.app/'
    },
    {
        id: 7,
        title: 'Search-GPT',
        image: 'assets/images/mywebsite-searchgpt.jpg.png',
        description: 'My first website not fully working condition, but includes tools like calculator and a game. A learning journey in web development.',
        tech: ['Fun', 'JavaScript', 'APIs', 'Basic Web'],
        url: 'https://rajpratham1.github.io/Search-GPT/'
    },
    {
        id: 8,
        title: 'WebFolio',
        image: 'assets/images/mywebsite-WebFolio.jpg.png',
        description: 'Website for developing custom websites and professional resumes. Offers templates, customization tools, and export functionality.',
        tech: ['Full Stack', 'API', 'User Auth', 'Templates'],
        url: 'https://rajpratham1.github.io/WebFolio/'
    }
];

// --- DATA : PROJECTS ---
const projectsData = {
    'Smoke Detector Sensor': {
        image: 'assets/images/project-smoke.jpg.jpg',
        title: 'Smoke Detector Sensor',
        badge: { text: 'Team Lead', class: 'lead' },
        description: 'A comprehensive fire safety solution using advanced sensor technology. This IoT-based system provides real-time smoke detection and alerts to prevent fire hazards.',
        techStack: ['Arduino', 'IoT', 'C++', 'Safety Systems'],
        links: [
            { text: 'View Presentation', url: 'assets/documents/Smoke detector sensor.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'Retail Sales Analytics': {
        image: 'assets/images/retailsales.jpg.png',
        title: 'Retail Sales Analytics',
        badge: { text: 'Current', class: 'current' },
        description: 'A powerful data analysis project using machine learning to predict sales trends and optimize inventory management. Implements linear regression models.',
        techStack: ['Python', 'Pandas', 'Scikit-learn', 'Data Visualization', 'ML'],
        links: [
            { text: 'View Presentation', url: 'assets/documents/Retail-Sales_Analytics.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'Smart Agriculture System': {
        image: 'assets/images/project-smartagriculture.jpg.webp',
        title: 'Smart Agriculture System',
        badge: null,
        description: 'An IoT-based agricultural solution that monitors environmental conditions and automates farming processes. Features include soil moisture monitoring.',
        techStack: ['Raspberry Pi', 'Python', 'IoT', 'Sensors', 'Automation'],
        links: [
            { text: 'View Presentation', url: 'assets/documents/Smart Agriculture (2).pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'Agronomy-Farmer App': {
        image: 'assets/images/project-agronomy.jpg.avif',
        title: 'Agronomy-Farmer App',
        badge: null,
        description: 'A comprehensive software solution bridging agricultural experts and farmers. Provides crop recommendations and disease detection using AI.',
        techStack: ['Python', 'TensorFlow', 'Flask', 'AI/ML', 'Web App'],
        links: [
            { text: 'View Presentation', url: 'assets/documents/INVI-CULTURE.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'MediScan AI': {
        image: 'assets/images/mediscan.png',
        title: 'MediScan AI',
        badge: null,
        description: 'An advanced machine learning application for breast cancer detection using Random Forest Classifier. Provides accurate diagnostic predictions.',
        techStack: ['Flask', 'Machine Learning', 'Python', 'Healthcare AI'],
        links: [
            { text: 'Visit Website', url: 'https://cancerdetction.vercel.app/', icon: 'fa-globe', type: 'secondary' },
            { text: 'View Presentation', url: 'assets/documents/mmm.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'Crime Portal': {
        image: 'assets/images/crime.png',
        title: 'Crime Portal',
        badge: null,
        description: 'A full-stack web application for reporting and managing crime incidents. Features secure user authentication and real-time tracking.',
        techStack: ['Full Stack', 'Web Development', 'Database', 'Security'],
        links: [
            { text: 'Visit Website', url: 'https://crimeportal-mu.vercel.app/team', icon: 'fa-globe', type: 'secondary' },
            { text: 'View Presentation', url: 'assets/documents/JAVA.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'Face Recognition Attendance': {
        image: 'assets/images/face.png',
        title: 'Face Recognition Attendance System',
        badge: { text: 'Team AstraTech', class: 'lead' },
        description: 'AI-powered attendance system for Invertis University. Combines face verification (128-dim edge biometrics), strict GPS geofencing, real-time session tracking, gamified streaks, and smart attendance predictions. Features a premium Glassmorphism UI with multi-role dashboards for Students, Teachers, and Admins.',
        techStack: ['Python Flask', 'Face Recognition', 'AI/ML', 'SQLite', 'JavaScript'],
        links: [
            { text: 'Visit Website', url: 'https://face-recognition-attendance-system-xztu.onrender.com/', icon: 'fa-globe', type: 'secondary' },
            { text: 'GitHub Repo', url: 'https://github.com/rajpratham1/Face-Recognition-Attendance-System', icon: 'fa-brands fa-github', type: 'secondary' },
            { text: 'Presentation', url: 'assets/documents/FaceRecognition_Attendance_SectionC.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    },
    'EcoVerse': {
        image: 'assets/images/ECO.png',
        title: 'EcoVerse Web Platform',
        badge: { text: 'Full Stack', class: 'current' },
        description: 'A full-stack eco-gamification platform with a React + Vite frontend and FastAPI backend. Features student and admin dashboards, live leaderboard, eco missions, XP rewards, campus community hub, Eco Lens carbon calculator, and real-time Firebase sync.',
        techStack: ['React', 'Vite', 'FastAPI', 'Firebase', 'Gemini AI'],
        links: [
            { text: 'Visit Website', url: 'https://eco-verse-eight.vercel.app/', icon: 'fa-globe', type: 'secondary' },
            { text: 'GitHub Repo', url: 'https://github.com/rajpratham1/ECO_VERSE', icon: 'fa-brands fa-github', type: 'secondary' },
            { text: 'Presentation', url: 'assets/documents/EcoVerse F.pdf', icon: 'fa-file-powerpoint', type: 'primary' }
        ]
    }
};


// --- DATA : CERTIFICATES ---
const certificatesData = [
    {
        title: "Introduction to Cybersecurity",
        issuer: "Cisco",
        date: "2024",
        type: "learning",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Cisco+Cybersec"
    },
    {
        title: "Python Programming",
        issuer: "Infosys Springboard",
        date: "2023",
        type: "learning",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Python"
    },
    {
        title: "Full Stack Development",
        issuer: "Udemy",
        date: "2024",
        type: "learning",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Full+Stack"
    },
    {
        title: "Leadership Fundamentals",
        issuer: "LinkedIn Learning",
        date: "2023",
        type: "softskills",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Leadership"
    },
    {
        title: "Communication Mastery",
        issuer: "Coursera",
        date: "2023",
        type: "softskills",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Communication"
    },
    {
        title: "Web Developer Intern",
        issuer: "TechCorp Inc.",
        date: "2024",
        type: "working",
        image: "https://placehold.co/600x400/1e1e1e/00aeff?text=Internship"
    },
    {
        title: "HackBhoomi – Internal SIH 2025",
        issuer: "Invertis University · #4 Rank · Team Leader",
        date: "2025",
        type: "hackathons",
        image: "https://placehold.co/600x400/0a0a1a/00d4ff?text=HackBhoomi+2025",
        url: "https://www.linkedin.com/posts/pratham-kumar-2a4b151a7_hackbhoomi-smartindiahackathon-backenddevelopment-activity-7376190388509986816-v0jS?utm_source=share&utm_medium=member_desktop&rcm=ACoAADBlqFwBp-8Ow2dQH3PGfT4PPn6g6A_J_S4"
    },
    {
        title: "AstraTech Hackathon Journey",
        issuer: "CodeRush (Top 5) & EurekaHacks (Top 20)",
        date: "2025",
        type: "hackathons",
        image: "https://placehold.co/600x400/0a0a1a/ffa500?text=AstraTech+Journey",
        url: "https://www.linkedin.com/posts/pratham-kumar-2a4b151a7_astratech-hackathonjourney-coderush-activity-7440264837080920064-1pj5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADBlqFwBp-8Ow2dQH3PGfT4PPn6g6A_J_S4"
    },
    {
        title: "EcoVerse – Environmental Gamification Platform",
        issuer: "College Hackathon · PS ID: SIH25009",
        date: "2025",
        type: "hackathons",
        image: "https://placehold.co/600x400/0a0a1a/00c851?text=EcoVerse+SIH",
        url: "https://www.linkedin.com/posts/pratham-kumar-2a4b151a7_buildinpublic-studentinnovation-sustainability-activity-7450167379734528000-pxRK?utm_source=share&utm_medium=member_desktop&rcm=ACoAADBlqFwBp-8Ow2dQH3PGfT4PPn6g6A_J_S4"
    },
    {
        title: "BitByBit – Cognizance 2026, IIT Roorkee",
        issuer: "Team Error404 · #6 out of 850+ Teams",
        date: "2026",
        type: "hackathons",
        image: "https://placehold.co/600x400/0a0a1a/a855f7?text=IIT+Roorkee",
        url: "https://www.linkedin.com/posts/pratham-kumar-2a4b151a7_cognizance2026-iitroorkee-bitbybit-activity-7467459542486904832-m46t?utm_source=share&utm_medium=member_desktop&rcm=ACoAADBlqFwBp-8Ow2dQH3PGfT4PPn6g6A_J_S4"
    }
];

// --- DATA : SKILLS ---
const fullStackSkillsData = {
    frontend: [
        { name: "React.js", percent: 90, icon: "fab fa-react" },
        { name: "HTML5/CSS3", percent: 95, icon: "fab fa-html5" },
        { name: "JavaScript (ES6+)", percent: 85, icon: "fab fa-js" },
        { name: "Tailwind CSS", percent: 90, icon: "fab fa-css3" }
    ],
    backend: [
        { name: "Node.js", percent: 80, icon: "fab fa-node" },
        { name: "Python", percent: 85, icon: "fab fa-python" },
        { name: "SQL / Database", percent: 75, icon: "fas fa-database" },
        { name: "API Integration", percent: 85, icon: "fas fa-plug" }
    ],
    tools: [
        { name: "Git & GitHub", percent: 90, icon: "fab fa-github" },
        { name: "VS Code", percent: 95, icon: "fas fa-code" },
        { name: "Firebase", percent: 70, icon: "fas fa-fire" }
    ]
};

const cybersecuritySkillsData = {
    core: [
        { name: "Network Security", percent: 80, icon: "fas fa-network-wired" },
        { name: "Ethical Hacking", percent: 75, icon: "fas fa-user-secret" },
        { name: "Cryptography", percent: 70, icon: "fas fa-key" }
    ],
    programming: [
        { name: "Python for Security", percent: 85, icon: "fab fa-python" },
        { name: "Bash Scripting", percent: 75, icon: "fas fa-terminal" },
        { name: "Linux Administration", percent: 80, icon: "fab fa-linux" }
    ],
    emerging: [
        { name: "Cloud Security", percent: 70, icon: "fas fa-cloud" },
        { name: "IoT Security", percent: 65, icon: "fas fa-wifi" },
        { name: "AI in Security", percent: 75, icon: "fas fa-robot" }
    ]
};


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    typeRole();
    initParticles();
    // renderWebsites();       // For the carousel - HARDCODED IN HTML
    // renderAllProjects();    // For the Projects Overlay - HARDCODED IN HTML
    renderAllCertificates();// For the Certificates Overlay
    renderAllSkills();      // For Full Stack & Cyber Overlays
    initScrollReveal();
    initProjectsFilter();

    // Contact Form & Captcha
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        generateMathQuestion();
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    if (cursorDot && cursorOutline) {
        let mouseX = -100, mouseY = -100;
        let dotX = -100, dotY = -100;
        let outlineX = -100, outlineY = -100;
        let isFirstMove = true;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (isFirstMove) {
                dotX = outlineX = mouseX;
                dotY = outlineY = mouseY;
                isFirstMove = false;
            }
        });

        function updateCursor() {
            if (!isFirstMove) {
                dotX = mouseX;
                dotY = mouseY;
                outlineX += (mouseX - outlineX) * 0.15;
                outlineY += (mouseY - outlineY) * 0.15;

                cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
                cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;
            }
            requestAnimationFrame(updateCursor);
        }
        requestAnimationFrame(updateCursor);

        // Add hover effect
        document.querySelectorAll('a, button, .clickable, input, textarea, select, [role="button"]').forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }


    // Explicitly attach click listeners for Skills to ensure they work
    const fullstackBtn = document.getElementById('btn-fullstack');
    if (fullstackBtn) {
        fullstackBtn.addEventListener('click', function () {
            console.log('Full Stack Clicked via Listener');
            window.openFullStackSkills();
        });
    }

    const cyberBtn = document.getElementById('btn-cybersecurity');
    if (cyberBtn) {
        cyberBtn.addEventListener('click', function () {
            console.log('Cybersecurity Clicked via Listener');
            window.openCybersecuritySkills();
        });
    }
});


// --- SAFE LOCALSTORAGE HELPER (Tracking Prevention safe) ---
const safeStorage = {
    getItem(key) { try { return localStorage.getItem(key); } catch(e) { return null; } },
    setItem(key, val) { try { localStorage.setItem(key, val); } catch(e) {} }
};

// --- THEME LOGIC ---
function initTheme() {
    const savedTheme = safeStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        updateThemeIcon(true);
    }
}

// Global toggleTheme function for onclick in HTML
window.toggleTheme = function () {
    const body = document.body;
    const isLight = body.classList.toggle('light-theme');

    // Save preference (safe: Tracking Prevention may block localStorage)
    safeStorage.setItem('theme', isLight ? 'light' : 'dark');

    // Update icons
    updateThemeIcon(isLight);
}

function updateThemeIcon(isLight) {
    const icons = document.querySelectorAll('.theme-toggle i, .theme-toggle-mobile i');
    icons.forEach(icon => {
        icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
    });
}

// Also attach via event listener as fallback
document.querySelector('.theme-toggle')?.addEventListener('click', () => {
    window.toggleTheme();
});



// --- RENDER FUNCTIONS ---
function renderWebsites() {
    const sliderTrack = document.querySelector('.slider-track');
    // If using the carousel layout in style.css which I might not have. 
    // Index.html uses <div id="websitesList"></div> inside the overlay.
    // Also "My Websites" section in body is static HTML in index.html, not JS rendered.
    // So "websites" data is primarily for the OVERLAY list.

    const listContainer = document.getElementById('websitesList');
    if (listContainer) {
        listContainer.innerHTML = websites.map(site => `
            <div class="project-card">
                <div class="project-content">
                    <img src="${site.image}" alt="${site.title}" onerror="this.src='https://placehold.co/600x400/1e1e1e/00aeff?text=${site.title}'">
                    <div class="project-info">
                        <h3>${site.title}</h3>
                        <p>${site.description}</p>
                        <div class="tech-stack">
                            ${site.tech.map(t => `<span>${t}</span>`).join('')}
                        </div>
                        <div class="project-buttons">
                            <a href="${site.url}" target="_blank" class="project-link">Visit Site <i class="fas fa-external-link-alt"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

function renderAllProjects(filter = 'all') {
    console.log('renderAllProjects called with filter:', filter);
    const container = document.getElementById('projectsList');
    if (!container) {
        console.error('CRITICAL: projectsList container NOT found!');
        return;
    }

    const projects = Object.entries(projectsData);
    console.log(`Found ${projects.length} projects to render.`);

    if (projects.length === 0) {
        console.warn('projectsData is empty!');
        container.innerHTML = '<p>No projects found.</p>';
        return;
    }

    // Filter projects based on techStack tags and description keywords
    const filteredProjects = projects.filter(([name, project]) => {
        if (filter === 'all') return true;
        
        const stack = project.techStack.map(s => s.toLowerCase());
        const desc = project.description.toLowerCase();
        
        if (filter === 'iot') {
            return stack.includes('iot') || stack.includes('arduino') || stack.includes('raspberry pi') || stack.includes('sensors');
        }
        if (filter === 'ai-ml') {
            return stack.includes('ml') || stack.includes('ai/ml') || stack.includes('machine learning') || stack.includes('face recognition') || stack.includes('healthcare ai') || stack.includes('gemini ai') || desc.includes('machine learning') || desc.includes('ai-powered');
        }
        if (filter === 'web-fullstack') {
            return stack.includes('full stack') || stack.includes('web development') || stack.includes('react') || stack.includes('vite') || stack.includes('fastapi') || stack.includes('flask') || stack.includes('web app') || stack.includes('javascript') || stack.includes('sqlite') || desc.includes('full-stack') || desc.includes('web platform');
        }
        return true;
    });

    if (filteredProjects.length === 0) {
        container.innerHTML = `<div class="terminal-response" style="color: #ff6b6b; text-align: center; padding: 20px; width: 100%;">No projects found under this category.</div>`;
        return;
    }

    const html = filteredProjects.map(([name, project]) => {
        return `
        <div class="project-card">
            <div class="project-content">
                <img src="${project.image}" alt="${project.title}" onerror="this.src='https://placehold.co/600x400/1e1e1e/00aeff?text=${encodeURIComponent(project.title)}'">
                <div class="project-info">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <h3>${project.title}</h3>
                        ${project.badge ? `<span class="badge ${project.badge.class}">${project.badge.text}</span>` : ''}
                    </div>
                    <p>${project.description}</p>
                    <div class="tech-stack">
                        ${project.techStack.map(t => `<span>${t}</span>`).join('')}
                    </div>
                    <div class="project-buttons">
                        ${project.links.map(link => `
                            <a href="${link.url}" target="_blank" class="project-link ${link.type}">
                                <i class="fas ${link.icon}"></i> ${link.text}
                            </a>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `}).join('');

    container.innerHTML = html;
    
    // Bind interaction effects (3D tilt & spotlight glow) to the newly rendered cards
    if (typeof initCardInteractiveEffects === 'function') {
        initCardInteractiveEffects();
    }
}

function initProjectsFilter() {
    const filterButtons = document.querySelectorAll('.projects-filter-bar .filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            const projectsList = document.getElementById('projectsList');
            if (projectsList) {
                // Fade out existing cards
                projectsList.querySelectorAll('.project-card').forEach(card => {
                    card.classList.add('fade-out');
                });
                
                // Re-render and fade in new cards
                setTimeout(() => {
                    renderAllProjects(filterValue);
                    projectsList.querySelectorAll('.project-card').forEach(card => {
                        card.classList.add('fade-in');
                    });
                }, 300);
            }
        });
    });
}

function renderAllCertificates() {
    // We will render all certificates initially hidden, or just render based on active tab
    // Let's render active tab 'learning' by default
    renderCertificatesTab('learning');
}

function renderCertificatesTab(type) {
    const container = document.getElementById('certificatesList');
    if (!container) return;

    const filtered = certificatesData.filter(c => c.type === type);

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#888;">No certificates in this category yet.</p>';
        return;
    }

    container.innerHTML = `<div class="pub-grid">
        ${filtered.map(cert => `
            <div class="pub-card">
                <img src="${cert.image}" alt="${cert.title}" class="pub-image" onerror="this.src='https://placehold.co/600x400/1e1e1e/00aeff?text=Certificate'">
                <div class="pub-content">
                    <h3 class="pub-title">${cert.title}</h3>
                    <p class="pub-desc">${cert.issuer} • ${cert.date}</p>
                </div>
            </div>
        `).join('')}
    </div>`;
}

function renderSkillsList(skills, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `<div class="skills-grid">
        ${skills.map(skill => `
            <div class="skill-card">
                <div class="skill-icon-box">
                    <i class="${skill.icon}"></i>
                </div>
                <div class="skill-info-box">
                    <h4>${skill.name}</h4>
                    <div class="skill-bar-container">
                        <div class="skill-bar-fill" style="width: ${skill.percent}%"></div>
                    </div>
                </div>
                <span class="skill-percentage">${skill.percent}%</span>
            </div>
        `).join('')}
    </div>`;
}

function renderAllSkills() {
    // Skills rendering disabled in favor of static HTML
    // renderSkillsList(fullStackSkillsData.frontend, 'fullstackFrontendSkills');
    // renderSkillsList(fullStackSkillsData.backend, 'fullstackBackendSkills');
    // renderSkillsList(fullStackSkillsData.tools, 'fullstackToolsSkills');

    // renderSkillsList(cybersecuritySkillsData.core, 'cybersecurityCoreSkills');
    // renderSkillsList(cybersecuritySkillsData.programming, 'cybersecurityProgrammingSkills');
    // renderSkillsList(cybersecuritySkillsData.emerging, 'cybersecurityEmergingSkills');
}


// --- OVERLAY INTERACTION FUNCTIONS ---
let lenisInstance = null;

function hasActiveOverlay() {
    return Boolean(
        document.querySelector('.projects-overlay.show') ||
        document.querySelector('.project-detail-modal.active')
    );
}

function syncPageScrollLock() {
    const mobileMenuOpen = document.querySelector('.main-header')?.classList.contains('mobile-menu-open');
    const shouldLock = hasActiveOverlay() || mobileMenuOpen;

    document.body.classList.toggle('scroll-locked', shouldLock);

    if (lenisInstance) {
        if (shouldLock) {
            lenisInstance.stop();
        } else {
            lenisInstance.start();
        }
    }
}

function resetOverlayScroll(overlay) {
    if (!overlay) return;

    overlay.scrollTop = 0;
    const panel = overlay.querySelector('.projects-container, .detail-modal-container');
    if (panel) {
        panel.scrollTop = 0;
    }
}

function getActiveOverlayScrollPanel() {
    const detailModal = document.querySelector('.project-detail-modal.active');
    if (detailModal) {
        return detailModal.querySelector('.detail-modal-container') || detailModal;
    }

    const overlay = document.querySelector('.projects-overlay.show');
    if (!overlay) return null;

    return overlay.querySelector('.projects-container') || overlay;
}

function openOverlayById(id, options = {}) {
    const overlay = document.getElementById(id);
    if (!overlay) return;

    overlay.classList.add('show');
    resetOverlayScroll(overlay);

    // Scramble overlay title texts for premium cybersecurity look
    overlay.querySelectorAll('.projects-title, .skills-title, .certificates-title').forEach(title => {
        if (typeof scrambleText === 'function') {
            scrambleText(title);
        }
    });

    if (options.blur) {
        toggleBlur(true);
    }

    syncPageScrollLock();
}

function closeOverlayById(id, options = {}) {
    const overlay = document.getElementById(id);
    if (!overlay) return;

    overlay.classList.remove('show');

    if (options.blur) {
        toggleBlur(false);
    }

    syncPageScrollLock();
}

// Projects
window.openProjects = function () {
    console.log('Opening Projects Overlay...');
    renderAllProjects(); // Content is now dynamically rendered from projectsData
    openOverlayById('projectsOverlay');
};
window.closeProjects = function () {
    closeOverlayById('projectsOverlay');
};

// Websites
window.openWebsites = function () {
    console.log('Opening Websites Overlay...');
    // renderWebsites(); // Content is now static HTML
    openOverlayById('websitesOverlay');
};
window.closeWebsites = function () {
    closeOverlayById('websitesOverlay');
};

// Applications
window.openApps = function () {
    openOverlayById('appsOverlay');
};
window.closeApps = function () {
    closeOverlayById('appsOverlay');
};

// Certificates
window.openCertificates = function () {
    openOverlayById('certificatesOverlay');
};
window.closeCertificates = function () {
    closeOverlayById('certificatesOverlay');
};
window.showCertTab = function (type) {
    // 1. Remove 'active' class from all tabs
    document.querySelectorAll('.cert-tab').forEach(btn => btn.classList.remove('active'));
    // 2. Add 'active' class to clicked tab
    event.currentTarget.classList.add('active');

    // 3. Hide all certificate sections
    document.querySelectorAll('.cert-section').forEach(sec => sec.classList.remove('active'));

    // 4. Show the selected section
    const targetId = 'cert-' + type;
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
};

// Full Stack Skills
window.openFullStackSkills = function () {
    console.log('FUNC: openFullStackSkills CALLED');
    openOverlayById('fullstackOverlay');
};

window.closeFullStackSkills = function () {
    closeOverlayById('fullstackOverlay');
};

// Cybersecurity Skills
window.openCybersecuritySkills = function () {
    console.log('FUNC: openCybersecuritySkills CALLED');
    openOverlayById('cybersecurityOverlay');
};
window.closeCybersecuritySkills = function () {
    closeOverlayById('cybersecurityOverlay');
};

// About (Already exists in HTML onclick="openAbout()")
window.openAbout = function () {
    openOverlayById('aboutOverlay', { blur: true });
};
window.closeAbout = function () {
    closeOverlayById('aboutOverlay', { blur: true });
};

// Publications
window.openPublications = function () {
    openOverlayById('publicationsOverlay', { blur: true });
};
window.closePublications = function () {
    closeOverlayById('publicationsOverlay', { blur: true });
};

// Contact
window.openContact = function () {
    openOverlayById('contactOverlay', { blur: true });
};
window.closeContact = function () {
    closeOverlayById('contactOverlay', { blur: true });
};

// Close all on ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const overlays = document.querySelectorAll('.projects-overlay');
        overlays.forEach(o => o.classList.remove('show'));
        toggleBlur(false);
        syncPageScrollLock();
    }
});

document.addEventListener('wheel', (e) => {
    const panel = getActiveOverlayScrollPanel();
    if (!panel) return;

    const isInsideOverlay = e.target.closest('.projects-overlay.show, .project-detail-modal.active');
    if (!isInsideOverlay) return;

    const canScroll = panel.scrollHeight > panel.clientHeight;
    if (!canScroll) return;

    // Only prevent default on cancelable events (avoids touchmove intervention spam)
    if (e.cancelable) e.preventDefault();
    panel.scrollTop += e.deltaY;
}, { passive: false });

// Passive touch handler for overlay scroll on mobile
document.addEventListener('touchmove', (e) => {
    const isInsideOverlay = e.target.closest('.projects-overlay.show, .project-detail-modal.active');
    if (!isInsideOverlay) return;
    const panel = getActiveOverlayScrollPanel();
    if (panel && e.touches.length === 1) {
        // Let native scroll handle it — do NOT preventDefault here
    }
}, { passive: true });


// --- OTHER GRAPHICS & LOGIC ---

// --- UI INTERACTION FUNCTIONS ---

window.toggleMobileMenu = function toggleMobileMenu() {
    const header = document.querySelector('.main-header');
    header.classList.toggle('mobile-menu-open');

    // Animate hamburger icon
    const icon = document.querySelector('.mobile-menu-toggle i');
    if (header.classList.contains('mobile-menu-open')) {
        icon.classList.remove('fa-ellipsis-v');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-ellipsis-v');
    }

    syncPageScrollLock();
}

function toggleBlur(active) {
    const mainContent = document.querySelectorAll('.hero-section, .about-section, .featured-projects-section, .websites-section, .skills-section, .contact-section, footer');
    mainContent.forEach(el => {
        if (active) {
            el.classList.add('blur-content');
        } else {
            el.classList.remove('blur-content');
        }
    });
}


// --- OTHER GRAPHICS & LOGIC ---

// Particles
function initParticles() {
    const canvas = document.getElementById('tech-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let particles = [];
    let animationFrameId = null;

    // Mouse position tracking for particle gravity
    let mouse = { x: null, y: null, radius: 250 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Track scrolling to suspend connection drawing during scrolls
    let isScrolling = false;
    let scrollTimeout = null;

    window.addEventListener('scroll', () => {
        isScrolling = true;
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
        }, 150);
    }, { passive: true });

    // Optimize settings based on user screen width
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 8 : 24;
    const maxDistance = 80;
    let frame = 0;
    let canvasVisible = true;

    // Toggleable performance saver
    let performanceSaverActive = false;
    window.addEventListener('enablePerformanceSaver', () => {
        performanceSaverActive = true;
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        ctx.clearRect(0, 0, width, height);
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            // Random direction and baseline drift speed
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.baseVx = this.vx;
            this.baseVy = this.vy;
            // Twinkling properties
            this.size = Math.random() * 2.2 + 0.8;
            this.baseAlpha = Math.random() * 0.5 + 0.25;
            this.alpha = this.baseAlpha;
            this.twinkleSpeed = Math.random() * 0.02 + 0.005;
            this.angle = Math.random() * Math.PI * 2;
            
            // Theme colors: cyan/blue tones
            const hues = [195, 205, 215, 225];
            this.hue = hues[Math.floor(Math.random() * hues.length)];
        }
        update() {
            // Twinkle effect (sine wave modulation of alpha)
            this.angle += this.twinkleSpeed;
            this.alpha = this.baseAlpha + Math.sin(this.angle) * 0.2;
            if (this.alpha < 0.1) this.alpha = 0.1;
            if (this.alpha > 0.85) this.alpha = 0.85;

            // Star gathering physics ("all in the touch of cursor")
            if (mouse.x !== null && !isScrolling && !isMobile) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);

                if (dist > 15) {
                    // Global gravity pull towards cursor: stronger force as they get closer
                    const pull = Math.min(0.22, (180 / dist) * 0.07 + 0.015);
                    this.vx += (dx / dist) * pull;
                    this.vy += (dy / dist) * pull;

                    // Subtle perpendicular swirl/vortex force around mouse coordinates
                    const swirl = 0.035;
                    this.vx += (-dy / dist) * swirl;
                    this.vy += (dx / dist) * swirl;
                } else {
                    // Soft jitter when extremely close to the cursor to create shimmering effect
                    this.vx += (Math.random() - 0.5) * 0.12;
                    this.vy += (Math.random() - 0.5) * 0.12;
                }

                // smooth deceleration
                this.vx *= 0.94;
                this.vy *= 0.94;
            } else {
                // Return to baseline random drift velocity when mouse leaves/scrolls
                this.vx += (this.baseVx - this.vx) * 0.04;
                this.vy += (this.baseVy - this.vy) * 0.04;
                this.vx *= 0.99;
                this.vy *= 0.99;
            }

            // Cap velocity
            const maxSpeed = mouse.x !== null ? 3.8 : 1.2;
            const speed = Math.hypot(this.vx, this.vy);
            if (speed > maxSpeed) {
                this.vx = (this.vx / speed) * maxSpeed;
                this.vy = (this.vy / speed) * maxSpeed;
            }

            this.x += this.vx;
            this.y += this.vy;

            // Bounce off screen boundaries
            if (this.x < 0) { this.x = 0; this.vx *= -1; this.baseVx *= -1; }
            if (this.x > width) { this.x = width; this.vx *= -1; this.baseVx *= -1; }
            if (this.y < 0) { this.y = 0; this.vy *= -1; this.baseVy *= -1; }
            if (this.y > height) { this.y = height; this.vy *= -1; this.baseVy *= -1; }
        }
        draw() {
            ctx.save();
            

            ctx.fillStyle = `hsla(${this.hue}, 100%, 80%, ${this.alpha})`;
            
            // Draw 4-pointed sparkle star shape
            ctx.beginPath();
            ctx.moveTo(this.x, this.y - this.size * 2.2);
            ctx.quadraticCurveTo(this.x, this.y, this.x + this.size * 2.2, this.y);
            ctx.quadraticCurveTo(this.x, this.y, this.x, this.y + this.size * 2.2);
            ctx.quadraticCurveTo(this.x, this.y, this.x - this.size * 2.2, this.y);
            ctx.quadraticCurveTo(this.x, this.y, this.x, this.y - this.size * 2.2);
            ctx.closePath();
            ctx.fill();
            
            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) particles.push(new Particle());

    function animate() {
        if (performanceSaverActive || document.hidden || !canvasVisible) {
            animationFrameId = null;
            return;
        }

        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Subtly connect stars in close proximity to draw modern constellations
        // Connection lines are the most expensive part of the effect. Drawing
        // them every other frame keeps the motion smooth without changing the look.
        if (!isScrolling && !isMobile && frame % 2 === 0) {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p1 = particles[i];
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.hypot(dx, dy);

                    if (dist < maxDistance) {
                        const alpha = (1 - dist / maxDistance) * 0.08;
                        ctx.strokeStyle = `rgba(0, 174, 255, ${alpha})`;
                        ctx.lineWidth = 0.4;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
        }

        frame++;
        animationFrameId = requestAnimationFrame(animate);
    }

    function handleVisibilityChange() {
        if (document.hidden) {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = null;
            }
        } else {
            if (!animationFrameId && !performanceSaverActive) {
                animate();
            }
        }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
        canvasVisible = entry.isIntersecting;
        if (canvasVisible && !animationFrameId && !performanceSaverActive) {
            animate();
        }
    }, { threshold: 0 });
    visibilityObserver.observe(canvas);
    animate();

    let resizeFrame = null;
    window.addEventListener('resize', () => {
        if (resizeFrame) cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            resizeFrame = null;
        });
    });
}

// Typing
function typeRole() {
    const roles = ["Full Stack Developer", "Cybersecurity Enthusiast", "Engineer"];
    let roleIdx = 0, charIdx = 0, isDeleting = false;
    const el = document.getElementById('primary-typing');
    if (!el) return;

    function type() {
        const current = roles[roleIdx];
        el.textContent = current.substring(0, isDeleting ? charIdx-- : charIdx++);

        let delay = isDeleting ? 50 : 100;
        if (!isDeleting && charIdx === current.length) {
            delay = 2000; isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false; roleIdx = (roleIdx + 1) % roles.length;
        }
        setTimeout(type, delay);
    }
    type();
}

// Scroll Reveal
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Fire once, then stop
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// Contact Form
let captchaAnswer = 0;
function generateMathQuestion() {
    const n1 = Math.floor(Math.random() * 10);
    const n2 = Math.floor(Math.random() * 10);
    captchaAnswer = n1 + n2;
    const el = document.getElementById('math-question');
    if (el) el.textContent = `${n1} + ${n2} =`;
}

function handleContactSubmit(e) {
    e.preventDefault();
    const mathInput = document.getElementById('math-answer');
    const userAns = parseInt(mathInput.value);
    
    if (userAns !== captchaAnswer) {
        const captchaContainer = mathInput.closest('.form-group');
        const existingError = captchaContainer.querySelector('.captcha-error-text');
        if (existingError) existingError.remove();

        const err = document.createElement('div');
        err.className = 'captcha-error-text';
        err.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Incorrect answer, please try again!';
        captchaContainer.appendChild(err);

        captchaContainer.classList.add('captcha-shake');
        setTimeout(() => {
            captchaContainer.classList.remove('captcha-shake');
        }, 400);

        generateMathQuestion();
        mathInput.value = '';
        return;
    }

    const captchaContainer = mathInput.closest('.form-group');
    const existingError = captchaContainer.querySelector('.captcha-error-text');
    if (existingError) existingError.remove();

    const btn = this.querySelector('.send-btn');
    const originalContent = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    // Simulate send (or real send if API key works)
    const formData = new FormData(this);
    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                btn.innerHTML = 'Sent!';
                this.reset();
                setTimeout(() => { btn.innerHTML = originalContent; btn.disabled = false; }, 3000);
                generateMathQuestion();
            } else {
                alert('Something went wrong.');
                btn.innerHTML = originalContent;
                btn.disabled = false;
            }
        })
        .catch(err => {
            console.error(err);
            btn.innerHTML = 'Error';
            btn.disabled = false;
        });
}

// Scroll To Top Logic
const scrollTopBtn = document.getElementById('scrollTopBtn');

if (scrollTopBtn) {
    let scrollTopFrame = null;
    window.addEventListener('scroll', () => {
        if (scrollTopFrame) return;
        scrollTopFrame = requestAnimationFrame(() => {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
            scrollTopFrame = null;
        });
    }, { passive: true });

    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


// ==========================================================================
// CANVAS MOBILE OPTIMIZATION - Reduce particles for 60FPS
// ==========================================================================
function optimizeCanvasForMobile() {
    const isMobile = window.innerWidth <= 768;
    const canvas = document.querySelector('canvas');

    if (canvas && typeof particlesJS !== 'undefined') {
        // Reduce particle count on mobile
        const particleCount = isMobile ? 30 : 80;
        const speed = isMobile ? 1 : 2;

        // If particles.js is being used, update config
        if (window.pJSDom && window.pJSDom.length > 0) {
            try {
                window.pJSDom[0].pJS.particles.number.value = particleCount;
                window.pJSDom[0].pJS.particles.move.speed = speed;
                window.pJSDom[0].pJS.fn.particlesRefresh();
            } catch (e) {
                console.log('Canvas optimization skipped:', e);
            }
        }
    }
}

// Run optimization on load and resize
window.addEventListener('load', optimizeCanvasForMobile);
window.addEventListener('resize', () => {
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(optimizeCanvasForMobile, 250);
});

// ==========================================================================
// SCROLL PROGRESS BAR
// ==========================================================================
function initScrollProgressBar() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-bar';
    document.body.prepend(progressBar);

    let progressFrame = null;
    window.addEventListener('scroll', () => {
        if (progressFrame) return;
        progressFrame = requestAnimationFrame(() => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(1, window.scrollY / docHeight) : 0;
            progressBar.style.transform = `scaleX(${ratio})`;
            progressFrame = null;
        });
    }, { passive: true });
}

// ==========================================================================
// 3D CARD TILT & SPOTLIGHT GLOW EFFECT (Combined & Optimized)
// ==========================================================================
function initCardInteractiveEffects() {
    if (window.matchMedia('(hover: none)').matches) return;

    const cards = document.querySelectorAll('.project-card, .pub-card, .fav-website-item, .about-card, .contact-card, .app-card');

    cards.forEach(card => {
        let rafId = null;
        let lastX = 0, lastY = 0;
        let rect = null;

        const updateRect = () => {
            rect = card.getBoundingClientRect();
        };

        // Mark card as supporting spotlight glow
        card.classList.add('spotlight-card');

        card.addEventListener('mouseenter', () => {
            updateRect();
            card.style.transition = 'transform 0.15s ease';
            window.addEventListener('scroll', updateRect, { passive: true });
        });

        card.addEventListener('mousemove', (e) => {
            lastX = e.clientX;
            lastY = e.clientY;

            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                rafId = null;
                if (!rect) return;

                const x = lastX - rect.left;
                const y = lastY - rect.top;

                // Update spotlight gradient coordinates
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                // Calculate tilt angles
                const xPct = (x / rect.width - 0.5) * 2;
                const yPct = (y / rect.height - 0.5) * 2;
                const rotateX = -yPct * 8;
                const rotateY = xPct * 8;
                card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
        });

        card.addEventListener('mouseleave', () => {
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            window.removeEventListener('scroll', updateRect);
            rect = null;
            card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });
}

// ==========================================================================
// PERFORMANCE GUARD (FPS MONITOR & BATTERY SAVER FALLBACK)
// ==========================================================================
function initPerformanceGuard() {
    let frameCount = 0;
    let lastTime = performance.now();
    let lowFpsTicks = 0;
    const thresholdFps = 35; // Trigger fallback if below 35 FPS
    let saverTriggered = false;

    function monitor(time) {
        frameCount++;
        if (time >= lastTime + 1000) {
            const fps = Math.round((frameCount * 1000) / (time - lastTime));
            frameCount = 0;
            lastTime = time;

            if (fps < thresholdFps) {
                lowFpsTicks++;
                if (lowFpsTicks >= 4 && !saverTriggered) {
                    triggerSaver();
                    saverTriggered = true;
                }
            } else {
                lowFpsTicks = Math.max(0, lowFpsTicks - 1);
            }
        }
        
        if (!saverTriggered) {
            requestAnimationFrame(monitor);
        }
    }

    // Delay start of performance monitoring by 2 seconds to avoid counting initial page load spike
    setTimeout(() => {
        requestAnimationFrame(monitor);
    }, 2000);

    function triggerSaver() {
        console.warn("Low performance detected (<35 FPS). Enabling Performance Saver Mode...");
        document.body.classList.add('performance-saver');
        window.dispatchEvent(new CustomEvent('enablePerformanceSaver'));
    }
}

// ==========================================================================
// BUTTON RIPPLE EFFECT
// ==========================================================================
function initRippleEffect() {
    const buttons = document.querySelectorAll('.cta-button, .project-link, .pub-btn, .fav-btn, .contact-card-btn');

    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleAnim 0.6s ease-out forwards;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation keyframes dynamically
    if (!document.querySelector('#ripple-keyframes')) {
        const style = document.createElement('style');
        style.id = 'ripple-keyframes';
        style.textContent = `
            @keyframes rippleAnim {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ==========================================================================
// PAGE LOADER
// ==========================================================================
function initPageLoader() {
    // Create loader
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">PK</div>
            <div class="loader-bar">
                <div class="loader-bar-fill"></div>
            </div>
        </div>
    `;
    document.body.prepend(loader);

    // Hide loader after page loads
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 500);
        }, 1500);
    });
}

// ==========================================================================
// STAGGERED REVEAL (Enhanced)
// ==========================================================================
function initStaggeredReveal() {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target); // Stop watching once animated
            }
        });
    }, observerOptions);

    // Add stagger-reveal class to all cards
    document.querySelectorAll('.project-card, .pub-card, .fav-website-item, .about-card, .contact-card').forEach((el, index) => {
        el.classList.add('stagger-reveal');
        el.style.transitionDelay = `${Math.min(index * 0.08, 0.5)}s`; // Cap max delay at 0.5s
        revealObserver.observe(el);
    });
}

// ==========================================================================
// INITIALIZE ALL ANIMATIONS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initScrollProgressBar();
    initCardInteractiveEffects();
    initRippleEffect();
    initStaggeredReveal();
    initSkillBarsAnimation();
    initThemeToggle();
    initPerformanceGuard();
    initScrollScramble();
    initBackgroundBlobsParallax();
    initNavIndicator();
});

// ==========================================================================
// ANIMATED SKILLS PROGRESS BARS
// ==========================================================================
function initThemeToggle() {
    const themeBtnDesktops = document.querySelectorAll('.theme-toggle-btn');
    if (themeBtnDesktops.length === 0) return;

    // States: 'system', 'light', 'dark'
    let currentTheme = localStorage.getItem('theme') || 'system';

    const getSystemTheme = () => window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

    const applyTheme = (theme) => {
        const resolvedTheme = theme === 'system' ? getSystemTheme() : theme;
        if (resolvedTheme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
        updateIcons(theme);
    };

    const updateIcons = (theme) => {
        let iconHtml = '<i class="fas fa-desktop"></i> System';
        if (theme === 'light') iconHtml = '<i class="fas fa-sun"></i> Light';
        if (theme === 'dark') iconHtml = '<i class="fas fa-moon"></i> Dark';

        themeBtnDesktops.forEach(btn => {
            btn.innerHTML = iconHtml;
        });
    };

    const toggleTheme = () => {
        if (currentTheme === 'system') currentTheme = 'light';
        else if (currentTheme === 'light') currentTheme = 'dark';
        else currentTheme = 'system';

        localStorage.setItem('theme', currentTheme);
        applyTheme(currentTheme);
    };

    themeBtnDesktops.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleTheme();
        });
    });

    // Listen for OS theme changes if in system mode
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
        if (currentTheme === 'system') applyTheme('system');
    });

    // Initial Apply
    applyTheme(currentTheme);
}
function initSkillBarsAnimation() {
    const skillBars = document.querySelectorAll('.skill-progress');

    if (skillBars.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progress = bar.getAttribute('data-progress');
                bar.style.setProperty('--progress-width', progress + '%');
                bar.classList.add('animated');
                bar.style.width = progress + '%';
                skillObserver.unobserve(bar);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// ==========================================================================
// LIVE CLOCK WITH TIMEZONE
// ==========================================================================
function initLiveClock() {
    const clockElement = document.getElementById('liveClock');
    const dateElement = document.getElementById('clockDate');
    const statusElement = document.getElementById('clockStatus');

    if (!clockElement) return;

    function updateClock() {
        const now = new Date();

        // Format time (IST: UTC+5:30)
        const options = {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        const time = now.toLocaleTimeString('en-IN', options);
        clockElement.textContent = time;

        // Format date
        const dateOptions = {
            timeZone: 'Asia/Kolkata',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        const date = now.toLocaleDateString('en-IN', dateOptions);
        dateElement.textContent = date;

        // Update availability status based on time
        const hour = parseInt(time.split(':')[0]);
        if (hour >= 9 && hour < 22) {
            statusElement.textContent = '🟢 Available for collaboration';
            statusElement.style.color = '#4ade80';
        } else {
            statusElement.textContent = '🟡 Away - Will respond soon';
            statusElement.style.color = '#fbbf24';
        }
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// ==========================================================================
// TESTIMONIALS CAROUSEL
// ==========================================================================
let currentTestimonial = 0;
const totalTestimonials = 3;

function moveTestimonial(direction) {
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    if (!track) return;

    currentTestimonial += direction;

    // Loop around
    if (currentTestimonial < 0) currentTestimonial = totalTestimonials - 1;
    if (currentTestimonial >= totalTestimonials) currentTestimonial = 0;

    // Move track
    track.style.transform = `translateX(-${currentTestimonial * 100}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentTestimonial);
    });
}

// Auto-play testimonials
function autoPlayTestimonials() {
    setInterval(() => {
        moveTestimonial(1);
    }, 5000);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initLiveClock();
    autoPlayTestimonials();
    initSmoothScroll();
    initRevealAnimations();
    initMagneticButtons();
    initAudioEffects();
    initKonamiCode();
    initDynamicTitle();
});

// ==========================================================================
// SMOOTH SCROLL & EFFECTS
// ==========================================================================

function initSmoothScroll() {
    // Initialize Lenis for smooth scrolling
    // smoothTouch MUST remain false — enabling it causes passive listener violations
    // (browser fires 100s of "Ignored attempt to cancel a touchmove" interventions)
    if (typeof Lenis !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        lenisInstance = new Lenis({
            duration: 0.85,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,   // Keep false — touch uses native scroll (no passive violations)
            touchMultiplier: 0,   // Disable touch multiplier to avoid passive event conflicts
            prevent: (node) => Boolean(
                node.closest('.projects-overlay') ||
                node.closest('.project-detail-modal')
            ),
        });

        function raf(time) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
        syncPageScrollLock();
    }
}

function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stagger-reveal').forEach(el => {
        observer.observe(el);
    });
}

function initMagneticButtons() {
    if (window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('.hire-btn, .fav-btn').forEach(btn => {
        let rect = null;
        let rafId = null;
        let lastX = 0, lastY = 0;

        const updateRect = () => {
            rect = btn.getBoundingClientRect();
        };

        btn.addEventListener('mouseenter', () => {
            updateRect();
            btn.style.transition = 'transform 0.1s ease-out';
            window.addEventListener('scroll', updateRect, { passive: true });
        });

        btn.addEventListener('mousemove', (e) => {
            lastX = e.clientX;
            lastY = e.clientY;

            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                rafId = null;
                if (!rect) return;
                const x = lastX - rect.left - rect.width / 2;
                const y = lastY - rect.top - rect.height / 2;
                btn.style.transform = `translate3d(${x * 0.2}px, ${y * 0.2}px, 0)`;
            });
        });

        btn.addEventListener('mouseleave', () => {
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            window.removeEventListener('scroll', updateRect);
            rect = null;
            btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
            btn.style.transform = 'translate3d(0, 0, 0)';
        });
    });
}

// ==========================================================================
// POLISH FEATURES (AUDIO, KONAMI, TITLE)
// ==========================================================================

function initAudioEffects() {
    // Audio effects disabled as requested.
}

function initKonamiCode() {
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let index = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === code[index]) {
            index++;
            if (index === code.length) {
                document.body.classList.toggle('matrix-mode');
                // Optional: Play a sound
                alert('🐇 Follow the white rabbit... Matrix Mode Activated!');
                index = 0;
            }
        } else {
            index = 0;
        }
    });
}

function initDynamicTitle() {
    const originalTitle = document.title;

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.title = '⚠ System Idle...';
        } else {
            document.title = originalTitle;
        }
    });
}

// ==========================================================================
// INTERACTIVE TEXT DECRYPTION (SCRAMBLE EFFECT)
// ==========================================================================
function scrambleText(element) {
    if (!element || element.dataset.scrambling === 'true') return;
    
    element.dataset.scrambling = 'true';
    const originalText = element.dataset.original || element.textContent.trim();
    element.dataset.original = originalText;
    
    const chars = '!@#$%^&*()_+{}:"<>?|[];\',./~`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const duration = 25; // Speed of animation (frames per character)
    let frame = 0;
    
    function updateText() {
        let output = '';
        let complete = true;
        
        for (let i = 0; i < originalText.length; i++) {
            if (originalText[i] === ' ') {
                output += ' ';
                continue;
            }
            
            const charDelay = i * 1.5;
            const progress = (frame - charDelay) / duration;
            
            if (progress >= 1) {
                output += originalText[i];
            } else if (progress > 0) {
                complete = false;
                output += chars[Math.floor(Math.random() * chars.length)];
            } else {
                complete = false;
                output += originalText[i];
            }
        }
        
        element.textContent = output;
        
        if (!complete && frame < originalText.length * 1.5 + duration) {
            frame++;
            requestAnimationFrame(updateText);
        } else {
            element.textContent = originalText;
            element.dataset.scrambling = 'false';
        }
    }
    
    updateText();
}

function initScrollScramble() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                scrambleText(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    
    document.querySelectorAll('.section-title .title-line').forEach(title => {
        observer.observe(title);
    });
}

// ==========================================================================
// GLOWING BACKGROUND BOKEH BLOBS PARALLAX
// ==========================================================================
function initBackgroundBlobsParallax() {
    if (window.matchMedia('(hover: none)').matches) return;

    const blobs = document.querySelectorAll('.glowing-blob');
    if (blobs.length === 0) return;

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;
    let animationFrameId = null;
    let hasPointerInput = false;

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5);
        mouseY = (e.clientY / window.innerHeight - 0.5);
        hasPointerInput = true;
        if (!animationFrameId) updateParallax();
    });

    function updateParallax() {
        animationFrameId = null;
        currentX += (mouseX - currentX) * 0.05;
        currentY += (mouseY - currentY) * 0.05;

        blobs.forEach((blob, index) => {
            const factor = (index + 1) * 35;
            const tx = currentX * factor;
            const ty = currentY * factor;
            
            blob.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        });

        if (hasPointerInput && (Math.abs(mouseX - currentX) > 0.001 || Math.abs(mouseY - currentY) > 0.001)) {
            animationFrameId = requestAnimationFrame(updateParallax);
        }
    }
}

// ==========================================================================
// SLIDING NAVIGATION UNDERLINE INDICATOR
// ==========================================================================
function initNavIndicator() {
    const nav = document.querySelector('.desktop-nav');
    const indicator = document.querySelector('.nav-indicator-line');
    if (!nav || !indicator) return;

    const links = nav.querySelectorAll('.nav-link');

    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const rect = link.getBoundingClientRect();
            const navRect = nav.getBoundingClientRect();
            const left = rect.left - navRect.left;
            
            indicator.style.left = `${left}px`;
            indicator.style.width = `${rect.width}px`;
            indicator.style.opacity = '1';
        });
    });

    nav.addEventListener('mouseleave', () => {
        indicator.style.width = '0px';
        indicator.style.opacity = '0';
    });
}

// Lightweight polish effects shared by the static sections. Values are
// updated only while the pointer is moving, keeping idle pages at zero work.
function initMotionPolish() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    if (!reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('motion-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -35px' });

        document.querySelectorAll('.section-title, .apps-section-header, .terminal-section > .container > .section-subtitle')
            .forEach((element, index) => {
                element.classList.add('motion-reveal');
                element.style.setProperty('--motion-delay', `${Math.min(index * 70, 280)}ms`);
                revealObserver.observe(element);
            });
    }

    if (canHover && !reduceMotion) {
        document.querySelectorAll('.split-section, .expertise-badge, .skill-item, .social-link, .cta-button')
            .forEach(element => {
                let frame = null;
                let x = 0;
                let y = 0;

                element.addEventListener('pointermove', event => {
                    const rect = element.getBoundingClientRect();
                    x = event.clientX - rect.left;
                    y = event.clientY - rect.top;
                    if (!frame) {
                        frame = requestAnimationFrame(() => {
                            element.style.setProperty('--pointer-x', `${x}px`);
                            element.style.setProperty('--pointer-y', `${y}px`);
                            frame = null;
                        });
                    }
                }, { passive: true });
            });
    }

    let scrollFrame = null;
    window.addEventListener('scroll', () => {
        if (scrollFrame) return;
        scrollFrame = requestAnimationFrame(() => {
            document.documentElement.style.setProperty('--page-scroll', `${window.scrollY}px`);
            document.body.classList.toggle('page-scrolled', window.scrollY > 24);
            scrollFrame = null;
        });
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', initMotionPolish);


// Image loading polish: async decode + lazy below the fold (smooth scroll)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach((img, i) => {
        img.decoding = 'async';
        if (i > 2 && !img.hasAttribute('loading')) img.loading = 'lazy';
    });
});
