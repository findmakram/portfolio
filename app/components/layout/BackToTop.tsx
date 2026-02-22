const BackToTop = () => {
    return (
        <a
            href="#"
            className="fixed bottom-6 left-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition hover:bg-orange-600"
            aria-label="Back to top"
        >
            ↑
        </a>
    )
}

export default BackToTop;