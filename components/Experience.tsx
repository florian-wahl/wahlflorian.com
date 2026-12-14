import React from "react";
import Link from "next/link";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import { Section, SectionHeader, monthYear } from "./ds";

interface ExperienceProps {
    /** `h1` on /experience, `h2` when embedded on the home page. */
    as?: "h1" | "h2";
    /** `compact` drops the descriptions and links through to /experience. */
    variant?: "full" | "compact";
}

const dateRange = (start: string, end?: string | null) =>
    `${monthYear(start)} – ${end ? monthYear(end) : "Current"}`;

/** Experience as fw-timeline-row entries: company and dates left, title and description right. */
const Experience: React.FC<ExperienceProps> = ({ as = "h2", variant = "full" }) => {
    const compact = variant === "compact";

    return (
        <Section labelledBy="experience-heading">
            <SectionHeader id="experience-heading" as={as} title="Experience" caption="Career timeline" />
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
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h3 className="fw-timeline-row__title m-0 font-normal">{exp.title}</h3>
                            {!compact && exp.desc && <p className="fw-timeline-row__desc m-0">{exp.desc}</p>}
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
    );
};

export default Experience;
