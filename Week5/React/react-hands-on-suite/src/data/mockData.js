const officeImage = encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#113355"/>
        <stop offset="100%" stop-color="#56a7d8"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#g)"/>
    <rect x="70" y="90" width="500" height="220" rx="24" fill="#f5f7fb"/>
    <rect x="105" y="130" width="120" height="80" rx="12" fill="#d8e5f4"/>
    <rect x="260" y="130" width="120" height="80" rx="12" fill="#d8e5f4"/>
    <rect x="415" y="130" width="120" height="80" rx="12" fill="#d8e5f4"/>
    <rect x="205" y="240" width="230" height="46" rx="10" fill="#1f6bd7"/>
    <text x="320" y="268" text-anchor="middle" font-family="Verdana" font-size="22" fill="#ffffff">Office Space</text>
  </svg>
`);

export const officeSpaces = [
  {
    id: 1,
    name: "Skyline Hub",
    rent: 55000,
    address: "MG Road, Bengaluru",
    image: `data:image/svg+xml;utf8,${officeImage}`
  },
  {
    id: 2,
    name: "Velocity Towers",
    rent: 72000,
    address: "OMR, Chennai",
    image: `data:image/svg+xml;utf8,${officeImage}`
  },
  {
    id: 3,
    name: "Harbor Workspace",
    rent: 91000,
    address: "HITEC City, Hyderabad",
    image: `data:image/svg+xml;utf8,${officeImage}`
  }
];

export const cohorts = [
  {
    code: "INTADMDF10",
    title: "Java FSE",
    status: "ongoing",
    startDate: "2026-07-01",
    mentor: "Malarvizhi"
  },
  {
    code: "ADM21JF014",
    title: "React Upskilling",
    status: "completed",
    startDate: "2026-05-10",
    mentor: "Karthik"
  },
  {
    code: "SPRFSE22",
    title: "Spring Boot",
    status: "ongoing",
    startDate: "2026-06-15",
    mentor: "Akila"
  }
];

export const trainers = [
  {
    trainerId: "T101",
    name: "Harini",
    email: "harini@cognizant.com",
    phone: "9840001001",
    technology: "React",
    skills: ["Hooks", "Routing", "Testing"]
  },
  {
    trainerId: "T102",
    name: "Naveen",
    email: "naveen@cognizant.com",
    phone: "9840001002",
    technology: "Spring Boot",
    skills: ["REST", "JPA", "Microservices"]
  },
  {
    trainerId: "T103",
    name: "Priya",
    email: "priya@cognizant.com",
    phone: "9840001003",
    technology: "Angular",
    skills: ["RxJS", "TypeScript", "Components"]
  },
  {
    trainerId: "T104",
    name: "Sathish",
    email: "sathish@cognizant.com",
    phone: "9840001004",
    technology: "DevOps",
    skills: ["Git", "Docker", "CI/CD"]
  }
];

export const cartItems = [
  { itemName: "Laptop", price: 65000 },
  { itemName: "Keyboard", price: 2500 },
  { itemName: "Monitor", price: 14500 },
  { itemName: "Mouse", price: 1800 },
  { itemName: "Headset", price: 3200 }
];

export const cricketPlayers = [
  { name: "Gill", score: 84 },
  { name: "Rohit", score: 61 },
  { name: "Virat", score: 93 },
  { name: "Rahul", score: 49 },
  { name: "Ishan", score: 38 },
  { name: "Pandya", score: 71 },
  { name: "Jadeja", score: 45 },
  { name: "Kuldeep", score: 18 },
  { name: "Shami", score: 12 },
  { name: "Siraj", score: 9 },
  { name: "Bumrah", score: 16 }
];

export const t20Players = ["Surya", "Tilak", "Rinku"];
export const ranjiPlayers = ["Sarfaraz", "Patidar", "Jurel"];

export const books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "Refactoring", author: "Martin Fowler" }
];

export const blogs = [
  { id: 1, title: "React patterns for forms", author: "Tech Community" },
  { id: 2, title: "Testing UI with confidence", author: "QA Guild" }
];

export const courses = [
  { id: 1, title: "Java FSE", duration: "12 weeks" },
  { id: 2, title: "React Developer Path", duration: "6 weeks" }
];

export const employees = [
  { id: 1, name: "Asha", role: "Developer" },
  { id: 2, name: "Bharath", role: "QA Engineer" },
  { id: 3, name: "Divya", role: "DevOps Engineer" }
];

export const fallbackUser = {
  picture: { large: "https://randomuser.me/api/portraits/women/68.jpg" },
  name: { title: "Ms", first: "Alicia", last: "Cole" }
};
