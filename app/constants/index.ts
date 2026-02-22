import type {
    TNavLink,
    TService,
    TTechnology,
    TExperience,
    TProject,
} from "@/app/types";

import {
    mobile,
    backend,
    creator,
    web,
    javascript,
    python,
    typescript,
    html,
    css,
    reactjs,
    redux,
    nextjs,
    tailwind,
    nodejs,
    expressjs,
    mongodb,
    git,
    figma,
    docker,
    fiverr,
    snorkelai,
    outlierai,
    frontendsimplified,
    skinstric,
    summarist,
    nftmarketplace,
    mylibrary,
    treactclone,
    threejs,
    firebase,
    ticketfinder,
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
        title: "Web Developer",
        icon: web.src,
    },
    {
        title: "React Native Developer",
        icon: mobile.src,
    },
    {
        title: "Backend Developer",
        icon: backend.src,
    },
    {
        title: "AI Engineer",
        icon: creator.src,
    },
];

const technologies: TTechnology[] = [
    {
        name: "HTML 5",
        icon: html.src,
    },
    {
        name: "CSS 3",
        icon: css.src,
    },
    {
        name: "JavaScript",
        icon: javascript.src,
    },
    {
        name: "TypeScript",
        icon: typescript.src,
    },
    {
        name: "Python",
        icon: python.src,
    },
    {
        name: "React JS",
        icon: reactjs.src,
    },
    {
        name: "Redux Toolkit",
        icon: redux.src,
    },
    {
        name: "Next JS",
        icon: nextjs.src,
    },
    {
        name: "Tailwind CSS",
        icon: tailwind.src,
    },
    {
        name: "Node JS",
        icon: nodejs.src,
    },
    {
        name: "Express JS",
        icon: expressjs.src,
    },
    {
        name: "MongoDB",
        icon: mongodb.src,
    },
    {
        name: "Three JS",
        icon: threejs.src,
    },
    {
        name: "Firebase",
        icon: firebase.src,
    },
    {
        name: "git",
        icon: git.src,
    },
    {
        name: "figma",
        icon: figma.src,
    },
    {
        name: "docker",
        icon: docker.src,
    },
];

const experiences: TExperience[] = [
    {
        title: "Full Stack Developer",
        companyName: "Fiverr",
        icon: fiverr.src,
        iconBg: "#E6DEDD",
        date: "Sep 2021 - Aug 2024",
        points: [
            "Delivered custom full-stack web applications using the MERN stack with a focus on performance, accessibility, and mobile responsiveness.",
            "Integrated third-party services (Stripe, Firebase, SendGrid) to enable secure transactions, authentication, and automated notifications.",
            "Applied frontend optimization techniques (lazy loading, image compression, code splitting) to achieve sub-2s load times.",
            "Managed end-to-end project lifecycles, from requirements gathering to deployment, maintaining a 100% client satisfaction rating.",
        ],
    },
    {
        title: "Frontend Developer Intern",
        companyName: " Frontend Simplified",
        icon: frontendsimplified.src,
        iconBg: "#E6DEDD",
        date: "June 2024 - Aug 2024",
        points: [
            "Built responsive, interactive single-page applications using React, JavaScript, HTML5, and TailwindCSS.",
            "Enhanced UI/UX with animations, transitions, carousels, and skeleton loading states, improving perceived load time and user engagement.",
            "Integrated REST APIs with Axios to dynamically render content, supporting pagination, routing, and state management.",
            "Collaborated with designers and developers in an Agile environment, using Git/GitHub for version control and Figma for pixel-perfect implementation.",
        ],
    },
    {
        title: "AI Engineer",
        companyName: "Outlier AI",
        icon: outlierai.src,
        iconBg: "#E6DEDD",
        date: "Oct 2024 - Sep 2025",
        points: [
            "Evaluate and refine AI-generated code, software development solutions, and general knowledge content to improve accuracy, clarity, and contextual relevance in large language models (LLMs).",
            "Apply software engineering expertise to assess React, JavaScript, Python, and algorithmic solutions for performance, security, and best practices.",
            "Deliver high-quality feedback that enhances AI reasoning, code quality, and user experience across diverse domains.",
            "Collaborate asynchronously in a distributed, high-accountability environment to support continuous AI model improvements.",
        ],
    },
    {
        title: "AI Engineer",
        companyName: "Snorkel AI (HireArt)",
        icon: snorkelai.src,
        iconBg: "#E6DEDD",
        date: "Dec 2025 - Present",
        points: [
            "Design and author multi-step, production-grade software engineering tasks for the Terminus benchmark, targeting sub-80% pass rates on state-of-the-art AI models.",
            "Build deterministic, testable terminal-based environments using Docker, shell scripting, and Python to validate agent behavior end-to-end.",
            "Write expert Oracle solutions and verification test suites to ensure correctness, reproducibility, and CI compliance.",
            "Develop task specifications, metadata, and difficulty estimates aligned with internal benchmarking standards.",
            "Collaborate within a peer-reviewed CI pipeline, iterating on tasks to meet strict quality, security, and non-cheating requirements.",
        ],
    },
];

