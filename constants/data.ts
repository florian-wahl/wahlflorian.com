interface Article {
    title: string;
    link: string;
    imgUrl: string;
    date?: string; // Format: "YYYY-MM-DD" or "YYYY-MM" for sorting
}

interface ConferenceTalk {
    title: string;
    venue: string;
    date: string; // Format: "YYYY-MM-DD" or "YYYY-MM" for sorting
}

interface Experience {
    title: string;
    company: string;
    startDate: string; // Format: "YYYY-MM" or "YYYY-MM-DD"
    endDate?: string | null; // Format: "YYYY-MM" or "YYYY-MM-DD", null for current role
    /** Omit for employers that can't be linked — e.g. a company still in stealth. */
    companyLink?: string;
    /** Omit while a role is too new to describe. The entry renders without a body. */
    desc?: string;
}

interface SocialLinks {
    instagram: string;
    twitter: string;
    linkedin: string;
    bluesky: string;
    github: string;
}

interface UpcomingEngagement {
    title: string;
    description?: string;
    date: string; // ISO date for sorting/display (e.g. "YYYY-MM-DD" or "YYYY-MM")
    conference: string;
    location?: string;
    link?: string;
}

interface UserData {
    name: string;
    designation: string;
    bio: string;
    avatarUrl: string;
    email: string;
    address: string;
    articles: Article[];
    conferenceTalks: ConferenceTalk[];
    experience: Experience[];
    resumeUrl: string;
    socialLinks: SocialLinks;
    rainbowContent: string[];
    upcomingEngagements: UpcomingEngagement[];
}

