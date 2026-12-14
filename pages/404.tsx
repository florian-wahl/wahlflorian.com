import React, { useEffect } from "react";
import Link from "next/link";
import ContainerBlock from "../components/ContainerBlock";
import { event } from "../utils/analytics";

/** EmptyState: sleepy Bit, a ruby label, GAME OVER, one sentence, one way out. */
const NotFound: React.FC = () => {
    useEffect(() => {
        event("page_404", { path: window.location.pathname });
    }, []);

    return (
        <ContainerBlock
            customMeta={{
                title: "404 – Page Not Found | Florian Wahl",
                description: "This page doesn't exist.",
                type: "website",
            }}
        >
            <section className="mx-auto flex max-w-page flex-wrap items-center gap-8 px-4 py-20 md:px-10 md:py-28">
                <img
                    className="fw-mascot"
                    src="/mascot/bit-sleepy.svg"
                    width={192}
                    height={168}
                    alt="Bit the bulldog, asleep"
                />
                <div className="flex max-w-[460px] flex-col gap-4">
                    <span className="fw-label fw-label--ruby">Error 404</span>
                    <h1 className="m-0 font-display text-[56px] font-normal leading-[0.9] md:text-[72px]">GAME OVER</h1>
                    <p className="fw-body m-0 text-muted">
                        This page isn&apos;t here. Bit fell asleep looking for it.
                    </p>
                    <Link
                        href="/"
                        className="fw-btn self-start"
                        onClick={() => event("404_navigation", { label: "go_home" })}
                    >
                        ▶ Continue
                    </Link>
                </div>
            </section>
        </ContainerBlock>
    );
};

export default NotFound;
