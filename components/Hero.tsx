import React, { useEffect, useState } from "react";
import Link from "next/link";
import userData from "../constants/data";
import { event } from "../utils/analytics";

/**
 * Home hero: designation label, the fw-hero name (typed in, with the blinking
 * `_` cursor), identity tags, the two actions, and a dialogue window with the
 * headshot portrait as the aside.
 */
const Hero: React.FC = () => {
    const [firstName, lastName] = userData.name.toUpperCase().split(" ");
    const fullName = `${firstName} ${lastName}`;
    const [typed, setTyped] = useState(fullName);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let i = 0;
        setTyped("");
        const id = window.setInterval(() => {
            i += 1;
            setTyped(fullName.slice(0, i));
            if (i >= fullName.length) window.clearInterval(id);
        }, 80);
        return () => window.clearInterval(id);
    }, [fullName]);

    const typedFirst = typed.slice(0, firstName.length);
    const typedLast = typed.length > firstName.length ? typed.slice(firstName.length + 1) : "";
    const typing = typed.length < fullName.length;
    const cursor = <span className="fw-cursor" aria-hidden="true">_</span>;

    // Ghost text reserves each line's final width so typing causes no layout shift.
    const line = (ghost: string, shown: string, withCursor: boolean) => (
        <span className="relative block">
            <span className="invisible" aria-hidden="true">{ghost}</span>
            <span className="absolute inset-0" aria-hidden="true">
                {shown}
                {withCursor && cursor}
            </span>
        </span>
    );

    return (
        <section>
            <div className="mx-auto max-w-page px-4 pb-10 pt-16 md:px-10">
                <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-col gap-7">
                        <span className="fw-label">{userData.designation}</span>

                        <h1 className="m-0 font-display text-[72px] font-normal leading-[0.82] tracking-[1px] sm:text-[112px] xl:text-[150px]">
                            <span className="sr-only">{userData.name}</span>
                            {line(firstName, typedFirst, typing && typed.length <= firstName.length)}
                            {line(lastName, typedLast, typed.length > firstName.length || !typing)}
                        </h1>

                        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                            {userData.rainbowContent.map((tag) => (
                                <li key={tag} className="fw-tag">{tag}</li>
                            ))}
                        </ul>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/advisory"
                                className="fw-btn"
                                onClick={() => event("cta_click", { label: "home_advisory" })}
                            >
                                ▶ Start a conversation
                            </Link>
                            <Link
                                href="/experience"
                                className="fw-btn fw-btn--secondary"
                                onClick={() => event("cta_click", { label: "view_experience" })}
                            >
                                View experience →
                            </Link>
                        </div>
                    </div>

                    <div className="fw-window flex w-full max-w-[300px] flex-none flex-col items-center gap-4 self-start lg:w-[calc(25%+46px)] lg:max-w-none lg:self-center">
                        <img
                            src={userData.avatarUrl}
                            alt={`${userData.name}, ${userData.designation}`}
                            width={400}
                            height={400}
                            // React 18 only passes the lowercase attribute through to the DOM.
                            {...{ fetchpriority: "high" }}
                            className="aspect-square h-auto w-full border-2 border-window-ink object-cover"
                        />
                        <p className="fw-window__text whitespace-nowrap">
                            {userData.address}{" "}
                            <span className="fw-window__next" aria-hidden="true">▼</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
