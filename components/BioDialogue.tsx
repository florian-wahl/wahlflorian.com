import React, { useMemo, useState } from "react";
import userData from "../constants/data";
import { event } from "../utils/analytics";

/** Split the bio into sentences, one dialogue page each. */
const toLines = (bio: string) => (bio.match(/[^.!?]+[.!?]+/g) ?? [bio]).map((s) => s.trim());

interface BioDialogueProps {
    /** Ground of the section below, which the box straddles into: `band` or plain `bg`. */
    below?: "band" | "bg";
}

/**
 * The bio as a JRPG text box at the bottom of the hero: full content width,
 * straddling the 3px rule into the next section like a game's dialogue box at
 * the bottom of the screen. Bit sits in a blinking avatar card on the left;
 * one sentence at a time, "Next ▶" to page through.
 *
 * The straddle is painted, not positioned: this block's background is the hero
 * ground on its top half, the rule at the midpoint, and the next section's
 * ground below, so it holds at any box height. The next section must skip its
 * own top rule (see pages/index.tsx).
 *
 * Every sentence is rendered into the same grid cell and all but the current
 * one are hidden, so the box is always as tall as the longest sentence and
 * never jumps while paging, at any width. Screen readers get the current line
 * through a live region.
 */
const BioDialogue: React.FC<BioDialogueProps> = ({ below = "band" }) => {
    const lines = useMemo(() => toLines(userData.bio), []);
    const [i, setI] = useState(0);
    const last = i === lines.length - 1;

    const next = () => {
        event("bio_dialogue", { action: last ? "restart" : "next", line: i + 1 });
        setI(last ? 0 : i + 1);
    };
    const back = () => setI(Math.max(0, i - 1));

    return (
        <section aria-labelledby="about-heading" className={`bio-straddle bio-straddle--${below}`}>
            <h2 id="about-heading" className="sr-only">About</h2>
            <div className="mx-auto max-w-page px-4 md:px-10">
                <div className="fw-window flex flex-col gap-3">
                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5">
                        <div className="bit-avatar">
                            <img className="fw-mascot" src="/mascot/bit.svg" width={96} height={84} alt="Bit the bulldog" />
                            <img className="fw-mascot bit-blink" src="/mascot/bit-sleepy.svg" width={96} height={84} alt="" aria-hidden="true" />
                        </div>
                        <div className="grid w-full max-w-[880px] flex-1">
                            {lines.map((line, idx) => (
                                <p
                                    key={line}
                                    className="fw-window__text [grid-area:1/1] md:text-[26px] md:leading-[1.15]"
                                    aria-hidden={idx !== i}
                                    style={{ visibility: idx === i ? "visible" : "hidden" }}
                                >
                                    {line}
                                </p>
                            ))}
                        </div>
                    </div>
                    <p className="sr-only" aria-live="polite">
                        {lines[i]}
                    </p>
                    <div className="flex items-center justify-between border-t-2 border-window-rule pt-2">
                        <button type="button" className="bio-pager" onClick={back} disabled={i === 0}>
                            ◀ Back
                        </button>
                        <span className="font-hud text-[20px] text-window-rule">
                            {i + 1} / {lines.length}
                        </span>
                        <button type="button" className="bio-pager" onClick={next}>
                            {last ? "Again" : "Next"} <span className="fw-window__next" aria-hidden="true">▶</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BioDialogue;
