import Logo from "./logo";

const Footer = () => {
    return (
        <footer className="text-gray-600 body-font">
            <div className="container px-5 py-24 mx-auto">
                <div className="flex flex-wrap md:text-left text-center order-first">
                    {/* Resources */}
                    <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                        <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">RESOURCES</h2>
                        <nav className="list-none mb-10">
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Templates</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Case Studies</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Privacy Policy</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Terms of Use</a></li>
                        </nav>
                    </div>

                    {/* Support */}
                    <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                        <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">SUPPORT</h2>
                        <nav className="list-none mb-10">
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Help Center</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Documentation</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">API Access</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Contact Us</a></li>
                        </nav>
                    </div>

                    {/* Legal Tools */}
                    <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                        <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">LEGAL TOOLS</h2>
                        <nav className="list-none mb-10">
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Affidavits</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Agreements</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Declarations</a></li>
                            <li><a className="text-gray-600 hover:text-gray-800" href="#">Contracts</a></li>
                        </nav>
                    </div>

                    {/* Subscribe */}
                    <div className="lg:w-1/4 md:w-1/2 w-full px-4">
                        <h2 className="title-font font-medium text-gray-900 tracking-widest text-sm mb-3">SUBSCRIBE</h2>
                        <div className="flex xl:flex-nowrap md:flex-nowrap lg:flex-wrap flex-wrap justify-center items-end md:justify-start">
                            <div className="relative w-40 sm:w-auto xl:mr-4 lg:mr-0 sm:mr-4 mr-2">
                                <label htmlFor="footer-field" className="leading-7 text-sm text-gray-600">Your Email</label>
                                <input
                                    type="text"
                                    id="footer-field"
                                    name="footer-field"
                                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:bg-white focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                                />
                            </div>
                            <button className="lg:mt-2 xl:mt-0 flex-shrink-0 inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded">
                                Submit
                            </button>
                        </div>
                        <p className="text-gray-500 text-sm mt-2 md:text-left text-center">
                            Get AI & tech updates from KKR GenAI.
                            <br className="lg:block hidden" />No spam, we promise.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="bg-gray-100">
                <div className="container px-5 py-6 mx-auto flex items-center sm:flex-row flex-col">
                    <Logo />
                    <p className="text-sm text-gray-500 sm:ml-6 sm:mt-0 mt-4">
                        © {new Date().getFullYear()} KKR GenAI Innovations —
                        <a href="https://kkrgenaiinnovations.com" className="text-gray-600 ml-1" target="_blank" rel="noopener noreferrer">kkrgenaiinnovations.com</a>
                    </p>
                    <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start gap-3">
                        <a className="text-gray-500 hover:text-blue-600" href="https://www.facebook.com/kkrgenaiinnovations" target="_blank" rel="noopener noreferrer" title="Facebook">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                        </a>
                        <a className="text-gray-500 hover:text-sky-500" href="https://x.com/kkr_genai_" target="_blank" rel="noopener noreferrer" title="Twitter/X">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </a>
                        <a className="text-gray-500 hover:text-pink-500" href="https://www.instagram.com/kkrgenaiinnovations/" target="_blank" rel="noopener noreferrer" title="Instagram">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2" fill="currentColor"/></svg>
                        </a>
                        <a className="text-gray-500 hover:text-blue-700" href="https://www.linkedin.com/company/kkr-genai-innovations/about/" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2" fill="currentColor"/></svg>
                        </a>
                        <a className="text-gray-500 hover:text-gray-900" href="https://github.com/KKRGENAI" target="_blank" rel="noopener noreferrer" title="GitHub">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
