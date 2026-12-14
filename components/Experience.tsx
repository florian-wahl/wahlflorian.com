import React from "react";
import Link from "next/link";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import { Section, SectionHeader, monthYear } from "./ds";

interface ExperienceProps {
    /** `h1` on /experience, `h2` when embedded on the home page. */
    as?: "h1" | "h2";
    /** `compact` drops bullets, education and certifications, and links through to /experience. */
    variant?: "full" | "compact";
}

const dateRange = (start: string, end?: string | null) =>
    `${monthYear(start)} – ${end ? monthYear(end) : "Current"}`;

/**
 * Render a résumé bullet. The data keeps the résumé's **bold** marks, but the
 * site shows them as plain text (too much contrast on the web); only a leading
 * run-in label like "**Open Banking Utility**: …" stays bold.
 */
const Rich: React.FC<{ text: string }> = ({ text }) => {
    const label = text.match(/^\*\*([^*]+)\*\*:/);
    const strip = (s: string) => s.replace(/\*\*/g, "");
    if (!label) return <>{strip(text)}</>;
    return (
        <>
            <strong className="font-bold text-ink">{label[1]}</strong>
            {strip(text.slice(label[0].length - 1))}
        </>
    );
};

/** Experience as fw-timeline-row entries: company, dates and location left; title and bullets right. */
const Experience: React.FC<ExperienceProps> = ({ as = "h2", variant = "full" }) => {
    const compact = variant === "compact";

    return (
        <>
            <Section labelledBy="experience-heading">
                <SectionHeader id="experience-heading" as={as} title="Experience" />
                <ol className="m-0 list-none p-0">
                    {userData.experience.map((exp) => (
                        <li key={`${exp.company}-${exp.title}-${exp.startDate}`} className="fw-timeline-row">
                            <div className="flex flex-col gap-1.5">
                                {exp.companyLink ? (
                                    <a
                                        href={exp.companyLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="fw-timeline-row__company fw-out"
                                        onClick={() => event("company_click", { company: exp.company })}
                                    >
                                        {exp.company}
                                    </a>
                                ) : (
                                    <span className="fw-timeline-row__company">{exp.company}</span>
                                )}
                                <span className="fw-timeline-row__dates">{dateRange(exp.startDate, exp.endDate)}</span>
                                {!compact && exp.location && (
                                    <span className="fw-timeline-row__dates">{exp.location}</span>
                                )}
                            </div>
                            <div className="flex flex-col gap-3">
                                <h3 className="fw-timeline-row__title m-0 font-normal">{exp.title}</h3>
                                {!compact && exp.bullets && (
                                    <ul className="fw-timeline-row__desc m-0 flex list-[square] flex-col gap-2 pl-5 marker:text-gold">
                                        {exp.bullets.map((b) => (
                                            <li key={b}>
                                                <Rich text={b} />
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
                {compact && (
                    <div className="mt-6">
                        <Link
                            href="/experience"
                            className="fw-btn fw-btn--secondary"
                            onClick={() => event("cta_click", { label: "full_experience" })}
                        >
                            Full experience →
                        </Link>
                    </div>
                )}
            </Section>

            {!compact && (
                <>
                    <Section band labelledBy="education-heading">
                        <SectionHeader id="education-heading" title="Education" />
                        <ol className="m-0 list-none p-0">
                            {userData.education.map((ed) => (
                                <li key={ed.school} className="fw-timeline-row">
                                    <div className="flex flex-col gap-1.5">
                                        <span className="fw-timeline-row__company">{ed.school}</span>
                                        <span className="fw-timeline-row__dates">{ed.location}</span>
                                    </div>
                                    <h3 className="fw-timeline-row__title m-0 font-normal">{ed.degree}</h3>
                                </li>
                            ))}
                        </ol>
                    </Section>

                    <Section labelledBy="certifications-heading">
                        <SectionHeader id="certifications-heading" title="Certifications" />
                        <ol className="m-0 list-none p-0">
                            {userData.certifications.map((c) => (
                                <li key={c.issuer} className="fw-timeline-row">
                                    <span className="fw-timeline-row__company">{c.issuer}</span>
                                    <ul className="m-0 flex list-none flex-col gap-2 p-0">
                                        {c.names.map((n) => (
                                            <li key={n} className="fw-timeline-row__title">{n}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </Section>
                </>
            )}
        </>
    );
};

export default Experience;
