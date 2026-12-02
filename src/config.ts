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
    'React': asset("src/images/icons/atom.svg"),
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
        }, icons: [iconBucket.Figma, iconBucket.InDesign, iconBucket.React], description: "Using Figma, an industry-standard UI/UX design tool, I created detailed mockups of my portfolio website to establish its visual identity, layout, and overall user experience before development. The design process focused on visual hierarchy, typography, color schemes, interface composition, and intuitive navigation to establish a cohesive and engaging digital experience. By adopting a design-first approach, I was able to refine the website's appearance and structure before transitioning into the development phase. This project demonstrates my ability to bridge the gap between UI/UX design and front-end development, translating visual concepts into a functional, responsive website while maintaining consistency between the original design and the final implementation."},
		{title: 'Wedding Itenerary', year: 2025, image: asset('src/images/design_projects/kp_wedding-planner2.webp'), modes: {
            '1': [asset('src/images/design_projects/kp_wedding-planner.webp')],
            '2': [asset('src/images/design_projects/kp_wedding-planner2.webp')]
        }, icons: [iconBucket.Photoshop, iconBucket.InDesign], description: "Using Adobe InDesign, an industry-standard graphic design and publishing tool, I designed a customized wedding itinerary tailored to the client's requirements. The document features a detailed event schedule, wedding party information, and venue details, combining thoughtful typography, layout, and visual elements to create an elegant and informative design. The design process focused on balancing aesthetic appeal with readability, ensuring that guests could easily navigate the document and locate essential information. Particular attention was given to visual hierarchy, spacing, and overall composition to maintain a cohesive presentation. This project demonstrates my ability to apply graphic design principles, organize information effectively, and translate client requirements into a polished, professional document."},
		{title: 'Digital Business Card', year: 2024, image: asset('src/images/design_projects/biz-card.webp'), modes: {
            '1': [asset('src/images/design_projects/biz-card.webp')]
        }, icons: [iconBucket.HTML, iconBucket.Flask, iconBucket.Python], description: "Developed using Python's Flask framework and an HTML5 UP template, this digital business card offers an elegant, modern approach to sharing professional and contact information. It features a clean, minimalist design with an emphasis on usability, accessibility, and intuitive navigation. An integrated QR code provides quick access to the digital card, while direct links connect users to social media profiles and other relevant online resources. Designed as a digital alternative to traditional business cards, the application simplifies professional networking by centralizing essential information in a single, easily accessible location. This project demonstrates my ability to integrate back-end technologies with existing front-end templates to create practical, visually appealing web applications."},
		{title: 'Party Flyer', year: 2024, image: asset('src/images/design_projects/kp_ps-flyer.webp'), modes: {
            '1': [asset('src/images/design_projects/kp_ps-flyer.webp')]
        } , icons: [iconBucket.InDesign, iconBucket.Photoshop], description: "Using Adobe InDesign, an industry-standard graphic design and publishing tool, I designed a promotional event flyer as part of an academic project. The flyer incorporates essential event details, including the date, time, location, and theme, while applying graphic design principles to create a visually engaging and informative promotional piece tailored to the client's specifications. The design process focused on balancing visual appeal with effective communication through thoughtful typography, visual hierarchy, and layout composition. The objective was to capture the target audience's attention while presenting essential information clearly and effectively. This project demonstrates my ability to interpret client requirements and translate creative concepts into professional promotional materials."}
	],
	[
		{ title: 'DevCamper', year: 2026, image: asset('src/images/dev_projects/devcamper_sceenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/devcamper_sceenshot.webp')]
        } , icons: [iconBucket.Node, iconBucket.Express, iconBucket.Database], description: "A modern REST API designed for coding bootcamp management. Built with Node.js, Express, and MongoDB, this API provides a structured approach to managing data and handling database operations. The project focuses on flexibility, maintainability, and the separation of back-end functionality from the presentation layer, allowing developers to integrate the API into various course-hosting environments. While I plan to develop a dedicated front-end application to consume this API, its current architecture allows it to function independently as a back-end solution. This project demonstrates my understanding of RESTful architecture, server-side development, database integration, and the development of reusable APIs that can serve as the foundation for full-stack web applications."},
		{ title: 'KTC Website', year: 2025, image: asset('src/images/dev_projects/ktc_website_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/ktc_website_screenshot.webp')]
        } , icons: [iconBucket.HTML, iconBucket.CSS, iconBucket.JavaScript], description: "A fully customized, responsive artist branding website developed with HTML, CSS, and JavaScript. Built around UI/UX design principles, the website features intuitive navigation, visually engaging interfaces, and a seamless user experience across devices. Interactive audio players, embedded videos, social media integrations, and e-commerce functionality provide visitors with multiple ways to engage with the artist's content and brand. The project focuses on establishing a cohesive digital identity while balancing creative expression with functionality, usability, and accessibility. By bringing multimedia content, promotional resources, and commercial features together within a single platform, this project demonstrates my ability to combine front-end development and visual design to create a comprehensive digital branding experience."},
		{ title: 'Slither Game', year: 2024, image: asset('src/images/dev_projects/slithergame_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/slithergame_screenshot.webp')]
        } , icons: [iconBucket.Python, iconBucket.Flask, iconBucket.Database], description: "A simple yet engaging recreation of the popular game Slither.io, developed using Python and the Tkinter library. The game features a user-friendly graphical user interface (GUI), smooth gameplay mechanics, and responsive controls, providing an enjoyable gaming experience for players of all ages. It also includes a scoring system and multiple difficulty levels, allowing players to challenge themselves and improve their skills over time. The development process focused on implementing core game mechanics, handling user input, and managing game states within a graphical environment. This project demonstrates my understanding of Python programming, event-driven programming, graphical interface development, and the practical application of programming logic to create an interactive desktop application."},
		{ title: 'Top Movies', year: 2024, image: asset('src/images/dev_projects/top-movies_screenshot.webp'), modes: {
            '1': [asset('src/images/dev_projects/top-movies_screenshot.webp')]
        } , icons: [iconBucket.Python, iconBucket.HTML, iconBucket.Database],description: "Another RESTful API project I developed, this time using Python's Flask framework, SQLAlchemy, and the TMDB API. Beyond showcasing a different technology stack from DevCamper, this project demonstrates my ability to integrate third-party APIs and work with databases to build functional and dynamic web applications. The API allows users to search for movies through TMDB, store them in a SQLite database, and perform CRUD operations on the saved records. By combining external data retrieval with local database management, the project provides a practical solution for organizing and managing movie collections. It further demonstrates my versatility in back-end development, relational database management, and API integration across different programming languages and frameworks."}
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