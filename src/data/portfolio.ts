import type { LucideIcon } from 'lucide-react'
import { Activity, BookOpen, BrainCircuit, BriefcaseBusiness, Code2, HeartPulse, Network, ShoppingBag } from 'lucide-react'

export type Project = {
  slug: string
  name: string
  category: string
  summary: string
  description: string
  stack: string[]
  icon: LucideIcon
  className: string
  featured?: boolean
  github?: string
  demo?: string
  highlights: string[]
  status?: string
}

export const projects: Project[] = [
  {
    slug: 'mediauth', name: 'MediAuth', category: 'AGENTIC AI · PROFESSIONAL PROJECT',
    summary: 'An AI-powered case processing project built during my professional work at Infosys.',
    description: 'A professional project completed as part of my role at Infosys. Public-facing details will be added only after confirming what can be disclosed.',
    stack: ['Python', 'LangGraph', 'LLMs'], icon: Network, className: 'project-violet', featured: true,
    highlights: ['Completed as my first professional project at Infosys', 'Worked within an AI case-processing context', 'Detailed implementation and architecture intentionally withheld pending disclosure review'], status: 'Professional project · Public details limited'
  },
  {
    slug: 'pricevision', name: 'PriceVision', category: 'MACHINE LEARNING · MULTIMODAL',
    summary: 'A multimodal product-price prediction pipeline combining catalog text and product images.',
    description: 'Built for the Amazon ML Challenge 2025. The solution explores text and image feature extraction, LightGBM regression, reusable feature caches and multiple execution modes.',
    stack: ['Python', 'LightGBM', 'TF-IDF', 'MobileNetV3', 'ResNet50'], icon: BrainCircuit, className: 'project-blue', featured: true,
    github: 'https://github.com/Sarita-021/PricePrediction', highlights: ['Text features using word- and character-level TF-IDF', 'Image feature pipelines with ResNet50 and MobileNetV3 variants', 'Shared feature extraction, caching and skip-if-exists logic', 'Light, Cloud and Local execution modes'], status: 'Amazon ML Challenge 2025 · Rank 94'
  },
  {
    slug: 'autohire-ai', name: 'AutoHire-AI', category: 'AI · RECRUITMENT WORKFLOW',
    summary: 'A recruitment platform for resume submission, screening and candidate shortlisting.',
    description: 'A Flask application supporting company and applicant workflows, job postings, resume uploads and resume-to-job screening.',
    stack: ['Python', 'Flask', 'SQLite', 'NLP', 'SBERT', 'spaCy'], icon: BriefcaseBusiness, className: 'project-orange', featured: true,
    github: 'https://github.com/Sarita-021/autoHire_AI', demo: 'https://autohire-ai-j684.onrender.com/', highlights: ['Resume parsing and screening workflow', 'Company and applicant dashboards', 'Job posting and application management', 'Resume-to-job matching pipeline']
  },
  {
    slug: 'medisync-ai', name: 'MediSyncAI', category: 'GENERATIVE AI · HEALTHCARE',
    summary: 'A medical-assistance prototype for prescription understanding and conversational support.',
    description: 'An AI application using Gemini-powered capabilities to extract prescription information and support conversations around medical data.',
    stack: ['Python', 'Streamlit', 'Gemini'], icon: HeartPulse, className: 'project-pink',
    github: 'https://github.com/Sarita-021/mediSyncAI', highlights: ['Prescription text extraction', 'Conversational AI interface', 'Medical information summarization'], status: 'Portfolio description subject to accuracy and safety review'
  },
  {
    slug: 'bodywise-companion', name: 'Be Bodywise Product Companion', category: 'GENERATIVE AI · FULL STACK',
    summary: 'A product companion for ingredient information, product discovery and personal routine journaling.',
    description: 'A consumer-facing application with a product catalog, ingredient explainer, routine check-ins and journal history.',
    stack: ['React', 'TypeScript', 'Vite', 'Gemini', 'Vercel'], icon: Activity, className: 'project-green',
    github: 'https://github.com/Sarita-021/BodyWise', highlights: ['Searchable product and ingredient catalog', 'Gemini-powered ingredient explanations grounded in product data', 'Routine check-ins and journal history stored in the browser', 'Vercel serverless API integration']
  },
  {
    slug: 'book-raze', name: 'Book Raze — e-Book Store', category: 'FULL-STACK DEVELOPMENT',
    summary: 'A full-stack bookstore experience for discovering, searching and managing books.',
    description: 'An e-commerce-style bookstore built with a React and Node.js stack, with account functionality and book discovery features.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux'], icon: BookOpen, className: 'project-teal',
    github: 'https://github.com/Sarita-021/e-Book-Store', highlights: ['User registration and authentication flows', 'Book search and genre filtering', 'Cart and book management functionality', 'MongoDB-backed application data']
  },
  {
    slug: 'schedula', name: 'Schedula', category: 'INTERNSHIP · FULL STACK',
    summary: 'A full-stack appointment booking application built during my internship at PearlThoughts.',
    description: 'A MERN application with a multi-step appointment booking flow, frontend validation and backend data checks.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'React Hook Form'], icon: ShoppingBag, className: 'project-yellow',
    highlights: ['Implemented a three-step appointment booking flow', 'Integrated REST APIs and real-time form validation', 'Resume-reported outcomes: 30% fewer UI/API issues and 25% improved form completion']
  },
]

