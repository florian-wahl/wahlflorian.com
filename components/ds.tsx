import React from "react";

/**
 * Layout helpers for the design system's page rhythm (DESIGN.md → Layout):
 * a 1280px column with 40px side padding (16px on phones), sections separated
 * by 56px of padding and a 3px rule or a full-width band.
 */

export const Section: React.FC<{
    children: React.ReactNode;
    band?: boolean;
    rule?: boolean;
    className?: string;
    labelledBy?: string;
}> = ({ children, band, rule = true, className = "", labelledBy }) => (
    <section
        aria-labelledby={labelledBy}
        className={`${band ? "bg-band" : ""} ${rule ? "border-t-3 border-line" : ""} ${className}`}
    >
        <div className="mx-auto max-w-page px-4 py-14 md:px-10">{children}</div>
    </section>
);

/** fw-section-head: a Jersey 10 title. Florian prefers no captions under page titles. */
export const SectionHeader: React.FC<{
    title: string;
    caption?: string;
    as?: "h1" | "h2";
    id?: string;
}> = ({ title, caption, as: Heading = "h2", id }) => (
    <div className="fw-section-head mb-10">
        <Heading id={id}>{title}</Heading>
        {caption && <p>{caption}</p>}
    </div>
);

/** Format "2024-11" or "2024-11-05" as "Nov 2024". */
export const monthYear = (dateStr: string): string => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const [year, month] = dateStr.split("-");
    const m = parseInt(month, 10) - 1;
    return m >= 0 && m < 12 ? `${months[m]} ${year}` : dateStr;
};
