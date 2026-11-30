// Resolve source assets to Vite-managed URLs at build time.
const assets = import.meta.glob<string>(
    [
        './images/**/*.{png,jpg,jpeg,webp,svg}',
        './files/**/*.{png,jpg,jpeg,webp,svg}'
    ],
    {
        eager: true,
        query: '?url',
        import: 'default'
    }
);

function asset(path: string): string {
    const key = `./${path.replace(/^\/?src\//, '')}`;
    const url = assets[key];

    if (!url) {
        throw new Error(`Asset not found: ${path}`);
    }

    return url;
}

export const currentYear = new Date().getFullYear();


export const iconBucket = {
    'Bash': asset("src/images/icons/bash.webp"),
    'Astro': asset("src/images/icons/astro.svg"),
    'Bootstrap': asset("src/images/icons/bootstrap.svg"),
    'Git': asset("src/images/icons/git.svg"),
    'Docker': asset("src/images/icons/docker.svg"),
    'Cloud': asset("src/images/icons/cloud.svg"),
    'Linux': asset("src/images/icons/linux.svg"),
    'Wireshark': asset("src/images/icons/wireshark.png"),
    'XSS': asset("src/images/icons/xss.webp"),
    'Hacker': asset("src/images/icons/hacker.svg"),
    'Security': asset("src/images/icons/security.svg"),
    'Access': asset("src/images/icons/access.svg"),
    "API": asset("src/images/icons/api.svg"),
    "CSS": asset("src/images/icons/css.svg"),
    "Database": asset("src/images/icons/database.svg"),
    "Express": asset("src/images/icons/express.svg"),
    "Figma": asset("src/images/icons/figma.svg"),
    "Flask": asset("src/images/icons/flask.svg"),
    "HTML": asset("src/images/icons/html.svg"),
    "InDesign": asset("src/images/icons/indesign.svg"),
    "JavaScript": asset("src/images/icons/java-script.svg"),
    "Node": asset("src/images/icons/programing.svg"),
    "Photoshop": asset("src/images/icons/photoshop.svg"),
    "Python": asset("src/images/icons/python.svg"),
    
    "Azure": asset("src/images/icons/certs/azure.webp"),
    "A-plus": asset("src/images/icons/certs/a_plus.webp"),
    "Network-plus": asset("src/images/icons/certs/net_plus.png"),
    "Security-plus": asset("src/images/icons/certs/sec_plus.webp")
}


export const projects: Project[][] = [
	[
		{title: 'Portofolio Mockups', className: 'portfolio-mockups', year: 2026, image: asset('src/images/portfolio_design/about.webp'), modes: { 
            '1': [asset('src/images/portfolio_design/home.webp'), asset('src/images/portfolio_design/home_mobile.webp')],
            '2': [asset('src/images/portfolio_design/projects.webp'), asset('src/images/portfolio_design/projects_mobile.webp')],
            '3': [asset('src/images/portfolio_design/about.webp'), asset('src/images/portfolio_design/about_mobile.webp')],
            '4': [asset('src/images/portfolio_design/footer.webp'), asset('src/images/portfolio_design/footer_mobile.webp')]
        }, icons: [iconBucket.Figma, iconBucket.InDesign, iconBucket.Database], description: 'Using the industry-standard design tool Figma, I created mockups of my portfolio website. These mockups were used to plan the UI layout and design of the website before development began.'},
		{title: 'Wedding Itenerary', year: 2025, image: asset('src/images/design_projects/kp_wedding-planner2.webp'), modes: {
            '1': [asset('src/images/design_projects/kp_wedding-planner.webp')],
            '2': [asset('src/images/design_projects/kp_wedding-planner2.webp')]
        }, icons: [iconBucket.Photoshop, iconBucket.InDesign], description: "Using the industry-standard design tool Adobe InDesign, I created a wedding itinerary for a client's wedding event. The itinerary included a detailed schedule of events, as well as information about the wedding party and venue, while also incorporating appealing design elements to create a visually engaging and informative document to client's standards."},
		{title: 'Digital Business Card', year: 2024, image: asset('src/images/design_projects/biz-card.webp'), modes: {
            '1': [asset('src/images/design_projects/biz-card.webp')]
        }, icons: [iconBucket.HTML, iconBucket.Flask, iconBucket.Python], description: "Designed with the Python Flask framework, and a little help from HTML5 UP, this digital business card is an elegantly designed modern approach to sharing business and contact information. It features a clean and minimalist design, with a focus on usability and accessibility. It has an in-built, scannable QR code that allows users to quickly access the linked information, as well as active links to social media profiles and other relevant online resources."},
		{title: 'Party Flyer', year: 2024, image: asset('src/images/design_projects/kp_ps-flyer.webp'), modes: {
            '1': [asset('src/images/design_projects/kp_ps-flyer.webp')]
        } , icons: [iconBucket.InDesign, iconBucket.Photoshop], description: "Using the industry-standard design tool Adobe InDesign, I created a party flyer for a client's event (in an educational context). The flyer included all relevant information about the event, such as date, time, location, and theme, while also incorporating appealing design elements to create a visually engaging and informative document to client's standards."}
	],
	[
		{ title: 'DevCamper', year: 2026, image: asset('src/images/dev_projects/devcamper_sceenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/devcamper_sceenshot.webp')]
        } , icons: [iconBucket.Node, iconBucket.Express, iconBucket.Database], description: 'A modern-spec REST API for a coding bootcamp management backend. Built with Node.js, Express, and MongoDB, this API provides a seamless integration for database operations. I plan too build a front-end application to consume this API, but as of now this is perfect for universal use in any course hosting environment.'},
		{ title: 'KTC Website', year: 2025, image: asset('src/images/dev_projects/ktc_website_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/ktc_website_screenshot.webp')]
        } , icons: [iconBucket.HTML, iconBucket.CSS, iconBucket.JavaScript], description: 'A fully customized, responsive artist branding website developed with HTML, CSS, and JavaScript, applying UI/UX design principles to create intuitive navigation, visually engaging interfaces, and seamless cross-device experiences. Integrated interactive audio players, embedded videos, social media features, and e-commerce functionality to enhance user engagement and accessibility.'},
		{ title: 'Slither Game', year: 2024, image: asset('src/images/dev_projects/slithergame_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/slithergame_screenshot.webp')]
        } , icons: [iconBucket.Python, iconBucket.Flask, iconBucket.Database], description: 'A simple yet addictive replication of the famous game Slither.io, built using Python and the Tkinter library. The game features a user-friendly Graphical User Interface, smooth gameplay mechanics, and responsive controls, providing an enjoyable gaming experience for players of all ages. It also includes a scoring system and various levels of difficulty, allowing players to challenge themselves and improve their skills over time.'},
		{ title: 'Top Movies', year: 2024, image: asset('src/images/dev_projects/top-movies_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/top-movies_screenshot.webp')]
        } , icons: [iconBucket.Python, iconBucket.HTML, iconBucket.Database],description: "Another Restful API project I built, this time using Python's Flask framework, SQLAlchemy, and the TMDB API. This project not only varies from DevCamper in terms of the technology stack, but it demonstrates my ability to integrate third-party APIs and work with databases to create a functional and dynamic web application. The API allows users to search for movies, using the TMDB API, and add them to a SQLite database, then later perform other CRUD operations on those records."}
	]
];

