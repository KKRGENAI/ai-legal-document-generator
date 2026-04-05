import React from "react";

const AboutUsSection: React.FC = () => {
    return (
        <section className="text-gray-600 body-font bg-gray-50" id="about-us">
            <div className="container px-5 py-24 mx-auto flex flex-wrap items-center">
                <div className="flex flex-wrap -mx-4 lg:w-1/2 sm:w-2/3 content-start sm:pr-10">
                    <div className="w-full sm:p-4 px-4 mb-6">
                        <h1 className="text-3xl font-bold mb-2 text-gray-900">
                            AI-Powered Legal Documents — Instant & Free
                        </h1>
                        <p className="leading-relaxed text-gray-700">
                            This project is built by <strong>KKR GenAI Innovations</strong> — a global AI solutions provider
                            specializing in Generative AI, Computer Vision, and Automation. We build, deploy, and train.
                            This tool is designed to help students and professionals generate legal documents instantly using
                            AI — no legal expertise required. Just describe your case and let the AI do the rest.
                        </p>
                    </div>
                    <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 text-center">
                        <h2 className="text-3xl font-bold text-gray-900">44+</h2>
                        <p className="text-gray-600">Open Source Projects</p>
                    </div>
                    <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 text-center">
                        <h2 className="text-3xl font-bold text-gray-900">100%</h2>
                        <p className="text-gray-600">Free for Students</p>
                    </div>
                    <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 text-center">
                        <h2 className="text-3xl font-bold text-gray-900">3</h2>
                        <p className="text-gray-600">AI Services Integrated</p>
                    </div>
                    <div className="p-4 sm:w-1/2 lg:w-1/4 w-1/2 text-center">
                        <h2 className="text-3xl font-bold text-gray-900">24/7</h2>
                        <p className="text-gray-600">Global Support</p>
                    </div>
                </div>

                <div className="lg:w-1/2 sm:w-1/3 w-full rounded-lg overflow-hidden mt-10 sm:mt-0">
                    <img
                        className="object-cover object-center w-full h-full"
                        src="/about.jpg"
                        alt="Legal Aid Impact"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutUsSection;
