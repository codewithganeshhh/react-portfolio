// src/constants/projects.js

// Tooltip descriptions for each tech
export const techDescriptions = {
  "Power BI": "Interactive dashboards and business intelligence reports.",
  SQL: "Query language for relational databases.",
  Python: "Programming language for data analysis, AI, and automation.",
  "Generative AI": "AI models like GPT used to generate text, code, and more.",
  Tableau: "Visual analytics platform for data dashboards.",
  "Client Work": "Production website built and deployed for an active business client.",
};

export const allProjects = [
  {
    title: "Kumar Developer — Construction & Infrastructure",
    badge: "Live Client Project",
    repoLabel: "Client Repo (Private)",
    description:
      "Production website built for Kumar Developer (Ranchi), a construction and infrastructure development firm. Features an editorial architectural aesthetic showcasing turnkey civil engineering, commercial & residential project portfolios, service catalogs, and client inquiries.",
    stack: ["Client Work", "Responsive UI", "Dark & Light Theme", "Production"],
    image: "/kumardeveloper.jpg",
    demo: "https://www.kumardeveloper.com/",
  },
  {
    title: "Learnify - E-learning website",
    description:
      "Built a full-stack e-learning web application using Django and Bootstrap, enabling user authentication, course enrollment, and content management. Focused on scalable backend architecture and responsive UI design to provide a seamless and engaging learning experience.",
    stack: ["Django", "HTML", "Bootstrap", "Python"],
    image: "/learnify.png",
    github: "https://github.com/codewithganeshhh/Learnify",
  },
  {
    title: "Jamshedpur EcoSync — Smart Waste Management",
    badge: "Live Project",
    hideGithub: true,
    description:
      "Smart waste management and civic collaboration platform built for Jamshedpur. Enables citizens to collaborate with local authorities (JNAC/JUSCO) to submit location-tagged waste reports, schedule smart pickups, track resolution status, and engage via an Eco Leaderboard and Admin Portal.",
    stack: ["Civic Tech", "Location Tagging", "Admin Portal", "Vercel"],
    image: "/ecosync.jpg",
    demo: "https://ecosync-blush.vercel.app/",
  },
  {
    title: "Asha Shoes — WhatsApp Automation Billing",
    badge: "Live Client Project",
    hideGithub: true,
    description:
      "Retail billing portal with WhatsApp receipt automation built for Asha Shoes. Features an admin analytics dashboard tracking daily, monthly, and cumulative revenue, invoice generation with discount management, transaction history lookup, bilingual Hindi/English support, and Dark Mode.",
    stack: ["Client Work", "WhatsApp Automation", "Billing Dashboard", "Vercel"],
    image: "/billing-software.png",
    demo: "https://billing-software-green.vercel.app/",
  },
  {
    title: "University Management System",
    description:
      "Developed a full-stack university management system to streamline administrative workflows and enhance student services. Designed the system to support scalable management of academic processes and improve overall efficiency.",
    stack: ["React", "Node", "MongoDB", "REST API"],
    image: "/erp.png",
    github:
      "https://github.com/codewithganeshhh/College-CMS",
  },
  {
    title: "BestBite",
    description:
      "BestBite is a food delivery website that allows users to order food from local restaurants. It features a modern UI design with a seamless user experience, enabling users to browse menus, place orders, and track their delivery status.",
    stack: ["HTML", "Bootstrap", "JavaScript"],
    image: "/bestbite.png",
    github:
      "https://github.com/codewithganeshhh/BestBites",
    demo:
      "https://best-bites-dusky.vercel.app/",
  },
  {
    title: "NSU Tech Club",
    description:
      "NSU Tech Club is a website for Netaji Subhas University's official tech club. It promotes learning, innovation, and collaboration in technology through workshops, hackathons, and real-world projects.",
    stack: ["HTML", "Bootstrap", "Web3Form API"],
    image: "/techclub.png",
    github:
      "https://github.com/codewithganeshhh/NSU-TECH-CLUB",
    demo:
      "https://codewithganeshhh.github.io/NSU-TECH-CLUB/",
  },
  {
    title: "Dynamic Weather Dashboard",
    description:
      "A dynamic weather dashboard that displays real-time weather information for any city worldwide. It features enabling users to check weather conditions, forecasts, and more.",
    stack: ["JavaScript", "Bootstrap", "Weather API"],
    image: "/weather.png",
    github:
      "https://github.com/codewithganeshhh/Dynamic-Weather-Dashboard",
    demo:
      "https://codewithganeshhh.github.io/Dynamic-Weather-Dashboard/",
  },
];

export const techFilters = ["All", "Client Work", "React", "Node", "Django", "JavaScript"];
