const Employee = [
  {
    id: 1,
    firstName: "Rahim",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Build Login Page",
        description: "Create responsive login form using React and TailwindCSS.",
        date: "2026-05-20",
        category: "Development"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Navbar Bug",
        description: "Resolve alignment issue in navbar on mobile view.",
        date: "2026-05-18",
        category: "Bug Fix"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "API Integration",
        description: "Integrate employee API with frontend dashboard.",
        date: "2026-05-15",
        category: "Integration"
      }
    ],
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
      taskCount: 3
    }
  },
  {
    id: 2,
    firstName: "Karim",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Landing Page",
        description: "Create Figma mockup for new product landing page.",
        date: "2026-05-20",
        category: "Design"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Update Footer Links",
        description: "Add privacy policy and terms of service links.",
        date: "2026-05-17",
        category: "Content Update"
      }
    ],
    taskStats: {
      active: 2,
      newTask: 3,
      completed: 1,
      failed: 0,
      taskCount: 2
    }
  },
  {
    id: 3,
    firstName: "Selim",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Setup Database",
        description: "Configure PostgreSQL database for project.",
        date: "2026-05-21",
        category: "Backend"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Write Unit Tests",
        description: "Add Jest unit tests for API routes.",
        date: "2026-05-19",
        category: "Testing"
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Deploy to Vercel",
        description: "Deploy frontend app to Vercel hosting.",
        date: "2026-05-18",
        category: "Deployment"
      }
    ],
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
      taskCount: 3
    }
  },
  {
    id: 4,
    firstName: "Anika",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Dashboard UI",
        description: "Design and implement dashboard with charts.",
        date: "2026-05-22",
        category: "UI/UX"
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Responsive Issues",
        description: "Ensure mobile responsiveness across all pages.",
        date: "2026-05-19",
        category: "Bug Fix"
      }
    ],
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
      taskCount: 2
    }
  }
];

const Admin = [
  {
    id: 1,
    firstName: "Shafiq",
    email: "admin@example.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  localStorage.setItem("Employee", JSON.stringify(Employee));
  localStorage.setItem("Admin", JSON.stringify(Admin));
};

export const getLocalStorage = () => {
  const Employee = JSON.parse(localStorage.getItem("Employee"));
  const Admin = JSON.parse(localStorage.getItem("Admin"));
  console.log(Employee, Admin);
};
