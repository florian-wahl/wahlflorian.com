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

const PHOTOGRAPHY = "https://portfolio.wahlflorian.com/";

const NavLinks: React.FC<{ path: string }> = ({ path }) => (
    <>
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
            href={PHOTOGRAPHY}
            target="_blank"
            rel="noopener noreferrer"
            className="fw-out"
            onClick={() => event("nav_click", { destination: "photography" })}
        >
            Photography
        </a>
    </>
);

/**
 * SiteHeader: wordmark, plain page names, theme toggle over a 3px rule. Static, never sticky.
 * Below 1024px the links don't fit on one row, so they fold into a MENU disclosure
 * that opens a panel under the bar (it pushes the page down; no overlay).
 */
const Navbar: React.FC = () => {
    const { asPath } = useRouter();
    const path = asPath.split(/[?#]/)[0];
    const [open, setOpen] = useState(false);

    useEffect(() => setOpen(false), [asPath]);

    return (
        <header className="border-b-3 border-line">
            <div className="fw-header mx-auto max-w-page !flex-nowrap !border-b-0">
                <Link href="/" className="fw-wordmark whitespace-nowrap uppercase">
                    {userData.name}
                </Link>
                <nav className="fw-nav !hidden lg:!flex" aria-label="Main">
                    <NavLinks path={path} />
                </nav>
                <div className="hidden lg:block">
                    <ThemeToggle />
                </div>
                <button
                    type="button"
                    className="site-menu-btn ml-auto lg:hidden"
                    aria-expanded={open}
                    aria-controls="site-menu"
                    onClick={() => setOpen((o) => !o)}
                >
                    {open ? "Close ▲" : "Menu ▼"}
                </button>
            </div>

            <div id="site-menu" hidden={!open} className="border-t-3 border-line lg:!hidden">
                <nav className="site-menu mx-auto max-w-page" aria-label="Main">
                    <NavLinks path={path} />
                </nav>
                <div className="mx-auto flex max-w-page items-center justify-between px-4 pb-5 md:px-10">
                    <span className="fw-meta text-muted">THEME</span>
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
};

export default Navbar;
