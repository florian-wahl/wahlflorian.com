import { Html, Head, Main, NextScript } from "next/document";

// The design system's four faces are hosted Google Fonts (see DESIGN.md).
const FONTS =
    "https://fonts.googleapis.com/css2?family=Jersey+10&family=Atkinson+Hyperlegible:wght@400;700&family=VT323&family=JetBrains+Mono:wght@400;700&display=swap";

export default function Document() {
    return (
        <Html lang="en" suppressHydrationWarning>
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link rel="stylesheet" href={FONTS} />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