const userData: UserData = {
    name: "Florian Wahl",
    designation: "Product Leader",
    // Written to the florian-writing-style guide: no em dashes, short sentences,
    // concise. Opening sentence kept from the original bio at Florian's request.
    bio: "Engineer by trade and fintech geek by passion, I build product organizations grounded in trust, customer obsession, and continuous learning. I've spent a decade in fintech: five years in consulting with banks on digital transformation and open banking, then over four years at Akoya. There I owned product strategy and commercialization, and helped grow the data access network from nothing to billions of requests per month and seven figures in revenue. I'm now back to my entrepreneurial roots at an early-stage AI startup, exploring what product leadership means across AI and fintech today. I speak and write about the fintech and product space.",
    avatarUrl: "/headshot.webp",
    email: "florian.wahl.31@gmail.com",
    address: "New York, NY",
    articles: [
        {
            title: "Account number tokenization: The next phase of consumer protection",
            link: "https://akoya.com/blog/account-number-tokenization-the-next-phase-of-consumer-protection",
            imgUrl: "https://akoya.com/hubfs/Blog%20posts%20-%20SVGs/Account%20number%20tokenization_%20The%20next%20phase%20of%20consumer%20protection%20-%20Blog%20post.svg",
            date: "2023-11-21",
        },
        {
            title: "The Expansion of Account Ownership Validation Methods",
            link: "https://akoya.com/blog/account-ownership-validation-methods",
            imgUrl: "https://akoya.com/hubfs/Blog%20posts%20-%20SVGs/The%20expansion%20of%20account%20ownership%20validation%20methods%20-%20Blog%20post.svg",
            date: "2023-09-19",
        },
        {
            title: "Instant account verification with Akoya",
            link: "https://akoya.com/blog/account-verification",
            imgUrl: "https://akoya.com/hubfs/Blog%20posts%20-%20SVGs/Blog_Instant%20account%20verification%20with%20Akoya.svg",
            date: "2023-08-09",
        },
        {
            title: "The future of payments is instant",
            link: "https://akoya.com/blog/futureofpaymentswhitepaper",
            imgUrl: "https://akoya.com/hubfs/Blog%20Library-May-05-2023-06-48-40-2286-PM.png",
            date: "2023-05-01",
        },
        {
            title: "A consumer-first approach to account linking",
            link: "https://akoya.com/blog/account-linking",
            imgUrl: "https://akoya.com/hubfs/Blog%20posts%20-%20SVGs/Blog_A%20consumer-first%20approach%20to%20account%20linking.svg",
            date: "2023-03-01",
        },
        {
            title: "Reduce fraud risk with tokenized account numbers",
            link: "https://akoya.com/blog/reduce-fraud-risk-with-tokenized-account-numbers",
            imgUrl: "https://akoya.com/hubfs/MicrosoftTeams-image%20%2831%29.png",
            date: "2022-05-02",
        },
    ],
    conferenceTalks: [
        {
            title: "Beyond APIs: The Strategic Value of Data Out in Open Finance",
            venue: "Nacha Payments 2026",
            date: "2026-04",
        },
        {
            title: "How DDA Tokenization Protects FIs and Empowers Consumers in the Era of Open Banking",
            venue: "Nacha Payments 2026",
            date: "2026-04",
        },
        {
            title: "Can data aggregators power the next wave of smarter credit?",
            venue: "Fintech Meetup",
            date: "2026-04",
        },
        {
            title: "Open Banking in the US: Navigating Compliance Under the CFPB's 1033 Rule",
            venue: "OpenFinity EXPO",
            date: "2024-11",
        },
        {
            title: "Industry Collaboration on DDA Payment Tokens",
            venue: "Nacha's Smarter Faster Payments 2024",
            date: "2024-05",
        },
        {
            title: "Driving Adoption of Open Finance in the Commercial Banking sector",
            venue: "FDX Global Summit",
            date: "2024-03",
        },
        {
            title: "Revolutionizing Payments: Improving Consumer Adoption of A2A",
            venue: "Link Money's Payments Innovation Summit",
            date: "2023-09",
        },
        {
            title: "Taking Faster Payments to the Bank - or CU",
            venue: "Glen Sarvady's BIGcast (Podcast)",
            date: "2023-05",
        },
        {
            title: "Pay by Bank Powered by Real-Time Payments",
            venue: "Nacha's Smarter Faster Payments 2023",
            date: "2023-04",
        },
        {
            title: "Industry Collaboration on DDA Payment Tokens in Support of a Safer Data Sharing & Payments Ecosystem",
            venue: "Financial Data Exchange Global Summit",
            date: "2023-04",
        },
    ],
    upcomingEngagements: [],
    experience: [
        {
            title: "Co-Founder",
            company: "Early-stage AI startup",
            startDate: "2026-09",
            endDate: null, // Current role
            // No companyLink: the company is in stealth.
            desc: "Building the workforce management system for AI agents.",
        },
        {
            title: "Head of Product",
            company: "Second Foundation",
            startDate: "2026-06",
            endDate: "2026-08",
            desc: "Building a new kind of agentic intelligence platform, powering fundamental research for institutional investors.",
        },
        {
            title: "Head of Product Strategy",
            company: "Akoya",
            startDate: "2022-11",
            endDate: "2026-06",
            companyLink: "https://akoya.com",
            desc: "Led a team of product managers, hiring junior PMs and growing them into senior roles, while owning Akoya's multi-year strategy, pricing, and go-to-market. Drove a 0-to-1 product from concept to the company's first multi-million dollar client in under 18 months, directly supporting pipeline efforts that generated tens of millions in ARR.",
        },
        {
            title: "Product Manager",
            company: "Akoya",
            startDate: "2022-02",
            endDate: "2022-11",
            companyLink: "https://akoya.com",
            desc: "Led 30+ client interviews and market analysis to deliver an acceleration plan adopted by Akoya's leadership and board. Owned the strategy and execution of Akoya's tokenization product, and launched v2 of the core data access platform, expanding financial institution coverage and driving adoption.",
        },
        {
            title: "Business Strategy & Execution Manager",
            company: "Akoya",
            startDate: "2021-10",
            endDate: "2022-02",
            companyLink: "https://akoya.com",
            desc: "Established the foundation for Akoya's product discipline: standardizing pricing models, conducting market and competitive research, and gathering requirements that shaped the development of the company's core data access products.",
        },
        {
            title: "Global AWS Alliance Lead, Financial Services",
            company: "Capgemini",
            startDate: "2020-06",
            endDate: "2021-10",
            companyLink: "https://capgemini.com",
            desc: "Managed the global AWS-Capgemini Financial Services partnership across 90+ accounts and all major geographies, encompassing $400M+ in partner-influenced revenue.",
        },
        {
            title: "Manager",
            company: "Capgemini",
            startDate: "2020-03",
            endDate: "2020-06",
            companyLink: "https://capgemini.com",
            desc: "Led a 6-week technology and operations readiness assessment for a leading U.S. transaction bank, directing 23 senior experts, surfacing 50+ risks, and delivering an actionable remediation roadmap.",
        },
        {
            title: "Senior Consultant (and Previous Roles)",
            company: "Capgemini",
            startDate: "2017-08",
            endDate: "2020-03",
            companyLink: "https://capgemini.com",
            desc: "Led strategy and architecture for a shared open banking utility across 10 leading U.S. banks, aligning institutions on registration, consent management, token issuance, and API standards. Earlier roles covered digital transformation and fintech across banking and capital markets.",
        },
        {
            title: "Co-Founder",
            company: "HubRoad",
            startDate: "2016-09",
            endDate: "2017-12",
            companyLink: "https://www.linkedin.com/company/17894778/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BW11mJDKSQ7aX0v%2Fu3u16pg%3D%3D",
            desc: "Defined business plan, business model, and marketing strategy for the product introduction and the startup.",
        },
    ],
    resumeUrl: "/_florian-wahl-resume.pdf",
    socialLinks: {
        instagram: "https://www.instagram.com/florian.wahl",
        twitter: "https://twitter.com/flwahl",
        linkedin: "https://www.linkedin.com/in/wahlflorian/",
        bluesky: "https://bsky.app/profile/wahlflorian.com",
        github: "https://github.com/florian-wahl",
    },
    rainbowContent: [
        "Thought Leader.",
        "Product Manager.",
        "Strategist.",
        "Engineer.",
        "Photographer."
    ]
};

export default userData; 