import Script from "next/script";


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
                    if ((window as any).Calendly) {
                        (window as any).Calendly.initBadgeWidget({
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

