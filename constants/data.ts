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
    location?: string;
    startDate: string; // Format: "YYYY-MM" or "YYYY-MM-DD"
    endDate?: string | null; // Format: "YYYY-MM" or "YYYY-MM-DD", null for current role
    /** Omit for employers that can't be linked. */
    companyLink?: string;
    /** Résumé bullets. Wrap a phrase in **double asterisks** to bold it. */
    bullets?: string[];
}

interface Education {
    school: string;
    location: string;
    degree: string;
}

interface Certification {
    issuer: string;
    names: string[];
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
    education: Education[];
    certifications: Certification[];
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
    // Source: the résumé (Dec 2026). Keep the two in step.
    experience: [
        {
            title: "Co-Founder",
            company: "TolemyAI",
            location: "New York, NY",
            startDate: "2026-09",
            endDate: null, // Current role
            bullets: [
                "Co-founded TolemyAI, building the **system of record for enterprise AI agents** across platforms",
                "Defined **vision, product strategy, and module roadmap**; built prototypes, now in talks with early design partners",
            ],
        },
        {
            title: "Head of Product",
            company: "Second Foundation",
            location: "New York, NY",
            startDate: "2026-06",
            endDate: "2026-08",
            bullets: [
                "Built and tested an **MVP of an agentic research platform** for institutional investors as part of the founding team, earning strong early client feedback",
            ],
        },
        {
            title: "Head of Product Strategy",
            company: "Akoya",
            location: "New York, NY & Boston, MA",
            startDate: "2022-11",
            endDate: "2026-06",
            companyLink: "https://akoya.com",
            bullets: [
                "Drove creation and adoption of a **multi-year product roadmap**, aligning executives and board on Akoya's strategy",
                "Validated **5+ strategic initiatives** from concept to MVP, taking one **0-to-1 product to Akoya's first multi-million dollar client in under 18 months** and supporting pipeline that generated **tens of millions in ARR**",
                "Built and led the **product management team** (3+ PMs and analysts) and its operating process, growing junior hires into senior roles and cutting analysis turnaround time by **30%**",
                "Built **commercial models** across all products, improving **financial predictability** and margin expansion",
                "Championed **AI adoption** across product and engineering (Claude rollout, training, new tools and techniques)",
            ],
        },
        {
            title: "Business Strategy & Execution Manager",
            company: "Akoya",
            location: "New York, NY & Boston, MA",
            startDate: "2021-10",
            endDate: "2022-11",
            companyLink: "https://akoya.com",
            bullets: [
                "Led **market analysis**, **30+ client interviews** to deliver acceleration plan adopted by Akoya leadership and board",
                "Owned strategy and execution of **tokenization product**, establishing it as a cornerstone offering",
                "Launched **v2 of Akoya's core data access products**, expanding coverage and boosting financial institution adoption",
                "Standardized **pricing models across 5+ products**, simplifying sales motions and aligning with market benchmarks",
            ],
        },
        {
            title: "Global AWS Alliance Lead | Financial Services",
            company: "Capgemini",
            location: "New York, NY",
            startDate: "2020-06",
            endDate: "2021-10",
            companyLink: "https://capgemini.com",
            bullets: [
                "Managed **global AWS partnership** across **90+ financial services accounts** (North America, Europe, Asia Pacific)",
                "Drove **go-to-market** and enablement for new cloud offerings, doubling bookings and sales pipeline **100%+ year-over-year**",
                "Partnered with senior executives to guide **alliance governance**, **reporting**, and **marketing** (social campaigns, thought leadership, webinars)",
            ],
        },
        {
            title: "Senior Consultant | Various Consulting Roles",
            company: "Capgemini",
            location: "New York, NY",
            startDate: "2017-08",
            endDate: "2020-06",
            companyLink: "https://capgemini.com",
            bullets: [
                "**Open Banking Utility**: Unified strategy and functional architecture across 10 leading U.S. banks to create a shared open banking utility, covering registration, onboarding, consent, token management, and API standards",
                "**Market Influence**: Translated PSD2 and European open banking lessons for U.S. adoption, shaping functional requirements and leading vendor selection for fintech onboarding platforms",
                "**Program Leadership**: Directed a readiness assessment for a top U.S. transaction bank, leading 23 senior experts, identifying 50+ risks, and delivering an actionable remediation roadmap",
                "**Innovation Projects**: Delivered blockchain proofs-of-concept for insurance and banking clients, authoring requirements, building MVPs, and managing cross-shore engineering teams",
            ],
        },
        {
            title: "Co-Founder",
            company: "HubRoad",
            location: "Chicago, IL",
            startDate: "2016-09",
            endDate: "2017-09",
            companyLink: "https://www.linkedin.com/company/17894778/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BW11mJDKSQ7aX0v%2Fu3u16pg%3D%3D",
            bullets: [
                "Founded startup recognized in **Chicago Innovation Challenge** (3rd place), **FAEA Startup Competition** (semi-finalist)",
                "Defined **business plan**, **marketing strategy**, and **product roadmap**, prioritizing features for MVP launch",
                "Collected feedback from **50+ students** to identify bugs, new features, driving iterative improvements to the MVP",
            ],
        },
    ],
    education: [
        { school: "INSA Lyon", location: "Lyon, France", degree: "Master of Industrial Engineering and Management" },
        {
            school: "Illinois Institute of Technology",
            location: "Chicago, IL",
            degree: "Master of Industrial Technology and Operations (Supply Chain Management)",
        },
    ],
    certifications: [
        { issuer: "AIPMM", names: ["Certified Digital Product Manager"] },
        { issuer: "Amazon Web Services", names: ["Certified Cloud Practitioner"] },
        { issuer: "Section", names: ["Certified Business Strategy", "Certified Product Strategy", "Certified Storytelling for Influence"] },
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