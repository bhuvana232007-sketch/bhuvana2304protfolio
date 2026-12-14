export const profileData = {
  name: 'S. Bhuvana',
  role: 'Aspiring Java Full Stack Developer',
  typingRoles: [
    'Aspiring Java Full Stack Developer',
    'React.js Frontend Builder',
    'Computer Science Student',
    'Software Development Enthusiast',
  ],
  introduction:
    'I am a passionate Computer Science student interested in software development, web technologies and building practical applications. I enjoy learning new technologies, solving problems and developing user-friendly applications.',
  shortDescription:
    'Focused on building responsive web applications with React.js alongside structured backend development using Java, Spring Framework, and SQL.',
  collegeLocation: 'Chennai, Tamil Nadu',
  // Add actual profile URLs here when available; leave null to avoid broken or placeholder external links.
  social: {
    linkedinUrl: null,
    githubUrl: null,
  },
  // Configure a working endpoint (e.g., Formspree/EmailJS) if you want direct form submission.
  contactEndpoint: null,
};

export const categories = [
  {
    id: 'skills',
    title: 'My Skills',
    description: 'Technologies and tools I work with.',
    cta: 'Explore',
    badge: 'Technical Stack',
  },
  {
    id: 'education',
    title: 'Education',
    description: 'My academic background and qualifications.',
    cta: 'Explore',
    badge: 'Academic Journey',
  },
  {
    id: 'projects',
    title: 'My Projects',
    description: 'Applications and practical projects I have developed.',
    cta: 'Explore',
    badge: 'Featured Work',
  },
];

export const skillGroups = [
  {
    category: 'Programming Languages',
    description: 'Core languages and algorithmic problem-solving foundations.',
    skills: [
      {
        name: 'Java',
        focus: 'Core Language',
        levelUnits: 4,
        summary: 'Object-oriented programming, collections, and application logic.',
      },
      {
        name: 'JavaScript',
        focus: 'Web Scripting',
        levelUnits: 4,
        summary: 'Interactive DOM logic, ES6+ syntax, and asynchronous patterns.',
      },
      {
        name: 'Data Structures and Algorithms',
        focus: 'Problem Solving',
        levelUnits: 4,
        summary: 'Arrays, linked lists, stacks, queues, trees, sorting, and searching.',
      },
    ],
  },
  {
    category: 'Frontend Technologies',
    description: 'Building clean, responsive, and accessible user interfaces.',
    skills: [
      {
        name: 'HTML',
        focus: 'Semantic Markup',
        levelUnits: 5,
        summary: 'Structured, accessible, and SEO-friendly document architecture.',
      },
      {
        name: 'CSS',
        focus: 'Responsive Styling',
        levelUnits: 4,
        summary: 'Flexbox, Grid, custom properties, transitions, and mobile-first layouts.',
      },
      {
        name: 'React.js',
        focus: 'UI Framework',
        levelUnits: 4,
        summary: 'Reusable components, hooks, state management, and dynamic rendering.',
      },
    ],
  },
  {
    category: 'Backend Technologies',
    description: 'Server-side architecture and enterprise Java foundations.',
    skills: [
      {
        name: 'Spring Framework',
        focus: 'Java Backend',
        levelUnits: 3,
        summary: 'Dependency injection, layered architecture, and REST service concepts.',
      },
    ],
  },
  {
    category: 'Database',
    description: 'Structured relational data modeling and querying.',
    skills: [
      {
        name: 'SQL',
        focus: 'Relational Data',
        levelUnits: 4,
        summary: 'Schema design, joins, filtering, aggregation, and CRUD queries.',
      },
    ],
  },
  {
    category: 'Development Tools',
    description: 'Source control and collaborative engineering workflows.',
    skills: [
      {
        name: 'Git and GitHub',
        focus: 'Version Control',
        levelUnits: 4,
        summary: 'Branching, commits, repository management, and collaborative workflows.',
      },
    ],
  },
];

export const educationTimeline = [
  {
    id: 'bsc-cs',
    degree: 'B.Sc. Computer Science',
    institution: 'Prince Shri Venkateshwara Arts and Science College, Chennai',
    type: 'Undergraduate Degree',
    details:
      'Studying core Computer Science fundamentals including Java programming, Data Structures and Algorithms, Relational Databases (SQL), Web Technologies, and Software Development Principles.',
    highlights: [
      'Java & Object-Oriented Design',
      'Data Structures & Algorithms',
      'Web Development & SQL',
    ],
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Higher Secondary Schooling',
    type: 'Pre-University Academic Qualification',
    details:
      'Completed higher secondary studies, building a strong analytical foundation in mathematics, logical reasoning, and computing fundamentals.',
    highlights: [
      'Analytical Problem Solving',
      'Mathematics & Computing Basics',
      'Academic Discipline',
    ],
  },
];

export const projectsData = [
  {
    id: 'job-portal',
    title: 'Job Portal with Search and Filters',
    technology: 'React.js',
    techTags: ['React.js', 'JavaScript', 'CSS3', 'Responsive UI'],
    description:
      'A responsive job discovery application built with reusable React components that lets candidates search openings and narrow down opportunities seamlessly.',
    features: [
      'Job search by title',
      'Location filtering',
      'Employment type filtering',
      'Responsive interface',
      'Reusable components',
    ],
    // Add the actual repository link when available.
    githubUrl: null,
  },
  {
    id: 'student-portfolio',
    title: 'Student Portfolio Website',
    technology: 'HTML, CSS, JavaScript',
    techTags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    description:
      'A personal portfolio web application designed with clean typography, interactive sections, and responsive layouts to present academic credentials and projects.',
    features: [
      'Responsive personal portfolio',
      'Interactive sections',
      'Professional design',
    ],
    // Add the actual repository link when available.
    githubUrl: null,
  },
];

export const internshipsData = [
  {
    id: 'besant-tech',
    organization: 'Besant Technology',
    role: 'Front-End Developer Intern',
    duration: '15 Days',
    summary:
      'Gained hands-on practical exposure to front-end web development fundamentals, building structured layouts, styling responsive interfaces, and applying core JavaScript interactivity.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI Layouts'],
  },
  {
    id: 'naan-mudhalvan',
    organization: 'Naan Mudhalvan',
    role: 'React App Developer Intern',
    duration: '15 Days',
    summary:
      'Developed component-based React interfaces, practiced state management with React hooks, and strengthened practical understanding of modern single-page web application workflows.',
    tags: ['React.js', 'Components', 'State Management', 'Web Apps'],
  },
];

// Populate NPTEL certification entries here as soon as course details and credentials are provided.
export const certificationsData = {
  provider: 'NPTEL',
  items: [],
};
