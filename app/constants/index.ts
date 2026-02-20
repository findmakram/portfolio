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
    carrent,
    jobit,
    tripguide,
    threejs,
    firebase,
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
        title: "Content Creator",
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
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "Frontend Developer Intern",
        companyName: " Frontend Simplified",
        icon: frontendsimplified.src,
        iconBg: "#E6DEDD",
        date: "June 2024 - Aug 2024",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "AI Engineer",
        companyName: "Outlier AI",
        icon: outlierai.src,
        iconBg: "#E6DEDD",
        date: "Oct 2024 - Sep 2025",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
    {
        title: "AI Engineer",
        companyName: "Snorkel AI (HireArt)",
        icon: snorkelai.src,
        iconBg: "#E6DEDD",
        date: "Dec 2025 - Present",
        points: [
            "Developing and maintaining web applications using React.js and other related technologies.",
            "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
            "Implementing responsive design and ensuring cross-browser compatibility.",
            "Participating in code reviews and providing constructive feedback to other developers.",
        ],
    },
];

const projects: TProject[] = [
    {
        name: "Car Rent",
        description:
            "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "mongodb",
                color: "green-text-gradient",
            },
            {
                name: "tailwind",
                color: "pink-text-gradient",
            },
        ],
        image: carrent.src,
        sourceCodeLink: "https://github.com/",
    },
    {
        name: "Job IT",
        description:
            "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
        tags: [
            {
                name: "react",
                color: "blue-text-gradient",
            },
            {
                name: "restapi",
                color: "green-text-gradient",
            },
            {
                name: "scss",
                color: "pink-text-gradient",
            },
        ],
        image: jobit.src,
        sourceCodeLink: "https://github.com/",
    },
    {
        name: "Trip Guide",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide.src,
        sourceCodeLink: "https://github.com/",
    },
    {
        name: "TGuide",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide.src,
        sourceCodeLink: "https://github.com/",
    },
    {
        name: "Guide",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide.src,
        sourceCodeLink: "https://github.com/",
    },
    {
        name: "Trip",
        description:
            "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
        tags: [
            {
                name: "nextjs",
                color: "blue-text-gradient",
            },
            {
                name: "supabase",
                color: "green-text-gradient",
            },
            {
                name: "css",
                color: "pink-text-gradient",
            },
        ],
        image: tripguide.src,
        sourceCodeLink: "https://github.com/",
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
