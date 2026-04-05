
const Logo = () => {
    return (
        <a
            className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"
            href="https://kkrgenaiinnovations.com"
            target="_blank"
            rel="noopener noreferrer"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="w-10 h-10 text-white p-2 rounded-full"
                style={{ background: "linear-gradient(135deg, #1d49c5, #00b6ca)" }}
                viewBox="0 0 24 24"
            >
                <path d="M9 12h6M9 16h6M9 8h6M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z" />
            </svg>
            <span className="ml-3 text-xl font-semibold">
                KKR<span style={{ color: "#1d49c5" }}>GenAI</span> Legal
            </span>
        </a>
    )
}

export default Logo
