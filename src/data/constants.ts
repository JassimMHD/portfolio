import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiExpress,
  SiNestjs,
  SiTensorflow,
  SiPytorch,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import { HiMail } from "react-icons/hi";

// ====== Personal Info ======
export const personalInfo = {
  name: "Mohamed Jassim",
  title: "Full Stack Developer & AI Engineer",
  subtitle: "Building the future with code and AI",
  bio: `I'm a passionate Full Stack Developer and AI enthusiast currently pursuing 
my undergraduate degree in Data Science. I specialize in building scalable web 
applications and exploring the fascinating world of Machine Learning and Deep Learning. 
With expertise in both frontend and backend technologies, I create seamless digital 
experiences that solve real-world problems.`,
  email: "jassimjr10you@gmail.com",
  location: "Sri Lanka",
  resumeUrl: "/resume.pdf",
  profileImage: "/profile.png",
};

// ====== Navigation Links ======
export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// ====== Social Links ======
export const socialLinks = [
  { name: "GitHub", url: "https://github.com/JassimMHD", icon: FaGithub },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/mhdjassim",
    icon: FaLinkedin,
  },
  { name: "Twitter", url: "https://x.com/JaSsiM_005", icon: FaTwitter },
  { name: "Email", url: "mailto:jassimjr10you@gmail.com", icon: HiMail },
];

// ====== Skills ======
export const skills = [
  // Frontend
  { name: "React", icon: FaReact, category: "Frontend", color: "#61DAFB" },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    category: "Frontend",
    color: "#FFFFFF",
  },
  {
    name: "React Native",
    icon: TbBrandReactNative,
    category: "Frontend",
    color: "#61DAFB",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    category: "Frontend",
    color: "#3178C6",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    category: "Frontend",
    color: "#06B6D4",
  },

  // Backend
  { name: "Node.js", icon: FaNodeJs, category: "Backend", color: "#339933" },
  { name: "Express", icon: SiExpress, category: "Backend", color: "#FFFFFF" },
  { name: "NestJS", icon: SiNestjs, category: "Backend", color: "#E0234E" },

  // Database
  { name: "MongoDB", icon: SiMongodb, category: "Database", color: "#47A248" },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    category: "Database",
    color: "#4169E1",
  },

  // DevOps & Tools
  { name: "Docker", icon: FaDocker, category: "DevOps", color: "#2496ED" },

  // AI/ML
  { name: "Python", icon: FaPython, category: "AI/ML", color: "#3776AB" },
  {
    name: "TensorFlow",
    icon: SiTensorflow,
    category: "AI/ML",
    color: "#FF6F00",
  },
  { name: "PyTorch", icon: SiPytorch, category: "AI/ML", color: "#EE4C2C" },
];

// ====== Projects ======
export const projects = [
  {
    id: 1,
    title: "AI Image Generator",
    description:
      "A deep learning powered image generation application using neural networks and stable diffusion models. Built with Python and modern AI frameworks.",
    image: "/projects/ai-generator.jpg",
    technologies: ["Python", "PyTorch", "Stable Diffusion", "FastAPI"],
    github: "https://github.com/JassimMHD/ai-image-generator",
    demo: null,
    featured: true,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard. Built with modern web technologies.",
    image: "/projects/ecommerce.jpg",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
    github: "https://github.com/JassimMHD/ecommerce-platform",
    demo: null,
    featured: true,
  },
  {
    id: 3,
    title: "Health Tracker App",
    description:
      "A cross-platform mobile application for tracking health metrics, workout routines, and dietary habits. Features real-time sync and analytics.",
    image: "/projects/health-app.jpg",
    technologies: ["React Native", "Firebase", "Node.js", "MongoDB"],
    github: "https://github.com/JassimMHD/health-tracker",
    demo: null,
    featured: true,
  },
  {
    id: 4,
    title: "Task Management System",
    description:
      "A collaborative task management platform with real-time updates, team collaboration features, and project analytics.",
    image: "/projects/task-manager.jpg",
    technologies: ["React", "NestJS", "PostgreSQL", "Socket.io"],
    github: "https://github.com/JassimMHD/task-manager",
    demo: null,
    featured: false,
  },
];

// ====== Stats ======
export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Completed", value: "15+" },
  { label: "Technologies", value: "20+" },
  { label: "GitHub Repos", value: "30+" },
];
