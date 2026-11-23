import type {
    TNavLink,
    TService,
    TExperience,
    TProject,
} from "@/app/types";

import {
    mobile,
    backend,
    creator,
    web,
    fiverr,
    snorkelai,
    outlierai,
    mercor,
    frontendsimplified,
    skinstric,
    summarist,
    nftmarketplace,
    mylibrary,
} from "../assets";


export const navLinks: TNavLink[] = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "work",
        title: "Work",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services: TService[] = [
    {
        title: "Modern Frameworks",
        icon: web.src,
    },
    {
        title: "State Management",
        icon: mobile.src,
    },
    {
        title: "Performance & Optimization",
        icon: backend.src,
    },
    {
        title: "Accessibility & Compliance",
        icon: creator.src,
    },
];

const technologies = [
    {
        category: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "React Native", "HTML5", "CSS3", "Redux", "Tailwind CSS", "SCSS", "Bootstrap", "Three.js", "GSAP", "Responsive Design", "Cross-Browser Compatibility"],
    },
    {
        category: "Backend, Testing & APIs",
        skills: ["REST APIs", "GraphQL", "Python", "Node.js", "Firebase", "Stripe", "Shell Scripting", "Jest", "React Testing Library"],
    },
    {
        category: "Tools & Platforms",
        skills: ["Git", "GitHub", "Docker", "Vercel", "GitHub Actions", "VS Code", "Webpack", "Vite", "Figma", "ESLint", "Prettier"],
    },
    {
        category: "Methodologies",
        skills: ["Agile/Scrum", "CI/CD", "Component-Driven Development"],
    },
] as const;

const experiences: TExperience[] = [
    {
        title: "AI Expert Contributor: Generalist Expert",
        companyName: "Mercor",
        icon: mercor.src,
        iconBg: "#E6DEDD",
        date: "July 2026 - Current",
        points: [
            "Contributed to AI project work for Mercor clients, adapting quickly to shifting scopes, tools, and deliverables.",
            "Reviewed task guidelines and applied consistent judgment to maintain output quality.",
            "Interpreted project instructions accurately to complete assigned work with minimal revision.",
            "Flagged ambiguous cases for clarification to support accurate downstream decision-making.",
        ]
    },
    {
        title: "AI Expert Contributor: DevOps",
        companyName: "Snorkel AI (via HireArt)",
        icon: snorkelai.src,
        iconBg: "#E6DEDD",
        date: "December 2025 - June 2026",
        points: [
            "Designed and implemented multi-step terminal-based software engineering tasks using Docker, Python, and shell scripting to evaluate and benchmark AI agents.",
            "Built containerized environments and verifiable task specifications to check agent-written code.",
            "Reviewed AI-generated outputs for accuracy, consistency, and guideline compliance.",
            "Labeled and annotated data across diverse tasks using established quality standards.",
        ]
    },
    {
        title: "Prompt Engineer, Data Annotation",
        companyName: "Outlier AI",
        icon: outlierai.src,
        iconBg: "#E6DEDD",
        date: "October 2024 - November 2025",
        points: [
            "Trained LLMs to debug and refactor React, JavaScript, and TypeScript code, enhancing model output correctness and accuracy.",
            "Crafted prompts aligned with model guidelines to elicit accurate, relevant AI responses.",
            "Evaluated generated outputs for correctness, clarity, and instruction adherence.",
            "Refined prompt language to reduce ambiguity and improve response consistency.",
        ]
    },
    {
        title: "Frontend Developer Intern",
        companyName: "Frontend Simplified",
        icon: frontendsimplified.src,
        iconBg: "#E6DEDD",
        date: "June 2024 - September 2024",
        points: [
            "Built production-ready React and Next.js applications from Figma designs using TypeScript and Tailwind CSS.",
            "Built responsive web pages with HTML, CSS, and JavaScript using component-based design patterns.",
            "Implemented reusable React components to streamline interface development and maintain code consistency.",
            "Translated wireframes into functional user interfaces aligned with modern frontend standards.",
        ]
    },
    {
        title: "Freelance Full-Stack Developer",
        companyName: "Fiverr",
        icon: fiverr.src,
        iconBg: "#E6DEDD",
        date: "January 2021 - May 2024",
        points: [
            "Delivered full-stack web apps using React, Next.js, and Firebase, from user interface through data layer.",
            "Built React Native mobile apps with custom UI features for cross-platform user experiences.",
            "Developed responsive web applications using React, Node.js, and REST APIs for freelance clients.",
            "Integrated third-party services and payment workflows into client applications.",
        ]
    },
];

const projects: TProject[] = [
    {
        name: "Skinstric",
        description: "Optimized the 3D visual rendering pipeline and GSAP animations for the Skinstric website.",
        tags: [
            {
                name: "Next.js",
                color: "blue-text-gradient",
            },
            {
                name: "Tailwind CSS",
                color: "green-text-gradient",
            },
            {
                name: "Three.js",
                color: "pink-text-gradient",
            },
            {
                name: "GSAP",
                color: "blue-text-gradient",
            },
        ],
        image: skinstric.src,
        sourceCodeLink: "https://github.com/pharaohmak/SkinstricAI",
        liveDemoLink: "https://skinstric-ai.vercel.app/",
    },
    {
        name: "Summarist",
        description: "Built a subscription platform with user authentication, Stripe payments, and dynamic content delivery.",
        tags: [
            {
                name: "Next.js",
                color: "blue-text-gradient",
            },
            {
                name: "TypeScript",
                color: "green-text-gradient",
            },
            {
                name: "Stripe",
                color: "pink-text-gradient",
            },
        ],
        image: summarist.src,
        sourceCodeLink: "https://github.com/pharaohmak/Summarist",
        liveDemoLink: "https://summarist-seven.vercel.app/",
    },
    {
        name: "NFT Marketplace",
        description: "Optimized API integration and lazy loading for an NFT marketplace.",
        tags: [
            {
                name: "React",
                color: "blue-text-gradient",
            },
            {
                name: "JavaScript (ES6+)",
                color: "green-text-gradient",
            },
            {
                name: "CSS3",
                color: "pink-text-gradient",
            },
        ],
        image: nftmarketplace.src,
        sourceCodeLink: "https://github.com/pharaohmak/NFT-Marketplace",
        liveDemoLink: "https://makram-internship.vercel.app/",
    },
    {
        name: "My Library",
        description: "Built a scalable cart system with a responsive layout and dynamic state management.",
        tags: [
            {
                name: "React",
                color: "blue-text-gradient",
            },
            {
                name: "JavaScript (ES6+)",
                color: "green-text-gradient",
            },
            {
                name: "javascript",
                color: "pink-text-gradient",
            },
        ],
        image: mylibrary.src,
        sourceCodeLink: "https://github.com/pharaohmak/My-Library",
        liveDemoLink: "https://my-library-teal.vercel.app/",
    },
];

export { services, technologies, experiences, projects };
