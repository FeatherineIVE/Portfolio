export type Project = {
  id: string;
  title: string;
  tag: string;
  period: string;
  status: string;
  stackLine: string;
  desc: string;
  bullets: string[];
  img: string;
};

export const PROJECTS: Project[] = [
  {
    id: "hotel",
    title: "Hotel Reservation System",
    tag: "Web",
    period: "Aug – Dec 2024",
    status: "Shipped",
    stackLine: "PHP · MySQL · Academic Project — PBL",
    desc: "A web-based hotel reservation system built from scratch in core PHP, as a first-semester project.",
    bullets: [
      "Built a web-based hotel reservation system from scratch using core PHP and MySQL as a first semester project.",
      "Implemented room booking, reservation management, and full CRUD functionality for admin and guest users.",
      "Gained foundational experience in database design, server-side logic, and application workflow development.",
    ],
    img: "/images/hotel.jpg",
  },
  {
    id: "restaurant",
    title: "Restaurant Reservation",
    tag: "Web",
    period: "Feb – Jun 2025",
    status: "Shipped",
    stackLine: "Laravel · MySQL · Academic Project — PBL",
    desc: "Table booking platform on Laravel's MVC pattern with Eloquent ORM and a full admin workflow.",
    bullets: [
      "Developed a full-featured restaurant reservation system with table booking and menu browsing.",
      "Implemented complete CRUD operations and designed an intuitive reservation workflow for both customers and admins.",
      "Applied Laravel's MVC pattern and Eloquent ORM for clean database integration and structured code.",
      "Worked in a team environment, managing task division, Git collaboration, and feature testing.",
    ],
    img: "/images/restaurant.jpg",
  },
  {
    id: "itransec",
    title: "I-TransEC — Transport Carbon Calculator",
    tag: "Mobile",
    period: "Aug – Dec 2025",
    status: "Shipped",
    stackLine: "Flutter · Laravel · MySQL · Academic Project — PBL",
    desc: "Carbon calculator app with GPS route tracking and Midtrans payments, backed by a Laravel API.",
    bullets: [
      "Built a cross-platform mobile app to calculate and monitor transportation carbon emissions, helping users track their environmental footprint in real time.",
      "Implemented GPS tracking and route mapping to automatically calculate emission data based on travel distance and transport mode.",
      "Integrated Midtrans payment gateway to handle in-app transactions within the application workflow.",
      "Developed the backend API using Laravel and integrated with MySQL for persistent emission history and user data.",
      "Collaborated in a team using structured workflow — from database design to frontend implementation in Flutter.",
    ],
    img: "/images/itransec.jpg",
  },
  {
    id: "tanjungpinang",
    title: "Tanjung Pinang Guide",
    tag: "Mobile",
    period: "Feb 2026 – Present",
    status: "Shipped",
    stackLine: "Flutter · MySQL · Gemini API · Infinite Learning Program",
    desc: "Smart tourism companion for the Riau Islands — attractions, culinary, events and an AI-assisted itinerary planner.",
    bullets: [
      "Collaborative web, mobile, and AI application to assist tourists visiting Tanjung Pinang.",
      "Handled the mobile development and UI/UX design tracks as part of Infinite Learning's official collaboration program with Politeknik Negeri Batam (Semester 4).",
      "Combined attractions, culinary spots, events and an interactive map with Gemini-assisted itinerary generation.",
    ],
    img: "/images/tanjungpinang.jpg",
  },
];
