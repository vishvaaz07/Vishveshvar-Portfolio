
import React from 'react';
import { 
  Code, 
  Terminal, 
  Globe, 
  Cpu, 
  Figma, 
  GraduationCap, 
  ClipboardCheck, 
  ShoppingCart, 
  BookOpen, 
  MessageSquare,
  Layout,
  Code2,
  Paintbrush,
  MapPin,
  Calendar
} from 'lucide-react';
import { Project, Skill, Service, Education } from './types';

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Programming', icon: <Terminal className="w-5 h-5" /> },
  { name: 'C Language', category: 'Programming', icon: <Code className="w-5 h-5" /> },
  { name: 'HTML5/CSS3', category: 'Web Technologies', icon: <Globe className="w-5 h-5" /> },
  { name: 'Data Structures', category: 'Core Concepts', icon: <Cpu className="w-5 h-5" /> },
  { name: 'Problem Solving', category: 'Core Concepts', icon: <Layout className="w-5 h-5" /> },
  { name: 'UI/UX Basics', category: 'Design', icon: <Figma className="w-5 h-5" /> },
];

export const EDUCATION: Education[] = [
  {
    degree: "B.Tech in Computer Science and Communication Engineering",
    institution: "Sri Manakula Vinayagar Engineering College",
    period: "2025 - 2029",
    location: "Puducherry, India",
    details: [
      "Currently pursuing 1st Year (Freshman)",
      "Focusing on Python Programming and Web Developing",
      "Active participant in tech coding clubs"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Student Management System',
    description: 'Comprehensive platform for academic administration featuring student & admin login, attendance tracking, and profile management.',
    features: ['Student & Admin login', 'Attendance tracking', 'Marks & Profile management', 'Search & CRUD operations'],
    tech: ['Python', 'SQL'],
    icon: <GraduationCap className="w-6 h-6" />,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbbda546697a?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Online Examination Platform',
    description: 'A secure and interactive platform for conducting online quizzes and exams. Features include timed tests, automatic evaluation, leaderboard tracking, and admin question management.',
    features: ['User authentication', 'JavaScript timers', 'Auto-evaluation', 'Admin leaderboard'],
    tech: ['HTML/CSS', 'JavaScript'],
    icon: <ClipboardCheck className="w-6 h-6" />,
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'E-Commerce Website',
    description: 'Full-featured online shopping experience with product listings, cart functionality, and a dedicated admin panel.',
    features: ['Product listing', 'Cart & Checkout', 'Order history', 'Admin panel'],
    tech: ['React', 'Tailwind', 'Node.js'],
    icon: <ShoppingCart className="w-6 h-6" />,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Library Management',
    description: 'Advanced system for tracking book issues, returns, and member accounts with automatic fine calculation.',
    features: ['Book issue/return', 'Fine calculation', 'Availability search', 'Dual roles (Student/Librarian)'],
    tech: ['Python', 'Tkinter'],
    icon: <BookOpen className="w-6 h-6" />,
    imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Web-Based Chat App',
    description: 'Real-time communication tool featuring instant messaging and user authentication for secure chatting.',
    features: ['Real-time messaging', 'Auth security', 'Chat history', 'Responsive UI'],
    tech: ['Socket.io', 'React'],
    icon: <MessageSquare className="w-6 h-6" />,
    imageUrl: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&q=80&w=800'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Web Development',
    description: 'Building robust and scalable web applications from scratch.',
    icon: <Code2 className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Frontend Development',
    description: 'Creating interactive and high-performance user interfaces.',
    icon: <Layout className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'UI/UX Design',
    description: 'Designing intuitive and aesthetically pleasing digital experiences.',
    icon: <Paintbrush className="w-8 h-8" />,
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800'
  }
];