export interface Project {
    title: string;
    year: number;
    image: string;
    className?: string;
    description: string;
    icons: string[];
    modes: Record<string, string[]>;
    github?: string;
    demo?: string;
}


export const experience = [
    {
        company: "Freelance",
        position: "Software Developer",
        duration: "2022 - Present",
        skills: [ 
            iconBucket.JavaScript, iconBucket.HTML, iconBucket.CSS,
            iconBucket.Node, iconBucket.Python, iconBucket.Database 
        ],
        bullets: [
            "Developed and maintained websites and software applications, applying modern best programming practices, debugging, and iterative development practices to implement project requirements.",
            "Built RESTful APIs that implement JWT-based authentication, custom middleware, and security controls, including secure cookie attributes, to support secure applications.",
            "Collaborated with clients to identify project requirements and translate business needs into functional software solutions.",
            "Managed database operations and leveraged Git-based version control to maintain data consistency, track code changes, and streamline development workflows."
        ]
    },

    {
        company: "AMG Tech Support",
        position: "Field Technician",
        duration: "2024 - Present",
        skills: [ 
            iconBucket.JavaScript, iconBucket.HTML, iconBucket.CSS,
            iconBucket.Node, iconBucket.Python, iconBucket.Database 
        ],
        bullets: [
            "Deployed to businesses across the state to resolve tech-related problems, including setting up and maintaining networks, installing new equipment, and managing systems.",
            "Coordinated and communicated with team members and clients to ensure seamless operations and customer satisfaction, significantly increasing satisfaction rates.",
            "Diagnosed and resolved technical issues effectively, demonstrating strong problem-solving skills and technical ability, reducing downtime.",
            "Documented technical issues, troubleshooting procedures, and system configurations to maintain accurate service records and support efficient issue resolution."
        ]
    },

    {
        company: "US Army",
        position: "Systems Specialist",
        duration: "2016 - 2022",
        skills: [ 
            iconBucket.JavaScript, iconBucket.HTML, iconBucket.CSS,
            iconBucket.Node, iconBucket.Python, iconBucket.Database 
        ],
        bullets: [
            "Supervised the maintenance for over 100k electronic devices across the organization, ensuring optimal performance and minimizing downtime.",
            "Established and maintained communication networks between several teams/departments, enhancing collaboration and operational efficiency.",
            "Managed the electronics section of the organization, significantly improving system reliability and reducing technical issues.",
            "Provided technical training and guidance to personnel, strengthening operational readiness and equipment proficiency."
        ]
    }
]


export const certifications: Cert[] = [

    { name: 'Azure Fundamentals', code: 'AZ-900', badgeNumber: '8F771F8B80270D92', image: iconBucket.Azure, modes: {
        '1': [asset('src/files/azure_kp.jpg')]
    } },
    { name: 'CompTIA A+', code: '220-1101/ 220-1102', badgeNumber: 'CYXZX52RFJQ411K7', image: iconBucket["A-plus"], modes: {
        '1': [asset('src/files/CompTIA_A.jpg')]
    } },
    { name: 'CompTIA Network+', code: 'N10-009', badgeNumber: '89KGFMYS0BQ4CW7J', image: iconBucket["Network-plus"], modes: {
        '1': [asset('src/files/CompTIA_Network.jpg')]
    } },
    { name: 'CompTIA Security+', code: 'SY0-701', badgeNumber: 'ef514df4438647c8a0a0be1fddaeef3f', image: iconBucket["Security-plus"], modes: {
        '1': [asset('src/files/CompTIA_Security.jpg')]
    } }
]

export interface Cert {
    name: string;
    code: string;
    badgeNumber: string;
    image: string;
    modes: Record<string, string[]>; 
}


export const education: Edu[] = [
    { institution: 'University of Maryland, Global Campus', degree: 'B.S. in Digital Media & Web Technology', image: asset('/src/images/icons/edu/umgc_no-bg.png') },
]
    
export interface Edu {
    institution: string,
    degree: string,
    image: string
}