export const skillGroups = [
  { title: 'AI & Intelligent Systems', items: ['LLMs', 'LangChain', 'LangGraph', 'Prompt Engineering', 'RAG', 'AI Agents'] },
  { title: 'Machine Learning', items: ['Scikit-learn', 'LightGBM', 'TF-IDF', 'SBERT', 'spaCy', 'Feature Engineering'] },
  { title: 'Programming & Backend', items: ['Python', 'JavaScript', 'SQL', 'Flask', 'Node.js', 'REST APIs'] },
  { title: 'Frontend & Data', items: ['React', 'TypeScript', 'Tailwind CSS', 'Pandas', 'NumPy', 'Matplotlib'] },
  { title: 'Tools & Foundations', items: ['Git', 'GitHub', 'Postman', 'MongoDB', 'SQLite', 'OOP', 'DSA', 'DBMS'] },
]

export const experiences = [
  {
    company: 'Infosys', role: 'DSE · AI Engineer', period: '20 July 2026 — Present',
    description: 'Working in an Agentic AI engineering role. Completed MediAuth as my first professional project; further project details will be added as they become available and approved for public sharing.',
    tags: ['Python', 'Agentic AI', 'LLM Workflows'], current: true,
  },
  {
    company: 'PearlThoughts', role: 'Full Stack Intern', period: 'September 2025 — October 2025',
    description: 'Built Schedula, a MERN-stack appointment booking application, with a three-step booking flow, REST API integration and validation.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    company: 'JGEC Winter of Code', role: 'Open Source Mentor', period: 'February 2025 — March 2025',
    description: 'Mentored contributors and reviewed pull requests across open-source projects.',
    tags: ['Open Source', 'Code Review', 'Mentorship'],
  },
]

export const achievements = [
  { value: '94', label: 'Amazon ML Challenge 2025', detail: 'Rank', icon: BrainCircuit },
  { value: '1st', label: 'SIH 2024 Internal Hackathon', detail: 'Place', icon: Code2 },
  { value: '95', label: 'ICPC Algo Queen 2024', detail: 'Rank', icon: Network },
  { value: '500+', label: 'LeetCode', detail: 'Problems solved', icon: Activity },
  { value: '50+', label: 'Pull requests', detail: 'Reviewed as a mentor', icon: BookOpen },
  { value: '500+', label: 'Students', detail: 'Mentored', icon: BriefcaseBusiness },
]
