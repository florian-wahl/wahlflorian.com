import React, { useMemo } from "react";
import Link from "next/link";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import { Section, SectionHeader, monthYear } from "./ds";

interface Item {
    title: string;
    type: "talk" | "article" | "essay";
    link?: string; // off-site
    slug?: string; // hosted post at /articles/[slug]
    venue?: string;
    date: string; // YYYY-MM or YYYY-MM-DD, for sorting
}

interface ThoughtLeadershipProps {
    /** Cap the list (home page). Use a multiple of 3 so the grid has no gaps. */
    limit?: number;
    hostedPosts?: { title: string; date: string; slug: string }[];
    /** `false` when the bio dialogue directly above already draws the dividing rule. */
    rule?: boolean;
}

// Chip colours: gold = TALK, cyan = ARTICLE (Tag README); teal = ESSAY, a site addition in globals.css.
const CHIP: Record<Item["type"], { label: string; className: string }> = {
    talk: { label: "Talk", className: "fw-chip" },
    article: { label: "Article", className: "fw-chip fw-chip--cyan" },
    essay: { label: "Essay", className: "fw-chip fw-chip--essay" },
};

const Card: React.FC<{ item: Item }> = ({ item }) => {
    const chip = CHIP[item.type];
    const body = (
        <>
            <span className="fw-card__meta">
                <span className={chip.className}>{chip.label}</span>
                <span>{monthYear(item.date)}</span>
            </span>
            <span className="fw-card__title">{item.title}</span>
            {item.link && <span className="fw-link fw-out mt-auto">{new URL(item.link).hostname.replace(/^www\./, "")}</span>}
            {item.slug && <span className="fw-link mt-auto">Read essay →</span>}
            {!item.link && !item.slug && item.venue && <span className="fw-meta mt-auto text-muted">{item.venue}</span>}
        </>
    );
    const track = () => event("thought_leadership_click", { title: item.title, type: item.type });

    if (item.slug) {
        return <Link href={`/articles/${item.slug}`} className="fw-card h-full" onClick={track}>{body}</Link>;
    }
    if (item.link) {
        return <a href={item.link} target="_blank" rel="noopener noreferrer" className="fw-card h-full" onClick={track}>{body}</a>;
    }
    return <div className="fw-card h-full">{body}</div>;
};

const ThoughtLeadership: React.FC<ThoughtLeadershipProps> = ({ limit, hostedPosts = [], rule = true }) => {
    const items = useMemo(() => {
        const all: Item[] = [
            ...userData.conferenceTalks.map((t) => ({ title: t.title, type: "talk" as const, venue: t.venue, date: t.date })),
            ...userData.articles.map((a) => ({ title: a.title, type: "article" as const, link: a.link, date: a.date || "2000-01" })),
            ...hostedPosts.map((p) => ({ title: p.title, type: "essay" as const, slug: p.slug, date: p.date || "2000-01" })),
        ];
        return all.sort((a, b) => b.date.localeCompare(a.date));
    }, [hostedPosts]);

    const shown = limit ? items.slice(0, limit) : items;

    return (
        <Section band rule={rule} labelledBy="writing-heading">
            <SectionHeader id="writing-heading" title="Writing & speaking" />
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
                {shown.map((item) => (
                    <li key={`${item.type}-${item.title}`}>
                        <Card item={item} />
                    </li>
                ))}
            </ul>
            <div className="mt-10">
                <Link
                    href="/articles"
                    className="fw-btn fw-btn--secondary"
                    onClick={() => event("cta_click", { label: "view_all_articles" })}
                >
                    All writing →
                </Link>
            </div>
        </Section>
    );
};

export default ThoughtLeadership;
