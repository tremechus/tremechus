// The Accomplishments bookshelf. Each shelf is a row of books; each book is
// one accomplishment. Shelves and books appear in the order listed here.
//
// To add a book, copy this into a shelf's `books` list and fill it in:
//
//     {
//         spine: 'Short title',       // printed on the spine; aim for under ~18 characters
//         title: 'Full title',        // shown on the open book
//         kind: 'hand',               // 'hand', 'ai' or 'arc': see bookKinds below
//         size: 2,                    // optional, 1 to 3: spine thickness (default 2)
//         problem: 'What was at stake.',
//         built: 'What I built and how.',
//         result: 'The outcome, with numbers where possible.',
//         ai: 'Optional: how AI was part of it.',
//         tags: ['Optional', 'Tags'],
//     },
//
// To add a shelf, copy this into `shelves`:
//
//     { label: 'Company · 2020 – 2022', books: [ ...books... ] },
//
// Only `spine` and `title` are required. Leave out anything you don't have;
// empty sections are not shown. Spines grow taller to fit long titles.
//
// `npm run check` (also run by every build) catches typos and missing fields.
// During `npm run dev` the same problems appear in the browser console.

// The three kinds of book: spine colour, legend text and the label on the open book.
export const bookKinds = {
    hand: { legend: 'built by hand', label: 'Built by hand' },
    arc: { legend: 'both', label: 'Built by hand · amplified with AI' },
    ai: { legend: 'AI-amplified', label: 'AI-amplified' },
};

export const shelves = [
    {
        label: 'Reflex · 2022 – present',
        books: [
            {
                spine: '0 → 500k users',
                title: 'Pre-launch to 500k users',
                kind: 'hand',
                size: 3,
                problem:
                    'Joined an angel-stage startup as the first engineering hire, with no platform, no team and no process.',
                built:
                    'Built the engineering function from the ground up: hired and led a lean team of six, ' +
                    'set the architecture, and wrote much of the code myself.',
                result: 'Scaled the platform from pre-launch to 500k users.',
                tags: ['Leadership', 'Hiring', 'Architecture'],
            },
            {
                spine: '10x+ queue',
                title: 'Scheduled messaging, then 10x+ throughput',
                kind: 'arc',
                size: 3,
                problem:
                    'The product needed messages sent at the right time, to the right people, across several channels.',
                built:
                    'Designed and built a scheduled message queue with flexible, event-driven, multi-channel delivery.',
                result:
                    'More than an order of magnitude more throughput: from about 7k to over 100k messages a minute, ' +
                    'handling 20 million messages on a peak traffic day with room to expand. Load testing on a ' +
                    'production-equivalent environment reached 40x without finding the ceiling, and it scales ' +
                    'further horizontally.',
                ai:
                    'The tuning was done in collaboration with AI: I directed the work, ' +
                    'validated every change and kept the delivery guarantees intact.',
                tags: ['Event-driven', 'Queues', 'Performance'],
            },
            {
                spine: 'Payments core',
                title: 'Payments and core transaction systems',
                kind: 'hand',
                size: 2,
                problem: 'Money had to move correctly, securely and auditably from day one.',
                built:
                    'Designed, coded and shipped the transaction, payment processing, invoicing, worker benefits, ' +
                    'incentives and compliance subsystems end to end.',
                result: 'An event-driven payments core with secure third-party integrations.',
                tags: ['Payments', 'Django', 'PostgreSQL'],
            },
            {
                spine: '99.9% uptime',
                title: 'Cloud platform at 99.9% uptime',
                kind: 'hand',
                size: 2,
                problem: 'Rapid growth could not come at the cost of reliability or speed.',
                built:
                    'Architected a cloud-native platform on AWS: a Python/Django and PostgreSQL backend ' +
                    'with React and React Native frontends.',
                result: '99.9% uptime and P95 response times under 200ms through rapid growth.',
                tags: ['AWS', 'ECS', 'React Native'],
            },
            {
                spine: 'CI/CD from zero',
                title: 'CI/CD and DevSecOps from scratch',
                kind: 'hand',
                size: 1,
                problem: 'Shipping by hand does not scale with a growing team.',
                built: 'Built production CI/CD pipelines, containerized build environments and automated test suites.',
                result: 'Less deployment friction and enforced release quality.',
                tags: ['CI/CD', 'Docker', 'Testing'],
            },
            {
                spine: 'AI-native team',
                title: 'AI-accelerated engineering',
                kind: 'ai',
                size: 2,
                problem: 'AI tools promised speed; the question was how to get it without losing quality.',
                built:
                    'Drove adoption of AI-assisted development (Claude, Cursor, Copilot) across the development lifecycle, ' +
                    'with review standards to match.',
                result: 'Faster prototyping, test generation and feature delivery, with code quality held steady.',
                ai: 'Today I direct AI agents that write the code, and own the architecture, the review and the result.',
                tags: ['Claude', 'Cursor', 'Process'],
            },
        ],
    },
    {
        label: 'Mobiquity · 2011 – 2022',
        books: [
            {
                spine: 'Global teams',
                title: 'Engineering teams across two continents',
                kind: 'hand',
                size: 2,
                problem: 'Teams in the USA and India needed shared standards and a path to grow.',
                built:
                    'Managed 4 directors and 18 engineers; standardized code review, created career ladders ' +
                    'and set up architecture governance.',
                result: 'A consistent engineering practice across regions.',
                tags: ['Leadership', 'Governance'],
            },
            {
                spine: 'Eng analytics',
                title: 'Engineering analytics platform',
                kind: 'hand',
                size: 1,
                problem: 'Executives had no real-time view of repository health or delivery velocity.',
                built: 'Built an automated quality and project-health platform on AWS S3 and QuickSight.',
                result: 'Live visibility across 50+ engineers.',
                tags: ['AWS', 'Analytics'],
            },
            {
                spine: 'Enterprise discovery',
                title: 'Solution architecture for enterprise builds',
                kind: 'hand',
                size: 1,
                problem: 'Enterprise clients needed a clear plan before a line of code was written.',
                built: 'Led technical discovery and architecture for 6+ client product builds.',
                result: 'Defined requirements, stacks, API contracts and delivery plans.',
                tags: ['Architecture', 'Consulting'],
            },
            {
                spine: 'Android platforms',
                title: 'Android platforms for high-traffic brands',
                kind: 'hand',
                size: 3,
                problem: 'Major brands needed native apps that held up under heavy traffic.',
                built:
                    'Architected native Android apps for clients including the New York Post and Weight Watchers, ' +
                    'and set company-wide standards for architecture, performance and security.',
                result: 'Multiple MobStar excellence awards.',
                tags: ['Android', 'Java', 'Mobile'],
            },
        ],
    },
    {
        label: 'Earlier · 1998 – 2011',
        books: [
            {
                spine: 'VIN scanner',
                title: 'A native VIN scanner, from scratch',
                kind: 'hand',
                size: 2,
                problem: 'Dealers needed to scan vehicle IDs on mobile, before commercial frameworks existed.',
                built: 'Wrote a high-performance native VIN scanner with a custom Code 39 barcode decoding algorithm.',
                result: 'Part of a cross-platform mobile layer for enterprise web apps.',
                tags: ['Mobile', 'Algorithms'],
            },
        ],
    },
];
