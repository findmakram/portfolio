import Script from "next/script";

type CalendlyWidgetOptions = {
    url: string;
    text: string;
    color: string;
    textColor: string;
    branding: boolean;
};

declare global {
    interface Window {
        Calendly?: {
            initBadgeWidget: (options: CalendlyWidgetOptions) => void;
        };
    }
}

const CalendlyEmbed = () => {
    return (
        <>
            <link
                href="https://assets.calendly.com/assets/external/widget.css"
                rel="stylesheet"
            />

            <Script
                src="https://assets.calendly.com/assets/external/widget.js"
                strategy="afterInteractive"
                onLoad={() => {
                    if (window.Calendly) {
                        window.Calendly.initBadgeWidget({
                            url: "https://calendly.com/findmak/consultation",
                            text: "Schedule time with me",
                            color: "#F97316",
                            textColor: "#ffffff",
                            branding: true,
                        });
                    }
                }}
            />
        </>
    )
}

export default CalendlyEmbed

