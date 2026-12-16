import React from "react";

const ContentCreator = () => {
    return (
        <div className="w-full bg-white dark:bg-gray-900 py-12 sm:py-16 transition-colors duration-300">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-12">
                    {/* Right - Image */}
                    <div className="w-full lg:w-1/3 flex justify-center">
                        <img
                            src="/more-about-me/contentcreator.png"
                            alt="Social media strategy cover"
                            className="w-full max-w-xs md:max-w-sm h-auto rounded-2xl shadow-lg hover:scale-[1.02] transition-transform duration-300 object-cover"
                        />
                    </div>

                    {/* Left - Text Details */}
                    <div className="w-full lg:w-2/3 flex flex-col items-center lg:items-end text-center lg:text-right">
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            Content Creation & Tech Community 🎥 💻
                        </h2>
                        <p className="mt-6 text-base leading-7 text-gray-650 dark:text-gray-300">
                            I create engaging content through my <b>KolaaruCodes</b> channel, focusing on <b>technical interview preparation, software engineering concepts, and the latest tech updates.</b> From sharing interview experiences and career tips to simplifying technical topics, I aim to make tech knowledge more accessible and relatable.
                        </p>
                        <p className="mt-4 text-base leading-7 text-gray-650 dark:text-gray-300">
                            Beyond technical content, I explore <b>corporate culture, workplace experiences, and IT industry humour</b>, creating relatable content that resonates with fellow tech professionals. My published videos have collectively generated <b>30K+ views</b>, reflecting the growing reach of my content.
                        </p>
                        <p className="mt-4 text-base leading-7 text-gray-650 dark:text-gray-300">
                            I'm continuously exploring new content ideas, experimenting with formats, and <b>planning to publish more consistently</b>, with the goal of building an engaging tech community and expanding my digital presence.
                        </p>
                        {/* TODO: Replace with your actual Instagram and YouTube channel URLs */}
                        <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-end gap-3">
                            <a
                                href="https://www.instagram.com/kolaarucodes?hvrq=MTdpaTk0cjM5dHl5dA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-x-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:from-pink-500 hover:to-purple-500 transition-colors"
                            >
                                <svg
                                    className="h-4 w-4 shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm9.5 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
                                </svg>
                                Instagram
                            </a>
                            <a
                                href="https://youtube.com/@kolaarucodes?si=dyNJm_04xFS4jK4_"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-x-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-red-500 transition-colors"
                            >
                                <svg
                                    className="h-4 w-4 shrink-0"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                                </svg>
                                YouTube
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContentCreator;