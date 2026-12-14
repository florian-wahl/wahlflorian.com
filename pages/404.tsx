import React, { useState, useEffect } from "react";
import Link from "next/link";
import ContainerBlock from "../components/ContainerBlock";
import { event } from "../utils/analytics";

const NotFound: React.FC = () => {
    const [blink, setBlink] = useState(true);
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowContent(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        event("page_404", { path: typeof window !== "undefined" ? window.location.pathname : "" });
    }, []);

    useEffect(() => {
        const interval = setInterval(() => setBlink((b) => !b), 530);
        return () => clearInterval(interval);
    }, []);

    return (
        <ContainerBlock
            customMeta={{
                title: "404 – Page Not Found | Florian Wahl",
                description: "This page doesn't exist.",
                type: "website",
            }}
        >
            <div className="bg-white dark:bg-[#0a0a0a] min-h-[calc(100vh-140px)] flex flex-col justify-center items-center px-4 py-20 relative overflow-hidden transition-colors duration-300">
                {/* Pixel background pattern */}
                <div
                    className="absolute inset-0 opacity-5 dark:opacity-10"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
                    }}
                />

                <div
                    className="relative z-10 max-w-xl w-full text-center"
                    style={{
                        animation: showContent ? "fadeInUp 0.4s ease both" : "none",
                        opacity: showContent ? 1 : 0,
                    }}
                >
                    <div className="pixel-card relative mb-10 overflow-hidden text-left">
                        <div className="p-8 md:p-12">
                            <span className="inline-block mb-6 px-4 py-2 bg-accent-400 text-black font-bold font-mono pixel-border">
                                ERROR 404
                            </span>
                            <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white pixel-text leading-tight mb-6">
                                THIS PAGE DOESN&apos;T EXIST.
                            </h1>
                            <p className="font-mono text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                                The link may be out of date, or the page may have moved.
                                <span
                                    className="ml-1 text-black dark:text-white transition-opacity duration-100"
                                    style={{ opacity: blink ? 1 : 0 }}
                                    aria-hidden="true"
                                >
                                    ▮
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/"
                            className="px-6 py-3 bg-accent-400 text-black font-bold font-mono hover:bg-accent-300 transition-colors pixel-button"
                            onClick={() => event("404_navigation", { label: "go_home" })}
                        >
                            HOME →
                        </Link>
                        <Link
                            href="/articles"
                            className="px-6 py-3 bg-white text-black font-bold font-mono hover:bg-gray-100 transition-colors pixel-button"
                            onClick={() => event("404_navigation", { label: "view_articles" })}
                        >
                            ARTICLES →
                        </Link>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(24px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </ContainerBlock>
    );
};

export default NotFound;
