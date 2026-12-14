import React from "react";
import userData from "../constants/data";
import { MailIcon, LocationIcon } from "./PixelIcons";
import SocialLinks from "./SocialLinks";
import { event } from "../utils/analytics";
import { Section, SectionHeader } from "./ds";

/** Contact: the window speaks, the actions sit beside it. */
const Contact: React.FC = () => (
    <Section rule={false} labelledBy="contact-heading">
        <SectionHeader id="contact-heading" as="h1" title="Contact" caption="Start a conversation" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="fw-window flex flex-col gap-3 self-start">
                <span className="fw-window__speaker">{userData.name.split(" ")[0]}</span>
                <p className="fw-window__text">
                    Ready to collaborate? Send me a message and I&apos;ll get back to you.{" "}
                    <span className="fw-window__next" aria-hidden="true">▼</span>
                </p>
            </div>

            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                    <span className="fw-label">Direct</span>
                    <a
                        href={`mailto:${userData.email}`}
                        className="fw-link inline-flex items-center gap-3 break-all"
                        onClick={() => event("contact_click", { method: "email" })}
                    >
                        <MailIcon size={24} className="flex-none" />
                        {userData.email}
                    </a>
                    <span className="fw-meta inline-flex items-center gap-3 text-muted">
                        <LocationIcon size={24} className="flex-none" />
                        {userData.address}
                    </span>
                </div>

                <div className="flex flex-col gap-3">
                    <span className="fw-label">Elsewhere</span>
                    <SocialLinks iconSize={32} />
                </div>

                <div className="flex flex-wrap gap-4">
                    <a
                        href={userData.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fw-btn fw-out"
                        onClick={() => event("resume_click", {})}
                    >
                        Résumé
                    </a>
                    <a
                        href="https://portfolio.wahlflorian.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fw-btn fw-btn--secondary fw-out"
                        onClick={() => event("portfolio_click", {})}
                    >
                        Photography
                    </a>
                </div>
            </div>
        </div>
    </Section>
);

export default Contact;
