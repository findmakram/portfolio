type TSection = {
    p: string;
    h2: string;
    content?: string;
};

type TConfig = {
    html: {
        title: string;
        fullName: string;
        email: string;
    };
    hero: {
        name: string;
        p: string[];
    };
    contact: {
        form: {
            name: {
                span: string;
                placeholder: string;
            };
            email: {
                span: string;
                placeholder: string;
            };
            message: {
                span: string;
                placeholder: string;
            };
        };
    } & TSection;
    socialLinks: {
        label: string;
        href: string;
    }[];
    sections: {
        about: Required<TSection>;
        experience: TSection;
        works: Required<TSection>;
    };
};

export const config: TConfig = {
    html: {
        title: "me@findmak.com",
        fullName: "Makram Musa Ibrahim",
        email: "me@findmak.com",
    },
    hero: {
        name: "Makram Musa Ibrahim",
        p: ["Frontend-focused software engineer with 3+ years building responsive web and mobile applications."]
    },
    contact: {
        p: "Get in touch",
        h2: "Contact.",
        form: {
            name: {
                span: "Your Name",
                placeholder: "What's your name?",
            },
            email: { span: "Your Email", placeholder: "What's your email?" },
            message: {
                span: "Your Message",
                placeholder: "What do you want to say?",
            },
        },
    },
    socialLinks: [
        { label: "Email", href: "mailto:me@findmak.com" },
        { label: "GitHub", href: "https://github.com/findmakram" },
        { label: "LinkedIn", href: "https://linkedin.com/in/mak-ibrahim" },
    ],
    sections: {
        about: {
            p: "Introduction",
            h2: "Overview.",
            content: `I’m a frontend-focused software engineer with 3+ years of experience building responsive web and mobile applications with React, Next.js, and TypeScript. I specialize in React, Next.js, TypeScript, React Native and Node.js, from polished front ends to the APIs, payments and databases behind them.`,
        },
        experience: {
            p: "What I have done so far",
            h2: "Work Experience.",
            content: `I have worked in various roles, contributing to the development of web and mobile applications. My experience includes working with modern frontend frameworks and backend technologies.`,
        },
        works: {
            p: "My work",
            h2: "Projects.",
            content: `Selected projects that reflect my engineering experience, including product interfaces, subscription flows, and application performance work.`,
        },
    },
};
