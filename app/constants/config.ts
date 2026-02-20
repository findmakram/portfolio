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
    sections: {
        about: Required<TSection>;
        experience: TSection;
        works: Required<TSection>;
    };
};

export const config: TConfig = {
    html: {
        title: "Makram Ibrahim — Portfolio",
        fullName: "Makram Ibrahim",
        email: "me@findmak.com",
    },
    hero: {
        name: "Mak",
        p: ["I build innovative applications with", "modern technologies that solve real-world problems."]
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
    sections: {
        about: {
            p: "Introduction",
            h2: "Overview.",
            content: `
           I am a software engineer with a strong passion for solving problems through innovative, high-performance tech solutions. 
           I’ve worked with a range of technologies to build digital experiences that are fast, reliable, and a intuitive. 
           I’m always exploring new ways to push the boundaries tech. 
           I enjoy finding innovative solutions to complex problems. 
           Whether I’m building from scratch or contributing to existing projects, 
           I bring a hands-on, collaborative approach to everything I do.
      
      `,
        },
        experience: {
            p: "What I have done so far",
            h2: "Work Experience.",
        },
        works: {
            p: "My work",
            h2: "Projects.",
            content: `Following projects showcases my skills and experience through
            real-world examples of my work. Each project is briefly described with
            links to code repositories and live demos in it. It reflects my
            ability to solve complex problems, work with different technologies,
            and manage projects effectively.`,
        },
    },
};
