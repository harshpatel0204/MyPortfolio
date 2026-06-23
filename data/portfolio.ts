export const techStack = {
  'AI / ML': [
    { name: 'OpenAI GPT', icon: '🤖', level: 92 },
    { name: 'LangChain', icon: '🦜', level: 90 },
    { name: 'RAG Pipelines', icon: '🔍', level: 88 },
    { name: 'Prompt Engineering', icon: '✨', level: 90 },
    { name: 'YOLO', icon: '🎯', level: 85 },
    { name: 'PaddleOCR', icon: '🔤', level: 82 },
    { name: 'Guardrails AI', icon: '🛡️', level: 80 },
    { name: 'Computer Vision', icon: '👁️', level: 83 },
  ],
  'Languages': [
    { name: 'Python', icon: '🐍', level: 95 },
    { name: 'SQL', icon: '🗄️', level: 82 },
    { name: 'Java', icon: '☕', level: 75 },
    { name: 'C++', icon: '⚙️', level: 70 },
  ],
  'Frameworks & Libraries': [
    { name: 'FastAPI', icon: '⚡', level: 90 },
    { name: 'Flask', icon: '🍶', level: 85 },
    { name: 'PyTorch', icon: '🔥', level: 80 },
    { name: 'Pandas', icon: '🐼', level: 88 },
    { name: 'NumPy', icon: '🔢', level: 88 },
    { name: 'Scikit-learn', icon: '📊', level: 82 },
    { name: 'Streamlit', icon: '🎈', level: 85 },
    { name: 'Selenium', icon: '🕷️', level: 78 },
  ],
  'Tools & Infra': [
    { name: 'Docker', icon: '🐳', level: 82 },
    { name: 'Redis', icon: '🧱', level: 80 },
    { name: 'Elasticsearch', icon: '🔎', level: 78 },
    { name: 'ChromaDB', icon: '🌈', level: 80 },
    { name: 'FAISS', icon: '📦', level: 82 },
    { name: 'Git & GitHub', icon: '🐙', level: 90 },
  ],
  'Cloud & Platforms': [
    { name: 'AWS S3', icon: '☁️', level: 78 },
    { name: 'Google Cloud Functions', icon: '🌩️', level: 78 },
    { name: 'Firebase', icon: '🔥', level: 75 },
    { name: 'Google Vision API', icon: '🖼️', level: 80 },
  ],
}

export const projects = [
  {
    id: 1,
    title: 'LangChain-Powered RAG Virtual Assistant',
    emoji: '🤖',
    description:
      'A production-ready AI virtual assistant using LangChain, OpenAI GPT, and Elasticsearch, featuring source-attributed Q&A, guardrails, document ingestion, embeddings, and Dockerized FastAPI/Flask microservices.',
    tech: ['Python', 'OpenAI GPT', 'LangChain', 'Guardrails AI', 'ChromaDB', 'BeautifulSoup'],
    features: [
      'Source-attributed Q&A',
      'Document ingestion & embeddings',
      'Guardrails-validated responses',
      'Dockerized FastAPI/Flask services',
    ],
    gradient: 'from-purple-600 via-pink-600 to-blue-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🏆 Featured',
  },
  {
    id: 2,
    title: 'Handwriting & Signature Analysis Server',
    emoji: '✍️',
    description:
      'A production-grade FastAPI microservice using YOLO and Google Vision API for automated graphology — extracting personality traits, red flags, and character metrics with async job processing and webhook notifications.',
    tech: ['Python', 'FastAPI', 'Ultralytics YOLO', 'Redis', 'AWS S3', 'Google Vision API'],
    features: [
      'Handwriting & signature analysis',
      'Async Redis / RQ job processing',
      'Webhook notifications',
      'Dockerized deployment',
    ],
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '⚡ Vision AI',
  },
  {
    id: 3,
    title: 'Medical Image OCR System',
    emoji: '🩺',
    description:
      'A comprehensive AI-powered web app for automated text and table extraction from medical images using YOLO and PaddleOCR, with post-processing for medical-term correction and spatial text alignment.',
    tech: ['Python', 'OpenCV', 'PaddleOCR', 'Ultralytics YOLO', 'pydicom', 'pyodbc'],
    features: [
      'Medical text & table extraction',
      'Spatial text correction',
      'JPEG, PNG & DICOM support',
      'Streamlit interactive UI',
    ],
    gradient: 'from-pink-600 via-rose-600 to-orange-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🔤 OCR',
  },
  {
    id: 4,
    title: 'Automated Floorplan Analysis & Vastu',
    emoji: '🏠',
    description:
      'A modular cloud-based system leveraging AI and image processing to automate floorplan detection, validation, and rule-driven Vastu compliance analysis with scalable Python microservices.',
    tech: ['Python', 'Google Cloud Functions', 'Firebase SDK', 'AWS S3', 'OpenAI', 'Replicate'],
    features: [
      'Floorplan detection & validation',
      'Rule-driven architectural checks',
      'Cloud microservice architecture',
      'AI-assisted reporting flow',
    ],
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🧩 Cloud',
  },
  {
    id: 5,
    title: 'AI Chat & Image Generation Platform',
    emoji: '💬',
    description:
      'A scalable, containerized virtual assistant built with FastAPI and Streamlit for real-time conversational AI, image generation, content moderation, and secure session management.',
    tech: ['Python', 'FastAPI', 'OpenRouter', 'OpenAI', 'Replicate', 'Pydantic'],
    features: [
      'Real-time conversational AI',
      'Image generation integration',
      'Content moderation layer',
      'Secure session management',
    ],
    gradient: 'from-indigo-600 via-purple-600 to-pink-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🎨 GenAI',
  },
  {
    id: 6,
    title: 'AI Scraping System',
    emoji: '⚖️',
    description:
      'A robust AI-powered web scraping system that automates retrieval, processing, and storage of legal documents from high court websites, integrating OCR, ML pipelines, and cloud storage for efficient data handling.',
    tech: ['Python', 'Ultralytics YOLO', 'Selenium', 'PostgreSQL', 'OCR'],
    features: [
      'Automated legal document retrieval',
      'OCR + ML extraction pipeline',
      'PostgreSQL data storage',
      'Scalable cloud handling',
    ],
    gradient: 'from-slate-600 via-gray-600 to-zinc-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🕷️ Scraping',
  },
  {
    id: 7,
    title: 'AI Website Builder',
    emoji: '🌐',
    description:
      'A conversational AI web app that generates fully responsive e-commerce and business websites by converting natural-language requirements into complete HTML/CSS code with real-time preview and iterative refinement.',
    tech: ['Python', 'OpenAI API', 'Streamlit'],
    features: [
      'Natural language → HTML/CSS',
      'Real-time live preview',
      'Iterative refinement',
      'E-commerce & business sites',
    ],
    gradient: 'from-violet-600 via-fuchsia-600 to-pink-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🛠️ Builder',
    githubUrl: 'https://github.com/harshpatel0204/AI-Powered-Interactive-Website-Builder',
    demoUrl: 'https://ai-website-builder.streamlit.app',
  },
  {
    id: 8,
    title: 'RAG Document Chatbot',
    emoji: '🔍',
    description:
      'A production-ready PDF Q&A chatbot using Retrieval-Augmented Generation with persistent FAISS vector storage, sentence-transformer embeddings, and fast Groq-powered LLM inference.',
    tech: ['Python', 'Streamlit', 'LangChain', 'Groq API', 'Sentence Transformers', 'FAISS'],
    features: [
      'Upload & query PDFs',
      'Persistent FAISS vector storage',
      'Context-aware responses',
      'Streamlit chat UI',
    ],
    gradient: 'from-amber-600 via-orange-600 to-rose-600',
    github: 'https://github.com/harshpatel0204',
    demo: '#',
    badge: '🔍 RAG',
    githubUrl: 'https://github.com/harshpatel0204/Rag_chatbot',
    demoUrl: 'https://rag-document-chatbot.streamlit.app',
  },
]

