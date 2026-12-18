export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'python', label: 'Python' },
  { id: 'web-development', label: 'Web Development' },
]

export const projects = [
  {
    id: 'currency-converter',
    name: 'Currency Converter – Python',
    category: 'Web Development',
    status: null,
    description:
      'A Python-based application that converts amounts between different currencies through a simple interface.',
    technologies: ['React', 'Vite', 'Frankfurter API'],
    filters: ['web-development'],
    visual: 'currency',
    problemStatement: '',
    keyFeatures: [],
    repositoryUrl: 'https://github.com/nithish-003/Currency-Converter-python',
    liveDemoUrl: '',
  },
  {
    id: 'food-rescue-ai',
    name: 'FoodRescue AI – Food Redistribution Platform',
    category: 'Web Development',
    status: null,
    description:
      'A platform connecting food donors, NGOs, and volunteers to coordinate surplus food donations, reduce food waste, and support people in need.',
    technologies: ['Python', 'FastAPI', 'SQLite', 'SQLAlchemy', 'Bootstrap', 'JavaScript'],
    filters: ['web-development'],
    visual: 'food-rescue',
    problemStatement: '',
    keyFeatures: [],
    repositoryUrl: 'https://github.com/nithish-003/FOOD-RESCUE-AI',
    liveDemoUrl: '',
  },
  {
    id: 'student-management-system',
    name: 'Student Management System – Python',
    category: 'Python Development',
    status: null,
    description:
      'A Python-based application designed to manage student records and simplify student information management.',
    technologies: ['Python', 'Tkinter', 'SQLite', 'MySQL'],
    filters: ['python'],
    visual: 'students',
    problemStatement: '',
    keyFeatures: [],
    repositoryUrl: 'https://github.com/nithish-003/STUDENT-MANAGEMENT-SYSTEM--PYTHON',
    liveDemoUrl: '',
  },
]