const projects: TProject[] = [
    {
        name: "Skinstric",
        description:
            "Replaced a legacy codebase with a high-performance Next.js platform using Tailwind, GSAP, Lottie, and Three.js, integrating multiple APIs and delivering fully responsive, interactive experiences that cut load times by 35% and increased user engagement.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "tailwindcss",
                color: "green-text-gradient",
            },
            {
                name: "threejs",
                color: "pink-text-gradient",
            },
        ],
        image: skinstric.src,
        sourceCodeLink: "https://github.com/pharaohmak/SkinstricAI",
    },
    {
        name: "Summarist",
        description:
            "Built a scalable web app with Firebase authentication, Stripe subscriptions, Redux state management, and multi-API integration for book browsing and audio playback, improving performance with debounced search and delivering instant navigation with full payment flows.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "typescript",
                color: "green-text-gradient",
            },
            {
                name: "firebase",
                color: "pink-text-gradient",
            },
        ],
        image: summarist.src,
        sourceCodeLink: "https://github.com/pharaohmak/Summarist",
    },
    {
        name: "NFT Marketplace",
        description:
            "Enhanced an NFT marketplace by integrating real-time API data, dynamic routing, skeleton loaders, and engaging animations, improving perceived load performance by 40%, speeding up navigation, and increasing user interaction and session engagement.",
        tags: [
            {
                name: "reactjs",
                color: "blue-text-gradient",
            },
            {
                name: "axios",
                color: "green-text-gradient",
            },
            {
                name: "aosanimations",
                color: "pink-text-gradient",
            },
        ],
        image: nftmarketplace.src,
        sourceCodeLink: "https://github.com/pharaohmak/NFT-Marketplace",
    },
    {
        name: "My Library",
        description:
            "Built a scalable React-based e-commerce platform, incorporating dynamic routing, persistent cart state management, responsive design, and performance enhancements that reduced load times by 30% and provided a seamless mobile-first user experience.",
        tags: [
            {
                name: "reactjs",
                color: "blue-text-gradient",
            },
            {
                name: "reactrouter",
                color: "green-text-gradient",
            },
            {
                name: "javascript",
                color: "pink-text-gradient",
            },
        ],
        image: mylibrary.src,
        sourceCodeLink: "https://github.com/pharaohmak/My-Library",
    },
    {
        name: "Ticket Finder",
        description:
            "Built Ticket Finder, a responsive React + Bootstrap event discovery app with dynamic search by artist, location, or date, detailed attraction views, and interactive UI components (progress bar, navbar, smooth transitions) optimized for desktop and mobile.",
        tags: [
            {
                name: "reactjs",
                color: "blue-text-gradient",
            },
            {
                name: "bootstrap",
                color: "green-text-gradient",
            },
            {
                name: "javascript",
                color: "pink-text-gradient",
            },
        ],
        image: ticketfinder.src,
        sourceCodeLink: "https://github.com/pharaohmak/Ticket-Finder",
    },
    {
        name: "TReact Clone",
        description:
            "Recreated the TReact design using semantic HTML, modern CSS (Flexbox/Grid, variables), and light JavaScript, delivering a pixel-accurate, fully responsive site that demonstrates strong layout, styling, and responsive design fundamentals.",
        tags: [
            {
                name: "html",
                color: "blue-text-gradient",
            },
            {
                name: "css",
                color: "green-text-gradient",
            },
            {
                name: "javascript",
                color: "pink-text-gradient",
            },
        ],
        image: treactclone.src,
        sourceCodeLink: "https://github.com/pharaohmak/TReact-Clone",
    },

];

