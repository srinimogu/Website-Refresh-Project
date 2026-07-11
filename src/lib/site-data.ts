export type Program = {
  slug: string;
  title: string;
  track: "Memory & Mind" | "Academic" | "Special";
  tag: string;
  ages: string;
  blurb: string;
  outcomes: string[];
  schedule: string;
};

export const programs: Program[] = [
  {
    slug: "alpha-memory-training",
    title: "Alpha Memory Training (AMTP)",
    track: "Memory & Mind",
    tag: "Signature",
    ages: "Ages 8–15",
    blurb: "Science of recollection — remember anything, anytime.",
    outcomes: [
      "Photographic recall of names, dates, and long lists",
      "Confidence in exams without last-minute cramming",
      "Mental filing system used by memory athletes",
    ],
    schedule: "12 weeks · 2 sessions/week",
  },
  {
    slug: "study-skills-speed-learning",
    title: "Study Skills & Speed Learning",
    track: "Memory & Mind",
    tag: "Popular",
    ages: "Ages 10–15",
    blurb: "Learn any subject 3× faster with structured note systems.",
    outcomes: [
      "Speed reading up to 800 wpm with retention",
      "Mind-map based revision cycles",
      "Time-blocked study routines",
    ],
    schedule: "8 weeks · 2 sessions/week",
  },
  {
    slug: "concentration-booster",
    title: "Concentration Booster",
    track: "Memory & Mind",
    tag: "Foundational",
    ages: "Ages 6–12",
    blurb: "Laser focus, drop distraction — quiet the noisy mind.",
    outcomes: [
      "Sustained attention for 45+ minute study blocks",
      "Meditation and breathing routines for children",
      "Reduced screen dependence",
    ],
    schedule: "6 weeks · 2 sessions/week",
  },
  {
    slug: "fundamentals-math-science-social",
    title: "Fundamentals: Maths · Science · Social",
    track: "Academic",
    tag: "Classes 5–10",
    ages: "Ages 10–15",
    blurb: "Rock-solid basics for every school subject.",
    outcomes: [
      "Concept-first learning across NCERT & State boards",
      "Weekly diagnostic quizzes",
      "Peer study circles",
    ],
    schedule: "Year-round · 3 sessions/week",
  },
  {
    slug: "speed-maths-vedic",
    title: "Speed Maths / Vedic Maths",
    track: "Academic",
    tag: "Popular",
    ages: "Ages 8–14",
    blurb: "Solve big calculations in seconds using Vedic sutras.",
    outcomes: [
      "16 Vedic sutras with daily practice sets",
      "Confidence in mental arithmetic",
      "Faster problem-solving on aptitude tests",
    ],
    schedule: "10 weeks · 2 sessions/week",
  },
  {
    slug: "abacus",
    title: "Abacus",
    track: "Academic",
    tag: "Beginner-friendly",
    ages: "Ages 5–12",
    blurb: "Both brain hemispheres firing — logic + creativity, working together.",
    outcomes: [
      "Whole-brain arithmetic ability",
      "Improved concentration and memory span",
      "Fine motor coordination",
    ],
    schedule: "8 levels · 3 months each",
  },
];

export const champions = [
  { name: "Arjun Reddy", age: "Age 11", record: "India Book of Records · Rubik's Cube blindfold", img: "champion1" as const },
  { name: "Sanvi Sharma", age: "Age 10", record: "Asia Book of Records · Memory grid recall", img: "champion2" as const },
  { name: "Vikas Kumar", age: "Age 12", record: "Guinness · Fastest mental arithmetic (age group)", img: "champion3" as const },
];

export const testimonials = [
  {
    quote:
      "My son used to lose everything. After three months of training he came home reciting the entire chapter — the confidence is still infectious.",
    name: "Lakshmi Devi",
    role: "Parent · Karimnagar",
  },
  {
    quote:
      "I went in blind. In 7 days I recited a book — talking to the ‘Alpha' way. My daughter presented in front of relatives. Proud.",
    name: "Suresh Rao",
    role: "Parent · Warangal",
  },
  {
    quote:
      "Dr. Vivek and the team taught tricks he teaches how the mind works — why the new studies land and remember more. That is the whole game.",
    name: "Kavitha Rani",
    role: "Parent · Hyderabad",
  },
  {
    quote:
      "The Rubik's Cube class turned my restless 8-year-old into a focused problem solver. Schoolteachers noticed the change in a week.",
    name: "Ramesh Goud",
    role: "Parent · Karimnagar",
  },
];

export const stats = [
  { value: "12,000+", label: "Students trained" },
  { value: "40+", label: "Record holders" },
  { value: "16", label: "Skill programs" },
  { value: "15+", label: "Years of impact" },
];

export const nav = [
  { to: "/" as const, label: "Home" },
  { to: "/about" as const, label: "About" },
  { to: "/courses" as const, label: "Courses" },
  { to: "/champions" as const, label: "Champions" },
  { to: "/events" as const, label: "Events" },
  { to: "/gallery" as const, label: "Gallery" },
  { to: "/contact" as const, label: "Contact" },
];

export const contact = {
  address: "Shiti Govt. College, Kisan Tank Road, Chaitanyapuri, Karimnagar",
  phones: ["+91 90594 96080", "+91 90324 96080"],
  email: "changelearningacademy@gmail.com",
};
