import React from "react";
import ContainerBlock from "../components/ContainerBlock";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import type { NextPage } from "next";

/**
 * The commercial page.
 *
 * Deliberately short. Florian expects little inbound discovery, so this is a
 * page for someone who already knows who he is and wants to know whether a
 * conversation makes sense. It is not a funnel.
 *
 * Copy is written to the voice of the essays in posts/: first person, plain,
 * explanatory, no sales register.
 */

const AREAS: { title: string; body: string }[] = [
    {
        title: "Open banking and data access",
        body: "What 1033 actually requires, and what it costs to comply well rather than minimally. Consent, permissioning, API standards, and the gap between shipping an endpoint and running a data sharing program.",
    },
    {
        title: "Payments and tokenization",
        body: "Account tokenization, account verification, and pay by bank. I owned a tokenization product and spent a few years on the industry side of it (FDX, Nacha), so I know the build and the politics of getting a scheme adopted.",
    },
    {
        title: "Network businesses",
        body: "Businesses that only work if both sides show up: institutions on one side, fintechs on the other. Participant incentives, governance, standards, and the chicken and egg problem of the first two years.",
    },
    {
        title: "B2B product strategy",
        body: "Pricing and packaging, roadmap and prioritization. Also the product function itself: hiring product managers, growing them, and putting a discovery process in place that people actually follow.",
    },
];

const SHAPES: { title: string; body: string }[] = [
    {
        title: "A defined project",
        body: "A readiness review, a strategy, a market assessment. Scoped up front, with something concrete at the end.",
    },
    {
        title: "An ongoing retainer",
        body: "Regular calls, a second read on work in progress, and questions as they come up. Useful when the problem is continuous rather than a one off.",
    },
    {
        title: "Advisory board or equity advisor",
        body: "A longer horizon and a lighter touch, usually with a founding team.",
    },
];

const PixelList: React.FC<{ items: { title: string; body: string }[] }> = ({ items }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map(({ title, body }) => (
            <article key={title} className="pixel-card bg-gray-50 dark:bg-gray-900 p-6">
                <h3 className="text-black dark:text-white font-bold text-lg font-mono mb-3">
                    {title.toUpperCase()}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 font-mono text-sm sm:text-base leading-relaxed">
                    {body}
                </p>
            </article>
        ))}
    </div>
);

const SubHeading: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
    <h2 id={id} className="text-2xl md:text-4xl font-bold text-black dark:text-white mb-10 pixel-text">
        {children}
    </h2>
);

const Advisory: NextPage = () => (
    <ContainerBlock
        customMeta={{
            title: "Advisory - Florian Wahl",
            description:
                "Florian Wahl advises banks, credit unions, fintechs, and investors on open banking, data access, payments, and B2B product strategy.",
        }}
    >
        <section className="bg-white dark:bg-[#0a0a0a] py-20 transition-colors duration-300">
            <div className="max-w-6xl mx-auto px-4">
                <div className="mb-16">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-4 pixel-text">
                        ADVISORY
                    </h1>
                    <p className="text-xl text-gray-700 dark:text-gray-300 font-mono">
                        Working together
                    </p>
                </div>

                <div className="max-w-3xl text-base md:text-lg font-mono text-gray-600 dark:text-gray-400 space-y-5 mb-20">
                    <p>
                        I spent over four years at Akoya, where I owned product strategy and
                        commercialization and helped grow the data access network from nothing to
                        billions of requests per month and seven figures in revenue. Before that, five
                        years in consulting with banks on open banking and digital transformation.
                    </p>
                    <p>
                        I take on a small amount of advisory work. If you&apos;re working on something
                        here and want a second opinion, send me a note.
                    </p>
                </div>

                <section aria-labelledby="areas-heading" className="mb-20">
                    <SubHeading id="areas-heading">WHAT I HELP WITH</SubHeading>
                    <PixelList items={AREAS} />
                    <p className="mt-8 max-w-3xl font-mono text-gray-600 dark:text-gray-400">
                        Most of my work has been with banks, credit unions, fintechs, and data aggregators.
                    </p>
                </section>

                <section aria-labelledby="shapes-heading" className="mb-20">
                    <SubHeading id="shapes-heading">HOW IT WORKS</SubHeading>
                    <PixelList items={SHAPES} />
                </section>

                <section aria-labelledby="contact-heading">
                    <div className="pixel-card bg-gray-50 dark:bg-gray-900 p-8 md:p-12">
                        <h2 id="contact-heading" className="text-black dark:text-white font-bold text-2xl md:text-3xl font-mono mb-4">
                            GETTING IN TOUCH
                        </h2>
                        <p className="text-gray-700 dark:text-gray-300 font-mono text-base mb-8 max-w-2xl">
                            Email is the fastest way to reach me. A sentence or two about what you are working
                            on is plenty to start.
                        </p>
                        <a
                            href={`mailto:${userData.email}`}
                            className="inline-block px-6 py-3 bg-accent-400 text-black font-bold font-mono hover:bg-accent-300 transition-colors pixel-button whitespace-nowrap"
                            onClick={() => event("cta_click", { label: "advisory_email" })}
                        >
                            START A CONVERSATION →
                        </a>
                    </div>
                </section>
            </div>
        </section>
    </ContainerBlock>
);

export default Advisory;
