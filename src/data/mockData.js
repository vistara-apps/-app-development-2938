export const mockData = {
  currentUser: {
    userId: '1',
    username: 'sarah_johnson',
    email: 'sarah@educonnect.com',
    role: 'learner',
    profilePictureUrl: 'https://images.unsplash.com/photo-1494790108755-2616b332e234?w=150',
    skills: ['JavaScript', 'React', 'Data Analysis'],
    progress: 75
  },
  
  courses: [
    {
      courseId: '1',
      title: 'Advanced React Development',
      description: 'Master modern React patterns and state management',
      instructorId: '2',
      content: ['Hooks', 'Context API', 'Performance'],
      competenciesCovered: ['React', 'JavaScript', 'Frontend'],
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      status: 'active',
      enrolledStudents: 24,
      completionRate: 78
    },
    {
      courseId: '2',
      title: 'Data Science Fundamentals',
      description: 'Learn data analysis and visualization techniques',
      instructorId: '3',
      content: ['Python', 'Pandas', 'Matplotlib'],
      competenciesCovered: ['Python', 'Data Analysis', 'Statistics'],
      startDate: '2024-02-01',
      endDate: '2024-04-01',
      status: 'active',
      enrolledStudents: 32,
      completionRate: 65
    },
    {
      courseId: '3',
      title: 'Digital Marketing Strategy',
      description: 'Comprehensive digital marketing approach',
      instructorId: '4',
      content: ['SEO', 'Social Media', 'Analytics'],
      competenciesCovered: ['Marketing', 'Analytics', 'Strategy'],
      startDate: '2024-01-20',
      endDate: '2024-03-20',
      status: 'active',
      enrolledStudents: 18,
      completionRate: 82
    }
  ],

  cohorts: [
    {
      cohortId: '1',
      courseId: '1',
      name: 'React Pros Winter 2024',
      startDate: '2024-01-15',
      endDate: '2024-03-15',
      members: ['1', '5', '6', '7'],
      projects: ['1', '2']
    },
    {
      cohortId: '2',
      courseId: '2',
      name: 'Data Warriors Spring 2024',
      startDate: '2024-02-01',
      endDate: '2024-04-01',
      members: ['1', '8', '9', '10'],
      projects: ['3']
    }
  ],

  projects: [
    {
      projectId: '1',
      cohortId: '1',
      title: 'E-commerce Dashboard',
      description: 'Build a responsive admin dashboard',
      dueDate: '2024-02-15',
      submissionStatus: 'submitted',
      teamMembers: ['1', '5']
    },
    {
      projectId: '2',
      cohortId: '1',
      title: 'Task Management App',
      description: 'Create a collaborative task manager',
      dueDate: '2024-03-01',
      submissionStatus: 'in-progress',
      teamMembers: ['1', '6', '7']
    }
  ],

  competencies: [
    { competencyId: '1', name: 'React', description: 'Frontend library mastery', level: 4 },
    { competencyId: '2', name: 'JavaScript', description: 'Programming fundamentals', level: 5 },
    { competencyId: '3', name: 'Data Analysis', description: 'Statistical analysis skills', level: 3 },
    { competencyId: '4', name: 'Project Management', description: 'Team coordination', level: 3 }
  ],

  analytics: {
    engagement: [
      { month: 'Jan', value: 65 },
      { month: 'Feb', value: 72 },
      { month: 'Mar', value: 68 },
      { month: 'Apr', value: 80 },
      { month: 'May', value: 85 }
    ],
    skillProgress: [
      { skill: 'React', progress: 85 },
      { skill: 'JavaScript', progress: 92 },
      { skill: 'Python', progress: 75 },
      { skill: 'Data Analysis', progress: 68 }
    ],
    completionRates: {
      overall: 78,
      thisMonth: 82,
      lastMonth: 74
    }
  }
}