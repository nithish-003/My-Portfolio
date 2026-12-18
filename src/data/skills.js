export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Learning core syntax and programming fundamentals across these languages.',
    icon: 'code',
    familiarity: 'Learning',
    skills: [
      { name: 'Python', mark: 'Py' },
      { name: 'JavaScript', mark: 'JS' },
      { name: 'R', mark: 'R' },
      { name: 'Java', mark: 'Jv' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Exploring the building blocks of responsive, component-based web interfaces.',
    icon: 'web',
    familiarity: 'Learning',
    skills: [
      { name: 'HTML5', mark: '5' },
      { name: 'CSS3', mark: '3' },
      { name: 'React.js', mark: 'Rx' },
      { name: 'Vite', mark: 'V' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Building foundational understanding of intelligent systems and ML workflows.',
    icon: 'ai',
    familiarity: 'Learning',
    skills: [
      { name: 'Artificial Intelligence', mark: 'AI' },
      { name: 'Machine Learning', mark: 'ML' },
      { name: 'Generative AI', mark: 'Gen' },
      { name: 'Data Preprocessing', mark: 'DP' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Learning data preparation, analysis and visualization concepts.',
    icon: 'analytics',
    familiarity: 'Learning',
    skills: [
      { name: 'Python for Data Analysis', mark: 'Py' },
      { name: 'Pandas', mark: 'Pd' },
      { name: 'NumPy', mark: 'Np' },
      { name: 'Data Visualization', mark: 'Viz' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Getting familiar with tools used to build, manage and explore software projects.',
    icon: 'tools',
    familiarity: 'Learning',
    skills: [
      { name: 'Git', mark: 'Git' },
      { name: 'GitHub', mark: 'GH' },
      { name: 'VS Code', mark: 'VS' },
      { name: 'Jupyter Notebook', mark: 'Jn' },
    ],
  },
]

export const skillFilters = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'web-development', label: 'Web Development' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'data-analytics', label: 'Data Analytics' },
  { id: 'tools', label: 'Tools' },
]
