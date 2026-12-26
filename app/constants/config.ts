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
        phone: string;
        location: string;
    };
    hero: {
        eyebrow: string;
        headline: string;
        highlight: string;
        sub: string;
        primaryCta: {
            label: string;
            href: string;
        };
        secondaryCta: {
            label: string;
            href: string;
        };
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
        works: Required<TSection>;
        pricing: Required<TSection>;
        process: Required<TSection>;
        experience: Required<TSection>;
    };
};

export const config: TConfig = {
    html: {
        title: "Findmak",
        fullName: "Findmak",
        email: "me@findmak.com",
        phone: "(385) 259-3959",
        location: "Salt Lake City, Utah",
    },
    hero: {
        eyebrow: "Web development for local businesses",
        headline: "Websites that turn",
        highlight: "local searches into customers.",
        sub: "Findmak designs and builds fast, custom websites for Utah businesses. Fixed prices, clear timelines, and a site that actually brings in work.",
        primaryCta: {
            label: "Book a free website audit",
            href: "#contact",
        },
        secondaryCta: {
            label: "See pricing",
            href: "#pricing",
        },
    },
    contact: {
        p: "Start with a free audit",
        h2: "Let's talk.",
        form: {
            name: {
                span: "Your Name",
                placeholder: "What's your name?",
            },
            email: { span: "Your Email", placeholder: "What's your email?" },
            message: {
                span: "Your Message",
                placeholder: "Tell me about your business and what you need.",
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
            p: "What I do",
            h2: "Built by the person you talk to.",
            content: `Findmak is a one-person studio, and that is the point. You work directly with the developer building your site from the first call to launch day. No account managers, no handoffs, no junior team learning on your project. I build custom sites with React and Next.js, set them up to be found in local search, and make sure the phone actually rings. Most of my work comes from referrals.`,
        },
        works: {
            p: "Selected work",
            h2: "Recent projects.",
            content: "A sample of what I have built for clients across Utah and beyond.",
        },
        pricing: {
            p: "Pricing",
            h2: "Fixed prices.",
            content: "Every project is quoted as a fixed price before work starts. No hourly surprises, no scope creep, no invoices that grow as the project does.",
        },
        experience: {
            p: "Experience",
            h2: "Where I have worked.",
            content: "Retained from the previous portfolio and not rendered on this site.",
        },
        process: {
            p: "How it works",
            h2: "Six weeks, start to launch.",
            content: "A standard site goes live five to six weeks after kickoff. Here is exactly what happens in that time.",
        },
    },
};
