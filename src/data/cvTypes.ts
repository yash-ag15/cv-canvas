export interface EducationEntry {
  degree: string;
  university: string;
  institute: string;
  year: string;
  score: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  duration: string;
  points: string[];
}

export interface ProjectEntry {
  title: string;
  date: string;
  points: string[];
  type: "academic" | "technical";
  techStack?: string;
  githubLinks?: {
    label: string;
    url: string;
  }[];
}

export interface CVData {
  // Header
  name: string;
  ugYear: string;
  college: string;
  dob: string;
  email: string;
  enrollmentNo: string;
  department: string;
  gender: string;
  specialization: string;
  mobile: string;

  // Education
  education: EducationEntry[];

  // Achievements
  achievements: string[];

  // Work Experience
  experience: ExperienceEntry[];

  // Projects
  projects: ProjectEntry[];

  // Skills
  skills: {
    os: string;
    programming: string;
    web: string;
    software: string;
  };

  // Courses
  coreCourses: string[];
  breadthCourses: string[];

  // Positions
  positions: { title: string; duration: string; points: string[] }[];

  // Extracurricular
  extracurricular: { title: string; duration: string; points: string[] }[];
}

export const defaultOnePageData: CVData = {
  name: "Your Name Here",
  ugYear: "UG 3rd Year",
  college: "Your College, City",
  dob: "YYYY-MM-DD",
  email: "your.email@example.com",
  enrollmentNo: "ENROLLMENT_NO",
  department: "Your Department",
  gender: "Your Gender",
  specialization: "Your Specialization",
  mobile: "+91 XXXXXXXXXX",

  education: [
    {
      degree: "Graduation",
      university: "University Name",
      institute: "College Name, City",
      year: "2027",
      score: "8.0",
    },
    {
      degree: "12th",
      university: "CBSE",
      institute: "School Name, City",
      year: "2023",
      score: "90.0",
    },
    {
      degree: "10th",
      university: "CBSE",
      institute: "School Name, City",
      year: "2021",
      score: "92.0",
    },
  ],

  achievements: [
    "Secured top percentile in national-level competitive examination.",
    "Selected among top teams in a national hackathon.",
    "Organized a major technical/cultural event in college.",
    "Active participant in coding competitions and workshops.",
  ],

  experience: [
    {
      company: "Tech Company Name",
      role: "",
      duration: "Month Year – Month Year",
      points: [
        "Worked on real-world industry projects.",
        "Collaborated with cross-functional teams.",
      ],
    },
    {
      company: "NGO / Startup Name",
      role: "",
      duration: "Month Year – Month Year",
      points: [
        "Contributed to meaningful social/technical work.",
        "Gained hands-on practical experience.",
      ],
    },
  ],

  projects: [
    {
      title: "Data Analytics Project",
      date: "Jan 2025 - Present",
      points: [
        "Built an end-to-end data pipeline using cloud technologies.",
        "Processed real-world datasets and visualized insights.",
        "Deployed the project using modern tools.",
      ],
      type: "academic",
      techStack: "",
      githubLinks: [{ label: "", url: "" }],
    },
    {
      title: "Web Application",
      date: "Nov 2024 – Jan 2025",
      points: [
        "Developed a full-stack web application.",
        "Used modern frontend and backend frameworks.",
        "Deployed the application on a cloud platform.",
      ],
      type: "academic",
      techStack: "",
      githubLinks: [{ label: "", url: "" }],
    },
  ],

  skills: {
    os: "Windows, Linux, macOS",
    programming: "C++, Java, Python, SQL, JavaScript",
    web: "HTML, CSS, React, Node.js, Flask",
    software: "Git, VS Code, Jupyter Notebook, Agile, Jira",
  },

  coreCourses: [
    "Data Structures",
    "Object Oriented Programming",
    "Computer Networks",
    "Database Management Systems",
    "Operating Systems",
  ],
  breadthCourses: [
    "Web Development",
    "Cloud Computing",
    "Machine Learning",
    "Software Engineering",
    "Cyber Security",
  ],

  positions: [
    {
      title: "Technical Coordinator",
      duration: "April 2024 – Present",
      points: [
        "Led a team for college technical events.",
        "Organized workshops and coding competitions.",
        "Managed technical logistics for fests.",
      ],
    },
  ],

  extracurricular: [
    {
      title: "Member, Coding Club",
      duration: "2023 – Present",
      points: [
        "Participated in weekly coding contests.",
        "Helped juniors with problem solving.",
      ],
    },
  ],
};

