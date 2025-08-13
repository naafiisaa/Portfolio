const projectList = [
  {
    id: "carvia",
    name: "Carvia – Car Rental Web App",
    img: "https://i.ibb.co.com/ksRBYCWy/Screenshot-2025-08-13-045945.png",
    img2: "https://i.ibb.co.com/k6JbVLMt/Screenshot-2025-08-13-050325.png",
    img3: "https://i.ibb.co.com/Kc80F0Jg/Screenshot-2025-08-09-042003.png",
    techStack: [
      "React",
      "Express",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase",
      "React Query",
      "MongoDB",
      "Axios",
      "React Hook Form",
      "JWT"
    ],
    description:
      "Carvia is a full-stack car rental platform that allows users to browse, filter, and book vehicles in real time. The system supports secure authentication, dynamic booking management, and separate dashboards for admins, owners, and customers. I developed features including JWT-secured APIs, form validation, and React Query for efficient data fetching. The responsive UI is designed for smooth navigation across all devices.",
    liveLink: "https://carvia-c9d4b.web.app/",
    githubLink: "https://github.com/naafiisaa/carvia-client",
    challenges: "Managing real-time availability and implementing secure role-based authentication.",
    improvements: "Integrate a payment gateway, optimize advanced filtering, and add analytics for car owners."
  },
  {
    id: "blood-donation",
    name: "Life Stream – Blood Donation Platform",
    img: "https://i.ibb.co.com/SXYwv5h1/Screenshot-2025-08-08-204717.png",
    img2: "https://i.ibb.co.com/9H8SRCrW/Screenshot-2025-08-08-204630.png",
    img3: "https://i.ibb.co.com/hJXKxdZ8/Screenshot-2025-08-08-204308.png",
    techStack: [
      "React",
      "React Router DOM",
      "Tailwind CSS",
      "DaisyUI",
      "Firebase",
      "React Query",
      "Axios",
      "React Hook Form",
      "JWT",
      "Stripe"
    ],
    description:
      "Life Stream is a responsive blood donation platform that connects donors and recipients through role-based dashboards. Users can request blood, manage donations, and track request statuses, while admins oversee the entire system. I implemented secure JWT-based authentication, role-specific access, and Stripe integration for funding support. The interface is optimized for accessibility and real-time updates using React Query.",
    liveLink: "https://bloodr-adf45.web.app/",
    githubLink: "https://github.com/naafiisaa/blood-client",
    challenges: "Building secure role-based dashboards and handling real-time donor request updates.",
    improvements: "Add geolocation-based donor search, improve accessibility, and implement donation tracking analytics."
  },
  {
    id: "eventa",
    name: "Eventa – Event Discovery Web App",
    img: "https://i.ibb.co.com/361Xrzd/Screenshot-2025-08-13-000630.png",
    img2: "https://i.ibb.co.com/fVjwPZZq/Screenshot-2025-08-13-000742.png",
    img3: "https://i.ibb.co.com/b5Vhsgjw/Screenshot-2025-08-13-000808.png",
    techStack: [
      "React",
      "Firebase Auth",
      "React Router",
      "Tailwind CSS",
      "DaisyUI",
      "AOS"
    ],
    description:
      "Eventa is a modern web app that enables users to discover and explore local events, from conferences to sports activities. It features Firebase-powered authentication, profile management, and protected routes for event details. I integrated AOS animations for smooth section transitions and designed a clean, mobile-first interface. The project emphasizes ease of navigation, allowing users to quickly find and engage with events.",
    liveLink: "https://venerable-sorbet-73c6cd.netlify.app/",
    githubLink: "https://github.com/naafiisaa/eventa",
    challenges: "Ensuring seamless authentication across routes and synchronizing Firebase auth state with the UI.",
    improvements: "Add event filtering by location/date, enable real-time booking, and allow organizers to post events."
  }
];

export default projectList;
