import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useRouter } from "next/router";
import userData from "../constants/data";
import { event } from "../utils/analytics";

/** fw-toggle: Dark / Light, dark by default, remembered per visitor by next-themes. */
const ThemeToggle: React.FC = () => {
    const { resolvedTheme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const isDark = !mounted || resolvedTheme !== "light";
    return (
        <button
            type="button"
            className="fw-toggle"
            aria-label="Light theme"
            aria-pressed={!isDark}
            onClick={() => setTheme(isDark ? "light" : "dark")}
        >
            <span data-on={isDark ? "" : undefined}>DARK</span>
            <span data-on={isDark ? undefined : ""}>LIGHT</span>
        </button>
    );
};

const NAV: { href: string; label: string; key: string; match: (p: string) => boolean }[] = [
    { href: "/advisory", label: "Advisory", key: "advisory", match: (p) => p === "/advisory" },
    { href: "/articles", label: "Writing", key: "articles", match: (p) => p.startsWith("/articles") },
    { href: "/experience", label: "Experience", key: "experience", match: (p) => p === "/experience" },
    { href: "/contact", label: "Contact", key: "contact", match: (p) => p === "/contact" },
];

/** SiteHeader: wordmark, plain page names, theme toggle over a 3px rule. Static, never sticky. */
const Navbar: React.FC = () => {
    const { asPath } = useRouter();
    const path = asPath.split(/[?#]/)[0];

    return (
        <header className="border-b-3 border-line">
            <div className="fw-header mx-auto max-w-page !border-b-0">
                <Link href="/" className="fw-wordmark whitespace-nowrap uppercase">
                    {userData.name}
                </Link>
                <nav className="fw-nav" aria-label="Main">
                    {NAV.map(({ href, label, key, match }) => (
                        <Link
                            key={key}
                            href={href}
                            aria-current={match(path) ? "page" : undefined}
                            onClick={() => event("nav_click", { destination: key })}
                        >
                            {label}
                        </Link>
                    ))}
                    <a
                        href="https://portfolio.wahlflorian.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fw-out"
                        onClick={() => event("nav_click", { destination: "photography" })}
                    >
                        Photography
                    </a>
                </nav>
                <ThemeToggle />
            </div>
        </header>
    );
};

export default Navbar;
