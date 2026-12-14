import React from "react";
import ContainerBlock from "../components/ContainerBlock";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import type { NextPage } from "next";
import { Section, SectionHeader } from "../components/ds";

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

const CardList: React.FC<{ items: { title: string; body: string }[] }> = ({ items }) => (
    <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
        {items.map(({ title, body }) => (
            <li key={title} className="fw-card h-full">
                <h3 className="fw-h3 m-0 uppercase">{title}</h3>
                <p className="fw-body m-0 text-muted">{body}</p>
            </li>
        ))}
    </ul>
);

const Advisory: NextPage = () => (
    <ContainerBlock
        customMeta={{
            title: "Advisory - Florian Wahl",
            description:
                "Florian Wahl advises banks, credit unions, fintechs, and investors on open banking, data access, payments, and B2B product strategy.",
        }}
    >
        <Section rule={false}>
            <SectionHeader as="h1" title="Advisory" caption="Working together" />
            <div className="fw-body-lg flex max-w-[68ch] flex-col gap-5">
                <p className="m-0">
                    I spent over four years at Akoya, where I owned product strategy and
                    commercialization and helped grow the data access network from nothing to
                    billions of requests per month and seven figures in revenue. Before that, five
                    years in consulting with banks on open banking and digital transformation.
                </p>
                <p className="m-0">
                    I take on a small amount of advisory work. If you&apos;re working on something
                    here and want a second opinion, send me a note.
                </p>
            </div>
        </Section>

        <Section band labelledBy="areas-heading">
            <SectionHeader id="areas-heading" title="What I help with" />
            <CardList items={AREAS} />
            <p className="fw-body mb-0 mt-8 max-w-[68ch] text-muted">
                Most of my work has been with banks, credit unions, fintechs, and data aggregators.
            </p>
        </Section>

        <Section labelledBy="shapes-heading">
            <SectionHeader id="shapes-heading" title="How it works" />
            <CardList items={SHAPES} />
        </Section>

        <Section labelledBy="contact-heading">
            <div className="fw-window flex max-w-[720px] flex-col gap-4">
                <h2 id="contact-heading" className="fw-window__speaker m-0 font-normal">Getting in touch</h2>
                <p className="fw-window__text">
                    Email is the fastest way to reach me. A sentence or two about what you are working
                    on is plenty to start. <span className="fw-window__next" aria-hidden="true">▼</span>
                </p>
            </div>
            <a
                href={`mailto:${userData.email}`}
                className="fw-btn mt-8"
                onClick={() => event("cta_click", { label: "advisory_email" })}
            >
                ▶ Start a conversation
            </a>
        </Section>
    </ContainerBlock>
);

export default Advisory;
