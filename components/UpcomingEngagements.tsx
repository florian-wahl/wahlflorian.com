import React, { useMemo } from "react";
import userData from "../constants/data";
import { event } from "../utils/analytics";
import { Section, SectionHeader } from "./ds";

// "2025-06-15" -> "Jun 15, 2025", "2025-06" -> "Jun 2025"
const formatUpcomingDate = (dateStr: string): string => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const [year, month, day] = dateStr.split("-");
    const m = parseInt(month, 10) - 1;
    if (!(m >= 0 && m < 12)) return dateStr;
    const d = parseInt(day, 10);
    return isNaN(d) ? `${months[m]} ${year}` : `${months[m]} ${d}, ${year}`;
};

/** `rule={false}` when the bio dialogue directly above already draws the dividing rule. */
const UpcomingEngagements: React.FC<{ rule?: boolean }> = ({ rule = true }) => {
    const engagements = useMemo(
        () => [...(userData.upcomingEngagements ?? [])].sort((a, b) => a.date.localeCompare(b.date)),
        []
    );

    if (engagements.length === 0) return null;

    return (
        <Section rule={rule} labelledBy="upcoming-heading">
            <SectionHeader id="upcoming-heading" title="Upcoming" />
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
                {engagements.map((item) => (
                    <li key={`${item.date}-${item.title}`} className="fw-card h-full">
                        <span className="fw-card__meta">
                            <span className="fw-chip">Talk</span>
                            <span>{formatUpcomingDate(item.date)}</span>
                        </span>
                        <span className="fw-card__title">{item.title}</span>
                        {item.description && <p className="fw-small m-0 text-muted">{item.description}</p>}
                        <span className="fw-meta text-muted">
                            {item.location ? `${item.conference} · ${item.location}` : item.conference}
                        </span>
                        {item.link && (
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="fw-link fw-out mt-auto"
                                aria-label={`Session details for ${item.title}`}
                                onClick={() => event("upcoming_engagement_click", { title: item.title, link: item.link ?? "" })}
                            >
                                Session details
                            </a>
                        )}
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default UpcomingEngagements;