export const experience = [
  {
    role: 'AI-ML Engineer',
    company: 'Logicwind, Surat, Gujarat',
    period: 'Aug 2024 – Present',
    type: 'Full-time',
    description:
      'Building production-ready AI systems across LLMs, RAG, OCR, and computer vision — from virtual assistants and chat/image-generation platforms to handwriting analysis, floorplan analysis, medical OCR, and legal document scraping.',
    responsibilities: [
      'Production AI assistant: LangChain, GPT & Elasticsearch',
      'FastAPI/Flask microservices with Docker',
      'Handwriting & signature analysis (YOLO, Vision API)',
      'Medical OCR & floorplan analysis systems',
    ],
    icon: '🤖',
    color: 'from-purple-500 to-pink-500',
  },
  {
    role: 'AI-ML Intern',
    company: 'Logicwind, Surat, Gujarat',
    period: 'Feb 2024 – Jul 2024',
    type: 'Internship',
    description:
      'Developed multi-modal RAG systems and internal AI tooling — querying video, audio, PDFs, and web data with LangChain and Guardrails AI, plus image annotation and YOLO model training for production deployment.',
    responsibilities: [
      'Multi-modal RAG with Guardrails AI',
      'Internal AI Website Builder (NL → HTML/CSS)',
      'RAG Document Chatbot with FAISS',
      'Image annotation & YOLO model training',
    ],
    icon: '💼',
    color: 'from-blue-500 to-cyan-500',
  },
]

export const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'Gujarat Technological University, Ahmedabad',
    period: '2021 – 2023',
    icon: '🎓',
    color: 'from-pink-500 to-purple-600',
    description: 'CGPA 8.31 — focused on machine learning, Python development, and AI applications.',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Gujarat Technological University, Ahmedabad',
    period: '2018 – 2021',
    icon: '📚',
    color: 'from-blue-500 to-cyan-500',
    description: 'CGPA 7.04 — core computer science fundamentals, programming, and data structures.',
  },
]

export const achievements = [
  { number: 8, suffix: '+', label: 'Production AI Apps', icon: '🚀', color: 'from-pink-500 to-purple-500' },
  { number: 10, suffix: '+', label: 'AI Projects Built', icon: '🤖', color: 'from-purple-500 to-blue-500' },
  { number: 6, suffix: '+', label: 'Client Systems Delivered', icon: '🎯', color: 'from-blue-500 to-cyan-500' },
  { number: 4, suffix: '+', label: 'OCR & Vision Systems', icon: '👁️', color: 'from-cyan-500 to-teal-500' },
  { number: 100, suffix: '%', label: 'Production Focused', icon: '✅', color: 'from-teal-500 to-green-500' },
  { number: 2, suffix: '', label: 'Roles at Logicwind', icon: '💼', color: 'from-orange-500 to-pink-500' },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = {
  github: 'https://github.com/harshpatel0204',
  linkedin: 'https://www.linkedin.com/in/harsh-patel-3a7411218/',
  email: 'harshhpatel0204@gmail.com',
  phone: '+91 7984608869',
  location: 'Surat, Gujarat, India',
}
