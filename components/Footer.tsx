import React from "react";
import userData from "../constants/data";
import SocialLinks from "./SocialLinks";

/** fw-footer: copyright on the left, socials and the one small game line on the right. */
const Footer: React.FC = () => (
    <footer className="border-t-3 border-line">
        <div className="fw-footer mx-auto max-w-page items-center !border-t-0">
            <span>
                © {new Date().getFullYear()} {userData.name.toUpperCase()}. ALL RIGHTS RESERVED.
            </span>
            <div className="flex flex-wrap items-center gap-6">
                <SocialLinks />
                <span>GAME SAVED ✓</span>
            </div>
        </div>
    </footer>
);

export default Footer;
