import type {
    TNavLink,
    TService,
    TExperience,
    TProject,
    TCaseStudy,
    TPricingTier,
    TProcessStep,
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
        id: "pricing",
        title: "Pricing",
    },
    {
        id: "process",
        title: "Process",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services: TService[] = [
    {
        title: "Website design and build",
        icon: web.src,
    },
    {
        title: "Mobile apps",
        icon: mobile.src,
    },
    {
        title: "Web apps and integrations",
        icon: backend.src,
    },
    {
        title: "Ongoing care and support",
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


const caseStudies: TCaseStudy[] = [
    {
        name: "Outcome Legal",
        category: "Law firm",
        service: "Custom website",
        summary:
            "A custom site for a legal practice, built around clear service pages and an inquiry path that keeps prospective clients moving toward a consultation.",
        tags: ["Web design", "Custom build", "Post-launch iteration"],
    },
    {
        name: "Patient Pass",
        category: "Dental care",
        service: "Custom React app",
        summary:
            "A responsive application built to simplify dental care management for patients, with an interface designed to make a complicated process feel routine.",
        tags: ["React", "Responsive", "Product UI"],
    },
    {
        name: "Ship Handling Calculator",
        category: "Maritime",
        service: "React Native app",
        summary:
            "An offline-first mobile app that lets ship captains and navigators calculate handling parameters in the field, where a connection is not guaranteed.",
        tags: ["React Native", "Expo", "Offline-first"],
    },
    {
        name: "Jazzy Cleaning Services",
        category: "Cleaning",
        service: "Custom website",
        summary:
            "A clean, fast site for a residential and commercial cleaning company, structured so a first-time visitor can find services and request a quote without hunting.",
        tags: ["Web design", "Custom build", "Local business"],
    },
    {
        name: "African Catering Services",
        category: "Food and events",
        service: "E-commerce platform",
        summary:
            "An online ordering platform for a catering business, built to handle menu browsing, orders, and the seasonal spikes that come with event work.",
        tags: ["E-commerce", "Web development", "Custom build"],
    },
    {
        name: "Safari Worldwide",
        category: "Travel",
        service: "Custom website",
        summary:
            "A custom site for a travel business, designed to present destinations and packages in a way that turns browsing into inquiries.",
        tags: ["Web design", "Custom build", "Content structure"],
    },
];

const pricingTiers: TPricingTier[] = [
    {
        name: "Launch",
        price: "$2,950",
        pages: "Up to 4 pages",
        description: "For a new or small business that needs a credible presence, fast.",
        features: [
            "Custom design, built for your brand",
            "Mobile and desktop responsive",
            "Contact form with email notifications",
            "Analytics and search console setup",
            "Local SEO foundation",
            "Launch, training, and 30-day warranty",
        ],
        featured: false,
    },
    {
        name: "Standard",
        price: "$4,500",
        pages: "Up to 8 pages",
        description: "For an established local business that needs the website to generate leads.",
        features: [
            "Everything in Launch",
            "Up to 8 fully designed pages",
            "Conversion tracking on forms and calls",
            "LocalBusiness schema and profile alignment",
            "Two rounds of revisions included",
            "Performance tuning before launch",
        ],
        featured: true,
    },
    {
        name: "Growth",
        price: "$6,750",
        pages: "Up to 12 pages",
        description: "For multi-location or service-heavy businesses with more to explain.",
        features: [
            "Everything in Standard",
            "Up to 12 pages",
            "Booking or CRM integration",
            "Advanced local SEO setup",
            "Content structure for multiple services",
            "Priority scheduling",
        ],
        featured: false,
    },
];

const carePlans = [
    {
        name: "Essential",
        price: "$95",
        includes: "Hosting, backups, security updates, uptime monitoring, 30 minutes of edits",
    },
    {
        name: "Growth",
        price: "$175",
        includes: "Everything in Essential, plus an hour of edits and a monthly performance report",
    },
    {
        name: "Partner",
        price: "$325",
        includes: "Everything in Growth, plus three hours of edits and a quarterly review",
    },
];

const processSteps: TProcessStep[] = [
    {
        step: "01",
        title: "Discovery",
        description:
            "We talk through your business, your customers, and the one action you want a visitor to take. You get a written plan, not a vague promise.",
    },
    {
        step: "02",
        title: "Site structure",
        description:
            "I map every page and how visitors move between them, built around what your customers actually search for. You approve it before design starts.",
    },
    {
        step: "03",
        title: "Content",
        description:
            "You send the text and images you have. I tell you exactly what is needed and edit what you send into something that reads well on a phone.",
    },
    {
        step: "04",
        title: "Design",
        description:
            "You see wireframes and full visual mockups of your site. Revisions happen in two defined rounds, and nothing gets built until you sign off.",
    },
    {
        step: "05",
        title: "Build",
        description:
            "I build the approved design in React and Next.js, wire up forms and tracking, and test it on real devices before you ever see a broken layout.",
    },
    {
        step: "06",
        title: "Launch and training",
        description:
            "The site goes live on your domain, you get a recorded walkthrough and a live training session, and defects are covered for thirty days.",
    },
];

export { services, technologies, experiences, projects, caseStudies, pricingTiers, carePlans, processSteps };