export { services, technologies, experiences, projects };

export const SKILL_DATA = [
    {
        skill_name: "HTML",
        image: "html.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "CSS",
        image: "css.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "JavaScript",
        image: "js.png",
        width: 65,
        height: 65,
    },
    {
        skill_name: "Tailwind CSS",
        image: "tailwind.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "React",
        image: "react.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Redux",
        image: "redux.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "React Query",
        image: "reactquery.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "TypeScript",
        image: "ts.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Next.js 14",
        image: "next.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Framer Motion",
        image: "framer.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Stripe",
        image: "stripe.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Node.js",
        image: "node.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "MongoDB",
        image: "mongodb.png",
        width: 40,
        height: 40,
    },
] as const;



export const FRONTEND_SKILL = [
    {
        skill_name: "HTML",
        image: "html.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "CSS",
        image: "css.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "JavaScript",
        image: "js.png",
        width: 65,
        height: 65,
    },
    {
        skill_name: "Tailwind CSS",
        image: "tailwind.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Material UI",
        image: "mui.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "React",
        image: "react.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Redux",
        image: "redux.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "React Query",
        image: "reactquery.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "TypeScript",
        image: "ts.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Next.js 14",
        image: "next.png",
        width: 80,
        height: 80,
    },
] as const;

export const BACKEND_SKILL = [
    {
        skill_name: "Node.js",
        image: "node.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "Express.js",
        image: "express.png",
        width: 80,
        height: 80,
    },
    {
        skill_name: "MongoDB",
        image: "mongodb.png",
        width: 40,
        height: 40,
    },
    {
        skill_name: "Firebase",
        image: "firebase.png",
        width: 55,
        height: 55,
    },
    {
        skill_name: "PostgreSQL",
        image: "postgresql.png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "MySQL",
        image: "mysql.png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Prisma",
        image: "prisma.png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Graphql",
        image: "graphql.png",
        width: 80,
        height: 80,
    },
] as const;

export const FULLSTACK_SKILL = [
    {
        skill_name: "React Native",
        image: "reactnative.png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Tauri",
        image: "tauri.png",
        width: 70,
        height: 70,
    },
    {
        skill_name: "Docker",
        image: "docker.png",
        width: 70,
        height: 70,
    },

    {
        skill_name: "Figma",
        image: "figma.png",
        width: 50,
        height: 50,
    },
] as const;

export const OTHER_SKILL = [
    {
        skill_name: "Go",
        image: "go.png",
        width: 60,
        height: 60,
    },
] as const;

export const PROJECTS = [
    {
        title: "Modern Next.js 14 Portfolio",
        description:
            'Embark on a journey through my professional evolution with the "Modern Next.js Portfolio" - a dynamic showcase of my skills, experiences, and passion for web development. Crafted with precision and powered by Next.js, this portfolio is more than just a static display; it\'s an immersive experience that reflects the cutting edge of modern web technologies.',
        image: "/projects/project-1.png",
        link: "https://example.com",
    },
    {
        title: "Interactive Cards Portfolio",
        description:
            'Step into the extraordinary world of my professional journey through the "Interactive Cards Portfolio" - an innovative and visually captivating platform that redefines the traditional portfolio experience. Ditching the conventional static layout, this portfolio leverages interactive cards to showcase my skills, projects, and personality in an engaging and dynamic manner.',
        image: "/projects/project-2.png",
        link: "https://example.com",
    },
    {
        title: "Space Themed Website",
        description:
            'Embark on an interstellar journey with my "Space Themed Website", a mesmerizing space-themed website that invites you to explore the cosmic wonders beyond our world. Immerse yourself in an awe-inspiring digital experience that blends cutting-edge design with the mysteries of the universe.',
        image: "/projects/project-3.png",
        link: "https://example.com",
    },
] as const;

export const NAV_LINKS = [
    {
        title: "About me",
        link: "#about-me",
    },
    {
        title: "Skills",
        link: "#skills",
    },
    {
        title: "Projects",
        link: "#projects",
    },
] as const;

export const LINKS = {
    sourceCode: "https://github.com/pharaohmak/portfolio",
};