export const defaultTwoPageData: CVData = {
  ...defaultOnePageData,
  achievements: [
    ...defaultOnePageData.achievements,
    "Won first prize in inter-college debate competition.",
    "Published a research paper in an international journal.",
  ],
  experience: [
    {
      company: "Tech Company Name",
      role: "Software Engineering Intern",
      duration: "Month Year – Month Year",
      points: [
        "Worked on real-world industry projects involving microservices architecture.",
        "Collaborated with cross-functional teams to deliver features on time.",
        "Improved system performance by optimizing database queries.",
        "Wrote comprehensive unit and integration tests.",
      ],
    },
    {
      company: "NGO / Startup Name",
      role: "Full Stack Developer Intern",
      duration: "Month Year – Month Year",
      points: [
        "Contributed to meaningful social/technical work impacting 10,000+ users.",
        "Gained hands-on practical experience with agile methodologies.",
        "Designed and implemented RESTful APIs.",
      ],
    },
    {
      company: "Freelance / Open Source",
      role: "Contributor",
      duration: "Month Year – Month Year",
      points: [
        "Contributed to open-source projects on GitHub.",
        "Fixed critical bugs and improved documentation.",
      ],
    },
  ],
  projects: [
    ...defaultOnePageData.projects,
    {
      title: "Machine Learning Model",
      date: "Aug 2024 – Oct 2024",
      points: [
        "Built a classification model using scikit-learn and TensorFlow.",
        "Achieved 95% accuracy on the test dataset.",
        "Deployed as a REST API using Flask.",
      ],
      type: "technical",
      techStack: "",
      githubLinks: [{ label: "", url: "" }],
    },
    {
      title: "Mobile Application",
      date: "May 2024 – Jul 2024",
      points: [
        "Developed a cross-platform mobile app using React Native.",
        "Integrated push notifications and real-time chat features.",
        "Published on Google Play Store with 1000+ downloads.",
      ],
      type: "technical",
      techStack: "",
      githubLinks: [{ label: "", url: "" }],
    },
  ],
  skills: {
    os: "Windows, Linux (Ubuntu, CentOS), macOS",
    programming: "C, C++, Java, Python, SQL, JavaScript, TypeScript",
    web: "HTML5, CSS3, React.js, Next.js, Node.js, Express.js, Flask, Django",
    software: "Git, GitHub, VS Code, Jupyter, Postman, Figma, Jira",
  },
  coreCourses: [
    "Data Structures & Algorithms",
    "Object Oriented Programming",
    "Computer Networks",
    "Database Management Systems",
    "Operating Systems",
    "Theory of Computation",
    "Compiler Design",
  ],
  breadthCourses: [
    "Web Development",
    "Cloud Computing",
    "Machine Learning",
    "Software Engineering",
    "Cyber Security",
    "Artificial Intelligence",
    "Data Science",
  ],
  positions: [
    {
      title: "Technical Coordinator",
      duration: "April 2024 – Present",
      points: [
        "Led a team of 15 members for college technical events.",
        "Organized 10+ workshops and coding competitions.",
        "Managed technical logistics for annual tech fest with 2000+ participants.",
      ],
    },
    {
      title: "Class Representative",
      duration: "Aug 2023 – Present",
      points: [
        "Acted as liaison between students and faculty.",
        "Coordinated academic schedules and resolved student concerns.",
      ],
    },
  ],
  extracurricular: [
    {
      title: "Member, Coding Club",
      duration: "2023 – Present",
      points: [
        "Participated in weekly coding contests on Codeforces and LeetCode.",
        "Mentored 20+ juniors in competitive programming.",
      ],
    },
    {
      title: "Volunteer, NSS",
      duration: "2022 – Present",
      points: [
        "Participated in community service and rural development programs.",
        "Organized blood donation camps and awareness drives.",
      ],
    },
  ],
};
