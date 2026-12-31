const github = "https://github.com/Pranay0702";

// Shown large, with a screenshot from public/projects/.
export const featured = [
  {
    title: "RentHub",
    summary: "Final-year project. A rental platform for students in Nepal.",
    description:
      "Students search homes on a map, take 360° tours, book, sign the lease and pay monthly rent through eSewa or Khalti. Landlords manage listings and tenants, and admins verify users.",
    image: "/projects/renthub.jpg",
    alt: "RentHub search page: homes to rent beside a map of Kathmandu with prices on the pins",
    stats: ["113 API endpoints", "28 database tables", "85 unit tests"],
    points: [
      "Locks bookings so one room can't be booked twice",
      "Checks payments with eSewa and Khalti, and sends rent reminders",
      "Uses JWT login with student, landlord and admin roles",
    ],
    tags: ["Java 21", "Spring Boot", "React", "PostgreSQL", "Flyway", "JUnit"],
    links: [
      { label: "Backend code", href: `${github}/RentHub-backend` },
      { label: "Frontend code", href: `${github}/Renthub-frontend` },
    ],
  },
  {
    title: "Proxima",
    summary: "A professional network built with the MERN stack.",
    description:
      "Members share posts, build connections, chat in real time and find jobs. It works on phones and has light and dark modes.",
    image: "/projects/proxima.jpg",
    alt: "Proxima home feed in dark mode, with posts, comments and suggested connections",
    stats: [],
    points: [
      "Live chat with typing, seen and online status over Socket.IO",
      "Notifications that appear without a refresh",
      "A jobs board to post, search, apply and review applicants",
    ],
    tags: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    links: [{ label: "View code", href: `${github}/Proxima` }],
  },
  {
    title: "Pasal",
    summary: "A 3D bag shop with AR and live order tracking.",
    description:
      "Shoppers view each bag in a real 3D place, change its colour, see it in their own room through AR and follow the order live. Admins manage stock, prices and orders. A portfolio project, so no payment is taken.",
    image: "/projects/pasal.jpg",
    alt: "Pasal home page: a rust-coloured backpack in front of its name in giant letters",
    stats: [],
    points: [
      "Never sells the last bag twice, tested with many buyers at once",
      "Updates the order page the moment an admin ships it, over SignalR",
      "Has an AI shopping helper that can only suggest bags from the database",
    ],
    tags: ["React", "TypeScript", "Three.js", ".NET 10", "PostgreSQL", "SignalR"],
    links: [{ label: "View code", href: `${github}/Pasal` }],
  },
];

// icon is a drawing from src/data/sprites.js
export const projects = [
  {
    title: "VehicleX",
    icon: "car",
    description:
      "Vehicle parts sales and inventory system, built by a team of five. I built the financial and customer reports, restructured the backend to Clean Architecture and merged the team's features.",
    tags: [".NET 10", "C#", "PostgreSQL", "JavaScript"],
    links: [
      { label: "Backend code", href: `${github}/VehicleX-Backend` },
      { label: "Frontend code", href: `${github}/VehicleX-Frontend` },
    ],
  },
  {
    title: "EchoLog",
    icon: "journal",
    description:
      "A private, offline journal app with moods, photos, writing streaks, analytics and PDF export. A PIN or password encrypts the entries.",
    tags: [".NET MAUI", "Blazor", "C#", "SQLite"],
    links: [{ label: "View code", href: `${github}/EchoLog` }],
  },
  {
    title: "NYC 311 Analysis",
    icon: "chart",
    description:
      "Explored 300,000 New York service requests and tested the results with ANOVA and chi-square. Requests in the Bronx took about twice as long to close as in Manhattan.",
    tags: ["Python", "pandas", "SciPy", "Seaborn"],
    links: [{ label: "View code", href: `${github}/nyc-311-service-requests-analysis` }],
  },
  {
    title: "NAFLD Mortality Prediction",
    icon: "liver",
    description:
      "Predicts who died during a fatty liver disease study of 17,549 people. Compared four models, found and fixed data leakage, and reached a ROC-AUC of 0.85 with XGBoost. A learning project, not for medical use.",
    tags: ["Python", "scikit-learn", "XGBoost", "Streamlit"],
    links: [
      { label: "Live demo", href: "https://nafld-mortality-prediction.streamlit.app/" },
      { label: "View code", href: `${github}/nafld-mortality-prediction` },
    ],
  },
];

export const smaller = [
  {
    title: "MovieHeram",
    tags: ["Java", "JSP", "MySQL"], // used by the filter
    description: "Movie web app with accounts, favourites and an admin dashboard. Team project in Java, JSP, Servlets and MySQL.",
    link: { label: "View code", href: `${github}/MovieHeram` },
  },
  {
    title: "PSA Printer Store",
    tags: ["HTML", "CSS", "JavaScript"], // used by the filter
    description: "Multi-page shop with a cart and product pages. Team project in plain HTML, CSS and JavaScript.",
    link: { label: "Open the site", href: "https://pranay0702.github.io/PSA-Printer-Store/homepage.html" },
  },
  {
    title: "Techno Property Nepal",
    tags: ["Python"], // used by the filter
    description: "Python command-line land rental system with automatic invoices and late fines.",
    link: { label: "View code", href: `${github}/TechnoPropertyNepal` },
  },
  {
    title: "Teacher Management",
    tags: ["Java", "Swing"], // used by the filter
    description: "Java Swing desktop app for grading assignments and managing tutors' salaries.",
    link: { label: "View code", href: `${github}/Teacher-Management-GUI` },
  },
  {
    title: "Music Playlist Manager",
    tags: ["Python"], // used by the filter
    description: "Python command-line app built on a linked list, stack, queue and priority queue.",
    link: { label: "View code", href: `${github}/music-playlist-manager` },
  },
];
