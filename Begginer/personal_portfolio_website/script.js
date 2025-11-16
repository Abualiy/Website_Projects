// for mobile navigation and theme toggling

const navbar = document.getElementById("navbar");
const themeToggle = document.getElementById("theme-toggle");
const mobileTheme = document.getElementById("mobile-theme");
const menuToggle = document.getElementById("checkbox");
const mobileNav = document.getElementById("mobile-nav");

// Scroll effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 20) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// Smooth scroll
function scrollToSection(e, id) {
  e.preventDefault();
  document.querySelector(id).scrollIntoView({ behavior: "smooth" });
  mobileNav.classList.remove("open");
}

// Theme toggle
function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
  updateThemeIcons();
}

function updateThemeIcons() {
  const theme = document.documentElement.getAttribute("data-theme");
  const icon = theme === "dark" ? "☀️" : "🌙";
  themeToggle.textContent = icon;
  mobileTheme.textContent = icon;
}

themeToggle.addEventListener("click", toggleTheme);
mobileTheme.addEventListener("click", toggleTheme);

// Load theme from storage
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcons();

// Mobile menu toggle
menuToggle.addEventListener("click", () => {
  mobileNav.classList.toggle("open");
  menuToggle.textContent = mobileNav.classList.contains("open") ? "✕" : "☰";
});

// Initialize Lucide icons
lucide.createIcons();



// script for skills
const webSkills = [
      "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Redux", "Vue.js", "Node.js", "Express", "GraphQL", "REST APIs", "Webpack", "Vite"
    ];

    const mobileSkills = [
      "React Native", "Expo", "iOS Development", "Android Development", "Flutter", "Firebase", "Native Modules", "Redux", "MobX", "Push Notifications", "In-App Purchases", "Mobile UI/UX"
    ];

    const toolsSkills = [
      "Git", "GitHub", "VS Code", "Figma", "Adobe XD", "Postman", "Docker", "AWS", "Vercel", "MongoDB", "PostgreSQL", "Jest", "Cypress", "CI/CD"
    ];

    function populateSkills(list, containerId) {
      const container = document.getElementById(containerId);
      list.forEach(skill => {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = skill;
        container.appendChild(badge);
      });
    }

    populateSkills(webSkills, 'webSkills');
    populateSkills(mobileSkills, 'mobileSkills');
    populateSkills(toolsSkills, 'toolsSkills');

    // Tab logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        const target = button.dataset.tab;

        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(target).classList.add('active');
      });
    });


    // script for projects section
    const projects = [
  {
    title: "E-Commerce Mobile App",
    description:
      "A full-featured e-commerce application built with React Native and Firebase. Includes product browsing, cart management, and secure payment integration.",
    image:
      "https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?auto=format&fit=crop&w=1080&q=80",
    tags: ["React Native", "Firebase", "Stripe", "Redux"],
    github: "https://github.com",
    demo: "https://example.com",
    type: "Mobile",
  },
  {
    title: "Project Management Dashboard",
    description:
      "A comprehensive web application for managing projects and teams. Features real-time collaboration, task tracking, and analytics.",
    image:
      "https://images.unsplash.com/photo-1637937459053-c788742455be?auto=format&fit=crop&w=1080&q=80",
    tags: ["React", "Next.js", "TypeScript", "PostgreSQL"],
    github: "https://github.com",
    demo: "https://example.com",
    type: "Web",
  },
  {
    title: "Fitness Tracking App",
    description:
      "Cross-platform mobile app for tracking workouts, nutrition, and health metrics. Integrates with popular fitness devices and wearables.",
    image:
      "https://images.unsplash.com/photo-1762279389042-9439bfb6c155?auto=format&fit=crop&w=1080&q=80",
    tags: ["React Native", "Expo", "Node.js", "MongoDB"],
    github: "https://github.com",
    demo: "https://example.com",
    type: "Mobile",
  },
  {
    title: "Real Estate Platform",
    description:
      "Modern web platform for browsing and listing properties. Features advanced search, virtual tours, and agent communication.",
    image:
      "https://images.unsplash.com/photo-1487523117656-d5d117ad47c5?auto=format&fit=crop&w=1080&q=80",
    tags: ["Next.js", "Tailwind CSS", "GraphQL", "AWS"],
    github: "https://github.com",
    demo: "https://example.com",
    type: "Web",
  },
];

const grid = document.getElementById("projects-grid");

projects.forEach((p, index) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML = `
    <div class="project-image">
      <img src="${p.image}" alt="${p.title}">
      <div class="project-type tagline">${p.type}</div>
      <div class="project-index">${index + 1}.</div>
    </div>
    <div class="project-content">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="tags">
        ${p.tags.map(tag => `<span class=" tag">${tag}</span>`).join("")}
      </div>
      <div class="buttons">
        <a href="${p.github}" class="btn code" target="_blank">💻 code</a>
        <a href="${p.demo}" class="btn demo" target="_blank">🔗 demo</a>
      </div>
    </div>
  `;
  grid.appendChild(card);
});


// script for experience section
const experiences = [
  {
    type: "work",
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2022 - Present",
    description:
      "Leading development of web and mobile applications for enterprise clients. Mentoring junior developers and establishing best practices.",
    achievements: [
      "Architected and deployed 5+ production applications",
      "Improved app performance by 40%",
      "Led team of 4 developers",
    ],
  },
  {
    type: "work",
    title: "Mobile App Developer",
    company: "StartupHub",
    period: "2020 - 2022",
    description:
      "Developed cross-platform mobile applications using React Native for various startup clients.",
    achievements: [
      "Built 10+ mobile apps from scratch",
      "Achieved 4.5+ star ratings on app stores",
      "Reduced development time by 30%",
    ],
  },
  {
    type: "work",
    title: "Frontend Developer",
    company: "Digital Solutions Co.",
    period: "2018 - 2020",
    description:
      "Created responsive web applications using React and modern JavaScript frameworks.",
    achievements: [
      "Implemented pixel-perfect designs",
      "Optimized web vitals and SEO",
      "Collaborated with UX/UI designers",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Computer Science",
    company: "State University",
    period: "2014 - 2018",
    description:
      "Graduated with honors. Focused on software engineering, algorithms, and mobile computing.",
    achievements: [
      "GPA: 3.8/4.0",
      "Dean's List 6 semesters",
      "Led university coding club",
    ],
  },
];

const container = document.getElementById("timeline-items");

experiences.forEach((exp, index) => {
  const isRight = index % 2 !== 0;

  const item = document.createElement("div");
  item.className = `timeline-item ${isRight ? "reverse" : ""}`;

  item.innerHTML = `
    <div class="timeline-dot">
      ${exp.type === "work" ? "💼" : "🎓"}
    </div>

    <div class="card">
      <div class="period">${exp.period}</div>
      <h3>${exp.title}</h3>
      <p class="company">${exp.company}</p>
      <p class="description">${exp.description}</p>

      <ul class="achievements">
        ${exp.achievements
          .map(
            (ach) => `
          <li>
            <span class="dot"></span>
            <span>${ach}</span>
          </li>
        `
          )
          .join("")}
      </ul>
    </div>

    <div class="spacer"></div>
  `;

  container.appendChild(item);
});
