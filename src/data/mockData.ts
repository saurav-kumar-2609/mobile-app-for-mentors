import { Mentor, Session } from '../types';

export const mockMentors: Mentor[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    profileImage: 'data:image/jpeg;base64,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',
    bio: 'Senior Software Engineer at Google with 8+ years of experience in full-stack development. Specialized in React, Node.js, and system design. Passionate about mentoring and helping developers grow their careers in the Indian tech industry.',
    expertise: ['React', 'Node.js', 'TypeScript', 'System Design', 'Career Growth'],
    rating: 4.8,
  sessions: [
    {
      id: 'career-consultation',
      title: 'Career Consultation',
      description: 'Get personalized advice on your career path, skill development, and professional growth strategies.',
        duration: '60 minutes',
        price: '₹2,999',
      questions: [
        {
          id: 'name',
          label: 'Full Name',
          type: 'text',
          required: true
        },
        {
          id: 'email',
          label: 'Email Address',
          type: 'text',
          required: true
        },
        {
          id: 'experience',
          label: 'Years of Experience',
          type: 'dropdown',
          options: ['0-1 years', '1-3 years', '3-5 years', '5-8 years', '8+ years'],
          required: true
        },
        {
          id: 'goals',
          label: 'What are your main career goals?',
          type: 'text',
          required: true
        },
        {
          id: 'resume',
          label: 'Upload your resume',
          type: 'file',
          required: false
        },
        {
          id: 'preferred_date',
          label: 'Preferred Session Date',
          type: 'date',
          required: true
        }
      ]
    },
    {
      id: 'tech-interview-prep',
      title: 'Tech Interview Prep',
      description: 'Comprehensive technical interview preparation including coding challenges, system design, and behavioral questions.',
        duration: '90 minutes',
        price: '₹4,500',
      questions: [
        {
          id: 'name',
          label: 'Full Name',
          type: 'text',
          required: true
        },
        {
          id: 'email',
          label: 'Email Address',
          type: 'text',
          required: true
        },
        {
          id: 'target_role',
          label: 'Target Role',
          type: 'dropdown',
          options: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Data Engineer'],
          required: true
        },
        {
          id: 'company_size',
          label: 'Target Company Size',
          type: 'dropdown',
          options: ['Startup (1-50)', 'Mid-size (51-500)', 'Large (500+)', 'FAANG/Big Tech'],
          required: true
        },
        {
          id: 'weak_areas',
          label: 'Which areas would you like to focus on?',
          type: 'text',
          required: true
        },
        {
          id: 'portfolio',
          label: 'Upload portfolio or GitHub link document',
          type: 'file',
          required: false
        },
        {
          id: 'session_date',
          label: 'Preferred Session Date',
          type: 'date',
          required: true
        }
      ]
    },
    {
      id: 'portfolio-review',
      title: 'Portfolio Review',
      description: 'Get detailed feedback on your portfolio, GitHub projects, and recommendations for improvement.',
        duration: '45 minutes',
        price: '₹2,199',
      questions: [
        {
          id: 'name',
          label: 'Full Name',
          type: 'text',
          required: true
        },
        {
          id: 'email',
          label: 'Email Address',
          type: 'text',
          required: true
        },
        {
          id: 'portfolio_type',
          label: 'What type of portfolio do you have?',
          type: 'dropdown',
          options: ['Website Portfolio', 'GitHub Only', 'Both Website and GitHub', 'Other'],
          required: true
        },
        {
          id: 'portfolio_url',
          label: 'Portfolio/GitHub URL',
          type: 'text',
          required: true
        },
        {
          id: 'focus_areas',
          label: 'What specific areas would you like feedback on?',
          type: 'text',
          required: true
        },
        {
          id: 'additional_files',
          label: 'Upload any additional project files or screenshots',
          type: 'file',
          required: false
        },
        {
          id: 'review_date',
          label: 'Preferred Review Date',
          type: 'date',
          required: true
        }
      ]
    },
    {
      id: 'code-review',
      title: 'Code Review Session',
      description: 'One-on-one code review session to improve your coding practices, architecture, and code quality.',
        duration: '75 minutes',
        price: '₹3,499',
      questions: [
        {
          id: 'name',
          label: 'Full Name',
          type: 'text',
          required: true
        },
        {
          id: 'email',
          label: 'Email Address',
          type: 'text',
          required: true
        },
        {
          id: 'tech_stack',
          label: 'Primary Technology Stack',
          type: 'dropdown',
          options: ['React/JavaScript', 'React/TypeScript', 'Vue.js', 'Angular', 'Node.js/Express', 'Python/Django', 'Other'],
          required: true
        },
        {
          id: 'project_description',
          label: 'Brief description of the project/code you want reviewed',
          type: 'text',
          required: true
        },
        {
          id: 'code_files',
          label: 'Upload code files or provide repository link',
          type: 'file',
          required: true
        },
        {
          id: 'specific_concerns',
          label: 'Any specific concerns or areas you want me to focus on?',
          type: 'text',
          required: false
        },
        {
          id: 'session_date',
          label: 'Preferred Session Date',
          type: 'date',
          required: true
        }
      ]
    }
  ]
  },
  {
    id: '2',
    name: 'Arjun Patel',
    profileImage: 'data:image/jpeg;base64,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',
    bio: 'Tech Lead at Microsoft with 10+ years of experience in machine learning and AI. Previously worked at Amazon and Flipkart. Expert in Python, TensorFlow, and distributed systems. Leading AI initiatives in Indian startups.',
    expertise: ['Python', 'Machine Learning', 'AI', 'TensorFlow', 'System Architecture'],
    rating: 4.9,
    sessions: [
      {
        id: 'ml-consultation',
        title: 'ML Career Guidance',
        description: 'Get expert advice on transitioning to machine learning, building ML skills, and navigating AI career opportunities.',
        duration: '75 minutes',
        price: '₹5,999',
        questions: [
          {
            id: 'name',
            label: 'Full Name',
            type: 'text',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'text',
            required: true
          },
          {
            id: 'background',
            label: 'Technical Background',
            type: 'dropdown',
            options: ['No Programming Experience', 'Basic Programming', 'Software Engineer', 'Data Analyst', 'Other'],
            required: true
          },
          {
            id: 'ml_interest',
            label: 'Areas of ML Interest',
            type: 'text',
            required: true
          },
          {
            id: 'session_date',
            label: 'Preferred Session Date',
            type: 'date',
            required: true
          }
        ]
      },
      {
        id: 'system-design-deep-dive',
        title: 'System Design Deep Dive',
        description: 'Advanced system design concepts, scalability patterns, and architecture best practices for senior engineers.',
        duration: '120 minutes',
        price: '₹7,999',
        questions: [
          {
            id: 'name',
            label: 'Full Name',
            type: 'text',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'text',
            required: true
          },
          {
            id: 'experience',
            label: 'Years of Experience',
            type: 'dropdown',
            options: ['3-5 years', '5-8 years', '8-12 years', '12+ years'],
            required: true
          },
          {
            id: 'current_scale',
            label: 'Current System Scale Experience',
            type: 'text',
            required: true
          },
          {
            id: 'session_date',
            label: 'Preferred Session Date',
            type: 'date',
            required: true
          }
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Kavya Reddy',
    profileImage: 'data:image/jpeg;base64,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',
    bio: 'Product Manager at Swiggy with expertise in user experience design and product strategy. Former startup founder with successful exit. Specializes in product-market fit and growth strategies for Indian market.',
    expertise: ['Product Management', 'UX Design', 'Growth Strategy', 'Analytics', 'Leadership'],
    rating: 4.7,
    sessions: [
      {
        id: 'product-strategy',
        title: 'Product Strategy Session',
        description: 'Learn product management fundamentals, roadmapping, and how to transition into product management roles.',
        duration: '60 minutes',
        price: '₹4,199',
        questions: [
          {
            id: 'name',
            label: 'Full Name',
            type: 'text',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'text',
            required: true
          },
          {
            id: 'current_role',
            label: 'Current Role',
            type: 'dropdown',
            options: ['Software Engineer', 'Designer', 'Business Analyst', 'Marketing', 'Other'],
            required: true
          },
          {
            id: 'product_interest',
            label: 'What aspects of product management interest you most?',
            type: 'text',
            required: true
          },
          {
            id: 'session_date',
            label: 'Preferred Session Date',
            type: 'date',
            required: true
          }
        ]
      }
    ]
  },
  {
    id: '4',
    name: 'Rohit Kumar',
    profileImage: 'data:image/jpeg;base64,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',
    bio: 'Senior DevOps Engineer and Cloud Architect at Razorpay with 12+ years of experience. Expert in AWS, Kubernetes, and CI/CD pipelines. Helped multiple Indian startups scale from startup to enterprise level.',
    expertise: ['AWS', 'Kubernetes', 'DevOps', 'CI/CD', 'Infrastructure'],
    rating: 4.8,
    sessions: [
      {
        id: 'devops-mastery',
        title: 'DevOps Mastery',
        description: 'Comprehensive DevOps guidance covering cloud infrastructure, automation, and best practices for scalable deployments.',
        duration: '90 minutes',
        price: '₹4,999',
        questions: [
          {
            id: 'name',
            label: 'Full Name',
            type: 'text',
            required: true
          },
          {
            id: 'email',
            label: 'Email Address',
            type: 'text',
            required: true
          },
          {
            id: 'experience',
            label: 'DevOps Experience Level',
            type: 'dropdown',
            options: ['Beginner', 'Intermediate', 'Advanced', 'Expert'],
            required: true
          },
          {
            id: 'focus_area',
            label: 'Which DevOps areas would you like to focus on?',
            type: 'text',
            required: true
          },
          {
            id: 'session_date',
            label: 'Preferred Session Date',
            type: 'date',
            required: true
          }
        ]
      }
    ]
  }
];

// For backward compatibility
export const mockMentor = mockMentors[0];
