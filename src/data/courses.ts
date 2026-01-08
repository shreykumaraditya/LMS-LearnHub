export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorImage: string;
  instructorBio: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  students: number;
  duration: string;
  lessons: number;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lastUpdated: string;
  language: string;
  curriculum: {
    section: string;
    lectures: { title: string; duration: string; preview?: boolean }[];
  }[];
  whatYouWillLearn: string[];
  requirements: string[];
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp 2024",
    description: "Learn web development from scratch. Master HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects and become a full-stack developer.",
    instructor: "Sarah Johnson",
    instructorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    instructorBio: "Senior Software Engineer at Google with 10+ years of experience. Taught over 500,000 students worldwide.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=450&fit=crop",
    price: 89.99,
    originalPrice: 199.99,
    rating: 4.8,
    students: 125430,
    duration: "52h 30m",
    lessons: 324,
    category: "Web Development",
    level: "Beginner",
    lastUpdated: "December 2024",
    language: "English",
    curriculum: [
      {
        section: "Getting Started",
        lectures: [
          { title: "Course Introduction", duration: "5:30", preview: true },
          { title: "Setting Up Your Environment", duration: "12:45", preview: true },
          { title: "How the Web Works", duration: "18:20" },
        ],
      },
      {
        section: "HTML Fundamentals",
        lectures: [
          { title: "HTML Document Structure", duration: "15:00" },
          { title: "Text Elements & Formatting", duration: "22:15" },
          { title: "Links & Images", duration: "18:30" },
          { title: "Forms & Input Elements", duration: "25:45" },
        ],
      },
      {
        section: "CSS Mastery",
        lectures: [
          { title: "CSS Basics & Selectors", duration: "20:00" },
          { title: "Box Model & Layout", duration: "28:30" },
          { title: "Flexbox Deep Dive", duration: "35:15" },
          { title: "CSS Grid Complete Guide", duration: "40:00" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Build 25+ real-world web development projects",
      "Master HTML5, CSS3, and modern JavaScript (ES6+)",
      "Create responsive websites using Flexbox and CSS Grid",
      "Build full-stack applications with React and Node.js",
      "Work with databases using MongoDB",
      "Deploy applications to production",
    ],
    requirements: [
      "No programming experience required",
      "A computer with internet access",
      "Willingness to learn and practice",
    ],
  },
  {
    id: "2",
    title: "Python for Data Science & Machine Learning",
    description: "Master Python programming, data analysis with Pandas, visualization with Matplotlib, and machine learning with Scikit-Learn and TensorFlow.",
    instructor: "Dr. Michael Chen",
    instructorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    instructorBio: "PhD in Computer Science from MIT. Former Data Scientist at Amazon.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop",
    price: 94.99,
    originalPrice: 189.99,
    rating: 4.9,
    students: 89650,
    duration: "48h 15m",
    lessons: 286,
    category: "Data Science",
    level: "Intermediate",
    lastUpdated: "January 2025",
    language: "English",
    curriculum: [
      {
        section: "Python Fundamentals",
        lectures: [
          { title: "Python Installation & Setup", duration: "10:00", preview: true },
          { title: "Variables & Data Types", duration: "25:30" },
          { title: "Control Flow & Loops", duration: "30:15" },
        ],
      },
      {
        section: "Data Analysis with Pandas",
        lectures: [
          { title: "Introduction to Pandas", duration: "20:00", preview: true },
          { title: "DataFrames & Series", duration: "35:45" },
          { title: "Data Cleaning Techniques", duration: "42:30" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Master Python programming from basics to advanced",
      "Analyze and visualize data using Pandas and Matplotlib",
      "Build machine learning models with Scikit-Learn",
      "Implement deep learning with TensorFlow and Keras",
      "Work on real-world data science projects",
    ],
    requirements: [
      "Basic programming knowledge helpful but not required",
      "High school level mathematics",
      "Eagerness to learn data science",
    ],
  },
  {
    id: "3",
    title: "iOS & Swift Development Masterclass",
    description: "Build iOS apps from scratch using Swift and SwiftUI. Learn to create beautiful, functional apps for iPhone and iPad.",
    instructor: "Emily Rodriguez",
    instructorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    instructorBio: "iOS Developer at Apple for 5 years. Creator of multiple top-charting apps.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=450&fit=crop",
    price: 79.99,
    originalPrice: 169.99,
    rating: 4.7,
    students: 45230,
    duration: "38h 45m",
    lessons: 198,
    category: "Mobile Development",
    level: "Beginner",
    lastUpdated: "December 2024",
    language: "English",
    curriculum: [
      {
        section: "Swift Basics",
        lectures: [
          { title: "Welcome to Swift", duration: "8:00", preview: true },
          { title: "Variables & Constants", duration: "18:30" },
          { title: "Functions & Closures", duration: "25:15" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Build complete iOS applications from scratch",
      "Master Swift programming language",
      "Create beautiful UIs with SwiftUI",
      "Integrate APIs and databases",
      "Publish apps to the App Store",
    ],
    requirements: [
      "Mac computer with Xcode installed",
      "No prior programming experience needed",
    ],
  },
  {
    id: "4",
    title: "UI/UX Design Fundamentals",
    description: "Learn user interface and user experience design principles. Master Figma, create wireframes, prototypes, and design systems.",
    instructor: "Alex Thompson",
    instructorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    instructorBio: "Lead Product Designer at Airbnb. Previously at Spotify and Netflix.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
    price: 69.99,
    originalPrice: 149.99,
    rating: 4.8,
    students: 67890,
    duration: "28h 20m",
    lessons: 156,
    category: "Design",
    level: "Beginner",
    lastUpdated: "November 2024",
    language: "English",
    curriculum: [
      {
        section: "Design Principles",
        lectures: [
          { title: "What is UX Design?", duration: "12:00", preview: true },
          { title: "User Research Basics", duration: "22:30" },
          { title: "Information Architecture", duration: "28:15" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Understand core UX design principles",
      "Master Figma for UI design",
      "Create user flows and wireframes",
      "Build interactive prototypes",
      "Design accessible interfaces",
    ],
    requirements: [
      "No design experience required",
      "Computer with internet access",
      "Figma account (free)",
    ],
  },
  {
    id: "5",
    title: "Advanced React & Next.js",
    description: "Take your React skills to the next level. Learn advanced patterns, state management, server-side rendering with Next.js, and testing.",
    instructor: "James Wilson",
    instructorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    instructorBio: "Senior Frontend Engineer at Meta. React core contributor.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop",
    price: 99.99,
    originalPrice: 219.99,
    rating: 4.9,
    students: 34560,
    duration: "42h 10m",
    lessons: 234,
    category: "Web Development",
    level: "Advanced",
    lastUpdated: "January 2025",
    language: "English",
    curriculum: [
      {
        section: "Advanced React Patterns",
        lectures: [
          { title: "Render Props Pattern", duration: "18:00", preview: true },
          { title: "Higher-Order Components", duration: "22:30" },
          { title: "Custom Hooks Deep Dive", duration: "35:15" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Master advanced React patterns",
      "Build production-ready Next.js applications",
      "Implement complex state management",
      "Write comprehensive tests",
      "Optimize React performance",
    ],
    requirements: [
      "Strong JavaScript fundamentals",
      "Basic React experience",
      "Understanding of ES6+ syntax",
    ],
  },
  {
    id: "6",
    title: "Cloud Computing with AWS",
    description: "Learn Amazon Web Services from scratch. Master EC2, S3, Lambda, and more. Prepare for AWS certification exams.",
    instructor: "David Kim",
    instructorImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop",
    instructorBio: "AWS Solutions Architect. 15+ years in cloud infrastructure.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=450&fit=crop",
    price: 109.99,
    originalPrice: 249.99,
    rating: 4.7,
    students: 56780,
    duration: "56h 30m",
    lessons: 312,
    category: "Cloud Computing",
    level: "Intermediate",
    lastUpdated: "December 2024",
    language: "English",
    curriculum: [
      {
        section: "AWS Fundamentals",
        lectures: [
          { title: "Introduction to Cloud Computing", duration: "15:00", preview: true },
          { title: "AWS Global Infrastructure", duration: "20:30" },
          { title: "IAM Deep Dive", duration: "45:15" },
        ],
      },
    ],
    whatYouWillLearn: [
      "Understand cloud computing concepts",
      "Deploy applications on AWS",
      "Work with serverless architecture",
      "Implement security best practices",
      "Prepare for AWS certifications",
    ],
    requirements: [
      "Basic IT knowledge",
      "Familiarity with command line",
      "AWS free tier account",
    ],
  },
];

export const categories = [
  "All",
  "Web Development",
  "Data Science",
  "Mobile Development",
  "Design",
  "Cloud Computing",
];

export const levels = ["All", "Beginner", "Intermediate", "Advanced"];
